const BACKEND_RETRY_DELAY_MS = 10_000

let backendUnavailableUntil = 0
let backendUnavailableMessage = 'Backend is unavailable. Retry in a few seconds.'

export function hasBackendCooldown() {
  return Date.now() < backendUnavailableUntil
}

export function getBackendCooldownMessage() {
  return backendUnavailableMessage
}

export function clearBackendCooldown() {
  backendUnavailableUntil = 0
}

export function markBackendUnavailable(message?: string) {
  backendUnavailableUntil = Date.now() + BACKEND_RETRY_DELAY_MS
  backendUnavailableMessage = message || 'Backend is unavailable. Retry in a few seconds.'
}

export function isBackendUnavailableResponse(status: number, data: unknown) {
  if (status !== 503 || !data || typeof data !== 'object') return false
  return 'code' in data && data.code === 'BACKEND_UNAVAILABLE'
}
