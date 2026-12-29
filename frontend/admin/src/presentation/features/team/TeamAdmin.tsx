'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Users, BarChart2, Save, Plus, Trash2, X,
  Mail, Linkedin, UploadCloud, ImageIcon,
} from 'lucide-react'
import { api, notify } from '../../../api/client'
import { uploadMedia } from '../../../infrastructure/http/ApiClient'
import { getImageUrl } from '../../../shared/utils/imageUrl'
import ConfirmDeleteModal from '../../../components/ConfirmDeleteModal'

// ─── helpers ─────────────────────────────────────────────────────────────────

function Label({ text }: { text: string }) {
  return <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.12em] mb-2">{text}</p>
}

function Divider({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 pt-1">
      <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest whitespace-nowrap">{title}</span>
      <div className="flex-1 h-px bg-white/6" />
    </div>
  )
}

function LangRows({ label, fields, values, onChange, rows = 0 }: {
  label: string
  fields: [string, string, string]
  values: [string, string, string]
  onChange: (key: string, val: string) => void
  rows?: number
}) {
  const langs = [
    { code: fields[0], flag: '🇬🇧', lbl: 'EN' },
    { code: fields[1], flag: '🇷🇺', lbl: 'RU' },
    { code: fields[2], flag: '🇺🇿', lbl: 'UZ' },
  ]
  return (
    <div>
      <Label text={label} />
      <div className="space-y-2">
        {langs.map(({ code, flag, lbl }, i) => (
          <div key={code} className="relative">
            <span className="absolute left-3 top-3 text-[11px] font-black text-gray-600 w-5 text-center select-none">{lbl}</span>
            {rows > 1 ? (
              <textarea
                value={values[i] || ''}
                onChange={e => onChange(code, e.target.value)}
                placeholder={`${flag}  Kiriting...`}
                rows={rows}
                className="w-full bg-[#0a0c12] border border-white/8 rounded-lg pl-10 pr-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700 resize-none"
              />
            ) : (
              <input
                value={values[i] || ''}
                onChange={e => onChange(code, e.target.value)}
                placeholder={`${flag}  Kiriting...`}
                className="w-full bg-[#0a0c12] border border-white/8 rounded-lg pl-10 pr-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button type="button" onClick={() => onChange(!checked)}
      className={`relative w-10 h-5 rounded-full transition-all ${checked ? 'bg-[#fdc700]' : 'bg-white/10'}`}>
      <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : ''}`} />
    </button>
  )
}

// ─── defaults ─────────────────────────────────────────────────────────────────

const EMPTY_MEMBER = {
  name_en: '', name_ru: '', name_uz: '',
  position_en: '', position_ru: '', position_uz: '',
  bio_en: '', bio_ru: '', bio_uz: '',
  image: '', email: '', linkedin: '',
  achievements: [] as string[],
  is_active: true, order_index: 0,
}

const EMPTY_STAT = {
  value: '',
  title_en: '', title_ru: '', title_uz: '',
  description_en: '', description_ru: '', description_uz: '',
}

const SECTIONS = [
  { id: 'members', label: 'Jamoa',      icon: Users },
  { id: 'stats',   label: 'Statistika', icon: BarChart2 },
]

// ─── main ─────────────────────────────────────────────────────────────────────

export function TeamAdminFeature() {
  const [active, setActive] = useState('members')
  const [members, setMembers] = useState<any[]>([])
  const [stats, setStats] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const [memberPanel, setMemberPanel] = useState<any | null>(null)
  const [statPanel, setStatPanel] = useState<any | null>(null)
  const [panelSaving, setPanelSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [toDelete, setToDelete] = useState<{ id: string; type: string } | null>(null)

  const fileRef = useRef<HTMLInputElement>(null)

  const load = async () => {
    setLoading(true)
    try {
      const [m, s] = await Promise.all([
        api.get<any[]>('/team/admin'),
        api.get<any[]>('/stats/admin'),
      ])
      setMembers(Array.isArray(m) ? m : [])
      setStats(Array.isArray(s) ? s : [])
    } catch { notify.error("Yuklab bo'lmadi") }
    finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])

  // ── Member panel ──
  const openMember = (item?: any) => {
    if (item) {
      setMemberPanel({
        ...item,
        name_en: item.name_en || item.name?.en || '',
        name_ru: item.name_ru || item.name?.ru || '',
        name_uz: item.name_uz || item.name?.uz || '',
        position_en: item.position_en || item.position?.en || '',
        position_ru: item.position_ru || item.position?.ru || '',
        position_uz: item.position_uz || item.position?.uz || '',
        bio_en: item.bio_en || item.bio?.en || '',
        bio_ru: item.bio_ru || item.bio?.ru || '',
        bio_uz: item.bio_uz || item.bio?.uz || '',
        achievements: Array.isArray(item.achievements) ? item.achievements : [],
      })
    } else {
      setMemberPanel({ ...EMPTY_MEMBER, achievements: [] })
    }
  }

  const mf = (k: string, v: any) => setMemberPanel((p: any) => ({ ...p, [k]: v }))

  const handleUpload = async (file: File) => {
    setUploading(true)
    try {
      const url = await uploadMedia(file)
      mf('image', url)
    } catch { notify.error("Yuklashda xatolik") }
    finally { setUploading(false) }
  }

  const saveMember = async () => {
    setPanelSaving(true)
    const body = { ...memberPanel, achievements: (memberPanel.achievements || []).filter(Boolean) }
    try {
      if (memberPanel?.id) await api.put(`/team/${memberPanel.id}`, body)
      else await api.post('/team', body)
      setMemberPanel(null)
      const m = await api.get<any[]>('/team/admin')
      setMembers(Array.isArray(m) ? m : [])
      notify.success('Saqlandi!')
    } catch { notify.error('Xatolik') }
    finally { setPanelSaving(false) }
  }

  // ── Stat panel ──
  const openStat = (item?: any) => {
    if (item) {
      setStatPanel({
        ...item,
        title_en: item.title_en || item.title?.en || '',
        title_ru: item.title_ru || item.title?.ru || '',
        title_uz: item.title_uz || item.title?.uz || '',
        description_en: item.description_en || item.description?.en || '',
        description_ru: item.description_ru || item.description?.ru || '',
        description_uz: item.description_uz || item.description?.uz || '',
      })
    } else {
      setStatPanel({ ...EMPTY_STAT })
    }
  }

  const sf = (k: string, v: any) => setStatPanel((p: any) => ({ ...p, [k]: v }))

  const saveStat = async () => {
    setPanelSaving(true)
    try {
      if (statPanel?.id) await api.put(`/stats/${statPanel.id}`, statPanel)
      else await api.post('/stats', statPanel)
      setStatPanel(null)
      const s = await api.get<any[]>('/stats/admin')
      setStats(Array.isArray(s) ? s : [])
      notify.success('Saqlandi!')
    } catch { notify.error('Xatolik') }
    finally { setPanelSaving(false) }
  }

  // ── Delete ──
  const confirmDelete = async () => {
    if (!toDelete) return
    const ep = toDelete.type === 'member' ? `/team/${toDelete.id}` : `/stats/${toDelete.id}`
    try {
      await api.delete(ep)
      if (toDelete.type === 'member') setMembers(p => p.filter(x => x.id !== toDelete.id))
      else setStats(p => p.filter(x => x.id !== toDelete.id))
      setToDelete(null); notify.success("O'chirildi")
    } catch { notify.error('Xatolik') }
  }

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-80 gap-3">
      <div className="w-7 h-7 border-[3px] border-[#fdc700] border-t-transparent rounded-full animate-spin" />
      <span className="text-gray-700 text-xs uppercase tracking-widest">Yuklanmoqda</span>
    </div>
  )

  const sec = SECTIONS.find(s => s.id === active)!

  return (
    <div className="flex gap-5 min-h-full">

      {/* ── Left nav ── */}
      <nav className="w-44 shrink-0 pt-1 space-y-0.5">
        <p className="text-[9px] font-black text-gray-700 uppercase tracking-widest px-3 pb-2">Jamoa sahifasi</p>
        {SECTIONS.map(s => {
          const Icon = s.icon
          const on = active === s.id
          const cnt = s.id === 'members' ? members.length : stats.length
          return (
            <button key={s.id} onClick={() => setActive(s.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all ${
                on ? 'bg-[#fdc700]/10 border border-[#fdc700]/20 text-white' : 'text-gray-500 hover:text-gray-300 hover:bg-white/4'
              }`}>
              <Icon size={14} className={on ? 'text-[#fdc700]' : 'text-gray-600'} />
              <span className="text-sm font-semibold flex-1">{s.label}</span>
              <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-md ${
                on ? 'bg-[#fdc700]/20 text-[#fdc700]' : 'bg-white/6 text-gray-600'
              }`}>{cnt}</span>
            </button>
          )
        })}
      </nav>

      {/* ── Main content ── */}
      <div className="flex-1 min-w-0">
        <div className="bg-[#0d1018] border border-white/8 rounded-2xl flex flex-col overflow-hidden">

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/6 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#fdc700]/10 flex items-center justify-center">
                <sec.icon size={15} className="text-[#fdc700]" />
              </div>
              <div>
                <h2 className="text-white font-bold text-sm">{sec.label}</h2>
                <p className="text-[11px] text-gray-600">
                  {active === 'members' ? `${members.length} ta a'zo` : `${stats.length} ta statistika`}
                </p>
              </div>
            </div>
            <button
              onClick={() => active === 'members' ? openMember() : openStat()}
              className="flex items-center gap-2 px-4 py-2 bg-[#fdc700] text-black text-xs font-black uppercase tracking-wider rounded-lg hover:bg-[#f5c000] transition-all active:scale-95">
              <Plus size={13} /> Qo'shish
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto">

            {/* ── MEMBERS ── */}
            {active === 'members' && (
              members.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 gap-3">
                  <Users size={26} className="text-gray-700" />
                  <p className="text-gray-600 text-sm">Jamoa a'zolari yo'q</p>
                </div>
              ) : (
                <div className="p-4 space-y-3">
                  {members.map(member => {
                    const imgSrc = getImageUrl(member.image)
                    const name = member.name_en || member.name?.en || 'Nomsiz'
                    const position = member.position_en || member.position?.en || ''
                    const bio = member.bio_en || member.bio?.en || ''
                    return (
                      <div key={member.id}
                        className="group flex items-center gap-4 p-4 bg-[#0a0c12] border border-white/6 rounded-xl hover:border-[#fdc700]/20 transition-all">

                        {/* Avatar */}
                        <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 border-2 border-white/8 group-hover:border-[#fdc700]/30 transition-all">
                          {imgSrc ? (
                            <img src={imgSrc} alt={name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full bg-[#fdc700]/10 flex items-center justify-center">
                              <Users size={18} className="text-[#fdc700]/50" />
                            </div>
                          )}
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <p className="text-white font-bold text-sm truncate">{name}</p>
                            {!member.is_active && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/6 text-gray-600 font-bold uppercase shrink-0">Yashirin</span>
                            )}
                          </div>
                          <p className="text-[#fdc700]/80 text-xs font-semibold mb-1 truncate">{position}</p>
                          {bio && <p className="text-gray-600 text-xs line-clamp-1">{bio}</p>}
                          {(member.achievements || []).length > 0 && (
                            <div className="flex gap-1.5 mt-2 flex-wrap">
                              {(member.achievements as string[]).slice(0, 3).map((a, i) => (
                                <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 border border-white/8 text-gray-500">
                                  {a}
                                </span>
                              ))}
                              {member.achievements.length > 3 && (
                                <span className="text-[10px] text-gray-700">+{member.achievements.length - 3}</span>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Langs */}
                        <div className="flex gap-1 shrink-0">
                          {['EN', 'RU', 'UZ'].map(lang => (
                            <span key={lang} className="text-[9px] font-black px-1.5 py-0.5 rounded bg-white/5 text-gray-700 border border-white/6">{lang}</span>
                          ))}
                        </div>

                        {/* Actions */}
                        <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-all shrink-0">
                          <button onClick={() => openMember(member)}
                            className="w-8 h-8 rounded-lg bg-white/6 text-gray-500 hover:text-[#fdc700] hover:bg-[#fdc700]/10 flex items-center justify-center transition-all">
                            <Save size={13} />
                          </button>
                          <button onClick={() => setToDelete({ id: member.id, type: 'member' })}
                            className="w-8 h-8 rounded-lg bg-white/6 text-gray-500 hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center transition-all">
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )
            )}

            {/* ── STATS ── */}
            {active === 'stats' && (
              stats.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 gap-3">
                  <BarChart2 size={26} className="text-gray-700" />
                  <p className="text-gray-600 text-sm">Statistikalar yo'q</p>
                </div>
              ) : (
                <div className="p-4 grid grid-cols-3 gap-3">
                  {stats.map(item => (
                    <div key={item.id}
                      className="group bg-[#0a0c12] border border-white/6 rounded-xl p-5 text-center hover:border-[#fdc700]/20 transition-all relative">
                      <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                        <button onClick={() => openStat(item)}
                          className="w-6 h-6 rounded-lg bg-white/6 text-gray-500 hover:text-[#fdc700] hover:bg-[#fdc700]/10 flex items-center justify-center transition-all">
                          <Save size={11} />
                        </button>
                        <button onClick={() => setToDelete({ id: item.id, type: 'stat' })}
                          className="w-6 h-6 rounded-lg bg-white/6 text-gray-500 hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center transition-all">
                          <Trash2 size={11} />
                        </button>
                      </div>
                      <p className="text-3xl font-black text-[#fdc700] mb-2">{item.value}</p>
                      <p className="text-white text-sm font-bold mb-1">
                        {item.title_en || item.title?.en}
                      </p>
                      <p className="text-gray-600 text-xs line-clamp-2">
                        {item.description_en || item.description?.en}
                      </p>
                    </div>
                  ))}
                </div>
              )
            )}

          </div>
        </div>
      </div>

      {/* ── Member slide panel ── */}
      {memberPanel && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMemberPanel(null)} />
          <div className="relative w-[580px] h-full bg-[#0d1018] border-l border-white/8 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/6 shrink-0">
              <span className="text-white font-bold text-sm">
                {memberPanel?.id ? "A'zoni tahrirlash" : "Yangi a'zo"}
              </span>
              <button onClick={() => setMemberPanel(null)}
                className="w-7 h-7 rounded-lg text-gray-600 hover:text-white hover:bg-white/8 flex items-center justify-center transition-all">
                <X size={14} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">

              {/* Image upload */}
              <div>
                <Label text="Rasm" />
                <input ref={fileRef} type="file" accept="image/*" className="hidden"
                  onChange={e => { const f = e.target.files?.[0]; if (f) handleUpload(f) }} />
                <div
                  onClick={() => fileRef.current?.click()}
                  className="relative h-28 bg-[#0a0c12] border-2 border-dashed border-white/10 rounded-xl flex items-center justify-center gap-4 cursor-pointer hover:border-[#fdc700]/40 transition-all group overflow-hidden">
                  {memberPanel.image ? (
                    <>
                      <img src={getImageUrl(memberPanel.image)} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />
                      <div className="relative flex items-center gap-2 text-white">
                        <ImageIcon size={16} className="text-[#fdc700]" />
                        <span className="text-xs font-bold">Rasmni almashtirish</span>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <UploadCloud size={22} className="text-gray-600 group-hover:text-[#fdc700] transition-colors" />
                      <span className="text-xs text-gray-600 group-hover:text-gray-400 transition-colors">
                        {uploading ? 'Yuklanmoqda...' : 'Rasm yuklash'}
                      </span>
                    </div>
                  )}
                </div>
                <input
                  value={memberPanel.image || ''}
                  onChange={e => mf('image', e.target.value)}
                  placeholder="Yoki URL kiriting..."
                  className="mt-2 w-full bg-[#0a0c12] border border-white/8 rounded-lg px-3 py-2 text-gray-300 text-xs focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700"
                />
              </div>

              <LangRows label="Ism *"
                fields={['name_en', 'name_ru', 'name_uz']}
                values={[memberPanel.name_en, memberPanel.name_ru, memberPanel.name_uz]}
                onChange={mf} />

              <LangRows label="Lavozim *"
                fields={['position_en', 'position_ru', 'position_uz']}
                values={[memberPanel.position_en, memberPanel.position_ru, memberPanel.position_uz]}
                onChange={mf} />

              <LangRows label="Biografiya"
                fields={['bio_en', 'bio_ru', 'bio_uz']}
                values={[memberPanel.bio_en, memberPanel.bio_ru, memberPanel.bio_uz]}
                onChange={mf} rows={3} />

              <Divider title="Aloqa" />

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label text="Email" />
                  <div className="relative">
                    <Mail size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
                    <input
                      type="email"
                      value={memberPanel.email || ''}
                      onChange={e => mf('email', e.target.value)}
                      placeholder="email@ironex.uz"
                      className="w-full bg-[#0a0c12] border border-white/8 rounded-lg pl-9 pr-3 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700"
                    />
                  </div>
                </div>
                <div>
                  <Label text="LinkedIn" />
                  <div className="relative">
                    <Linkedin size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
                    <input
                      value={memberPanel.linkedin || ''}
                      onChange={e => mf('linkedin', e.target.value)}
                      placeholder="linkedin.com/in/..."
                      className="w-full bg-[#0a0c12] border border-white/8 rounded-lg pl-9 pr-3 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700"
                    />
                  </div>
                </div>
              </div>

              <Divider title="Yutuqlar" />

              <div className="space-y-2">
                {(memberPanel.achievements as string[]).map((a, i) => (
                  <div key={i} className="flex gap-2 items-center group/row">
                    <input
                      value={a}
                      onChange={e => {
                        const list = [...memberPanel.achievements]
                        list[i] = e.target.value
                        mf('achievements', list)
                      }}
                      placeholder="Masalan: 10 yillik tajriba..."
                      className="flex-1 bg-[#0a0c12] border border-white/8 rounded-lg px-3 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700"
                    />
                    <button
                      type="button"
                      onClick={() => mf('achievements', memberPanel.achievements.filter((_: any, idx: number) => idx !== i))}
                      className="w-8 h-9 rounded-lg bg-white/5 text-gray-700 hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center transition-all shrink-0">
                      <X size={13} />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => mf('achievements', [...memberPanel.achievements, ''])}
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-xl border border-dashed border-white/8 text-gray-600 hover:text-gray-400 hover:border-white/16 text-xs font-bold transition-all">
                  <Plus size={12} /> Yutuq qo'shish
                </button>
              </div>

              <Divider title="Sozlamalar" />
              <div className="flex items-center justify-between py-1">
                <span className="text-gray-400 text-sm">Saytda ko'rsatish</span>
                <Toggle checked={!!memberPanel.is_active} onChange={v => mf('is_active', v)} />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-white/6 flex gap-3 shrink-0">
              <button onClick={saveMember} disabled={panelSaving || uploading}
                className="flex-1 py-2.5 rounded-lg bg-[#fdc700] hover:bg-[#f5c000] text-black text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50 transition-all">
                {panelSaving ? <div className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" /> : <Save size={13} />}
                {panelSaving ? 'Saqlanmoqda...' : 'Saqlash'}
              </button>
              <button onClick={() => setMemberPanel(null)}
                className="px-5 rounded-lg bg-white/6 text-gray-400 text-xs font-bold hover:bg-white/10 hover:text-white transition-all">
                Bekor
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Stat slide panel ── */}
      {statPanel && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setStatPanel(null)} />
          <div className="relative w-[480px] h-full bg-[#0d1018] border-l border-white/8 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/6 shrink-0">
              <span className="text-white font-bold text-sm">
                {statPanel?.id ? 'Statistikani tahrirlash' : 'Yangi statistika'}
              </span>
              <button onClick={() => setStatPanel(null)}
                className="w-7 h-7 rounded-lg text-gray-600 hover:text-white hover:bg-white/8 flex items-center justify-center transition-all">
                <X size={14} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <div>
                <Label text="Qiymat *" />
                <input
                  value={statPanel.value || ''}
                  onChange={e => sf('value', e.target.value)}
                  placeholder="Masalan: 500+, 98%, 15..."
                  className="w-full bg-[#0a0c12] border border-white/8 rounded-lg px-3.5 py-2.5 text-[#fdc700] font-bold text-lg focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700 placeholder:font-normal placeholder:text-sm"
                />
              </div>
              <LangRows label="Sarlavha *"
                fields={['title_en', 'title_ru', 'title_uz']}
                values={[statPanel.title_en, statPanel.title_ru, statPanel.title_uz]}
                onChange={sf} />
              <LangRows label="Tavsif"
                fields={['description_en', 'description_ru', 'description_uz']}
                values={[statPanel.description_en, statPanel.description_ru, statPanel.description_uz]}
                onChange={sf} rows={2} />
            </div>

            <div className="px-6 py-4 border-t border-white/6 flex gap-3 shrink-0">
              <button onClick={saveStat} disabled={panelSaving}
                className="flex-1 py-2.5 rounded-lg bg-[#fdc700] hover:bg-[#f5c000] text-black text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50 transition-all">
                {panelSaving ? <div className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" /> : <Save size={13} />}
                {panelSaving ? 'Saqlanmoqda...' : 'Saqlash'}
              </button>
              <button onClick={() => setStatPanel(null)}
                className="px-5 rounded-lg bg-white/6 text-gray-400 text-xs font-bold hover:bg-white/10 hover:text-white transition-all">
                Bekor
              </button>
            </div>
          </div>
        </div>
      )}

      {toDelete && (
        <ConfirmDeleteModal
          itemName={toDelete.type === 'member' ? "ushbu a'zoni" : 'ushbu statistikani'}
          loading={false}
          onClose={() => setToDelete(null)}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  )
}
