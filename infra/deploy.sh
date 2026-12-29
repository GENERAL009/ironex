#!/usr/bin/env bash
# Testdan o'tgan commit ni serverga chiqaradi. Qo'lda: infra/deploy.sh <commit>
# Kod: /root/ironex-app (shu repo). Sozlamalar, .env, media va sertifikatlar: /root/ironex, ularga tegmaydi.
# Chiqish matni GitHub da hammaga ko'rinadi: log va sir chiqarmang.
set -euo pipefail

main() {
  local sha="${SSH_ORIGINAL_COMMAND:-${1:-}}"
  local live=/root/ironex backups=/root/ironex-db-backups
  local service

  if [[ ! "$sha" =~ ^[0-9a-f]{40}$ ]]; then
    echo "Commit raqami noto'g'ri" >&2
    exit 1
  fi

  cd "$(dirname "$(readlink -f "$0")")/.."
  exec 9>/tmp/ironex-deploy.lock
  flock 9

  git fetch --quiet origin main
  if ! git merge-base --is-ancestor "$sha" origin/main; then
    echo "Bu commit main da yo'q" >&2
    exit 1
  fi
  # --ff-only: serverda qo'lda qilingan o'zgarishni o'chirmaydi, xato bilan to'xtaydi
  git merge --ff-only --quiet "$sha"

  cd "$live"
  # Avval baza nusxasi, oxirgi 10 tasi saqlanadi
  mkdir -p -m 700 "$backups"
  (
    umask 077
    file="$backups/$(date -u +%Y%m%d-%H%M%S)-${sha:0:7}.dump"
    docker compose exec -T db sh -c 'pg_dump -Fc -U "$POSTGRES_USER" "$POSTGRES_DB"' \
      < /dev/null > "$file.part"
    mv "$file.part" "$file"
  )
  ls -1t "$backups"/*.dump | tail -n +11 | xargs -r rm --

  # Birma-bir: serverda 4 GB RAM. Build o'tmasa, eski versiya ishlab turaveradi
  for service in backend main admin; do
    docker compose build --quiet "$service"
  done
  docker compose up -d --no-deps backend main admin

  docker compose exec -T backend python -c '
import time, urllib.request
for i in range(30):
    try:
        urllib.request.urlopen("http://localhost:8000/health", timeout=5); break
    except Exception:
        time.sleep(2)
else:
    raise SystemExit("backend ishlamayapti")
' < /dev/null
  for host in ironex.uz admin.ironex.uz; do
    curl -fsSL --retry 15 --retry-delay 2 --retry-all-errors -o /dev/null \
      --resolve "$host:443:127.0.0.1" "https://$host/"
  done

  docker image prune -f > /dev/null
  echo "Serverda: $(git -C "$OLDPWD" log -1 --format='%h %s')"
}

# Fayl deploy paytida yangilanadi: bash uni to'liq o'qib bo'lgach ishga tushadi
main "$@"; exit
