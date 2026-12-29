'use client'

import { useEffect, useState } from 'react'
import {
  Briefcase, Heart, Save, Plus, Trash2, X,
  MapPin, Clock, ChevronDown,
  Target, Award, Users, Shield, CheckCircle,
  TrendingUp, Star, Zap, Settings, DollarSign, Coffee, Calendar,
} from 'lucide-react'
import { api, notify } from '../../../api/client'
import ConfirmDeleteModal from '../../../components/ConfirmDeleteModal'

// ─── icons ───────────────────────────────────────────────────────────────────

const ICONS: Record<string, any> = {
  Target, Award, Users, Shield, CheckCircle,
  TrendingUp, Heart, Star, Zap, Settings, DollarSign, Clock, Coffee, Calendar,
}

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

const EMPTY_JOB = {
  title_en: '', title_ru: '', title_uz: '',
  department_en: '', department_ru: '', department_uz: '',
  location: 'Tashkent, Uzbekistan', type: 'Full-time',
  description_en: '', description_ru: '', description_uz: '',
  requirements_en: '', requirements_ru: '', requirements_uz: '',
  is_active: true, order_index: 0,
}

const EMPTY_BEN = {
  icon: 'Target',
  title_en: '', title_ru: '', title_uz: '',
  description_en: '', description_ru: '', description_uz: '',
}

// ─── nav ─────────────────────────────────────────────────────────────────────

const SECTIONS = [
  { id: 'jobs',     label: 'Vakansiyalar', icon: Briefcase },
  { id: 'benefits', label: 'Imtiyozlar',   icon: Heart },
]

// ─── main ─────────────────────────────────────────────────────────────────────

export function CareersAdminFeature() {
  const [active, setActive] = useState('jobs')
  const [jobs, setJobs] = useState<any[]>([])
  const [benefits, setBenefits] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const [jobPanel, setJobPanel] = useState<any | null>(null)
  const [benPanel, setBenPanel] = useState<any | null>(null)
  const [panelSaving, setPanelSaving] = useState(false)

  const [expandedJob, setExpandedJob] = useState<string | null>(null)
  const [toDelete, setToDelete] = useState<{ id: string; type: string } | null>(null)

  const load = async () => {
    setLoading(true)
    try {
      const [j, b] = await Promise.all([
        api.get<any[]>('/jobs/admin'),
        api.get<any[]>('/benefits/admin'),
      ])
      setJobs(Array.isArray(j) ? j : [])
      setBenefits(Array.isArray(b) ? b : [])
    } catch { notify.error("Yuklab bo'lmadi") }
    finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])

  // ── Job panel ──
  const openJob = (item?: any) => {
    if (item) {
      setJobPanel({
        ...item,
        requirements_en: Array.isArray(item.requirements_en) ? item.requirements_en.join('\n') : (item.requirements_en || ''),
        requirements_ru: Array.isArray(item.requirements_ru) ? item.requirements_ru.join('\n') : (item.requirements_ru || ''),
        requirements_uz: Array.isArray(item.requirements_uz) ? item.requirements_uz.join('\n') : (item.requirements_uz || ''),
      })
    } else {
      setJobPanel({ ...EMPTY_JOB })
    }
  }

  const saveJob = async (e: React.FormEvent) => {
    e.preventDefault(); setPanelSaving(true)
    const toArr = (s: string) => (s || '').split('\n').map((x: string) => x.trim()).filter(Boolean)
    const payload = {
      ...jobPanel,
      requirements_en: toArr(jobPanel.requirements_en),
      requirements_ru: toArr(jobPanel.requirements_ru),
      requirements_uz: toArr(jobPanel.requirements_uz),
    }
    try {
      if (jobPanel?.id) await api.put(`/jobs/${jobPanel.id}`, payload)
      else await api.post('/jobs', payload)
      setJobPanel(null)
      const j = await api.get<any[]>('/jobs/admin')
      setJobs(Array.isArray(j) ? j : [])
      notify.success('Saqlandi!')
    } catch { notify.error('Xatolik') }
    finally { setPanelSaving(false) }
  }

  // ── Benefit panel ──
  const saveBenefit = async (e: React.FormEvent) => {
    e.preventDefault(); setPanelSaving(true)
    try {
      if (benPanel?.id) await api.put(`/benefits/${benPanel.id}`, benPanel)
      else await api.post('/benefits', benPanel)
      setBenPanel(null)
      const b = await api.get<any[]>('/benefits/admin')
      setBenefits(Array.isArray(b) ? b : [])
      notify.success('Saqlandi!')
    } catch { notify.error('Xatolik') }
    finally { setPanelSaving(false) }
  }

  // ── Delete ──
  const confirmDelete = async () => {
    if (!toDelete) return
    const ep = toDelete.type === 'job' ? '/jobs' : '/benefits'
    try {
      await api.delete(`${ep}/${toDelete.id}`)
      if (toDelete.type === 'job') setJobs(p => p.filter(x => x.id !== toDelete.id))
      else setBenefits(p => p.filter(x => x.id !== toDelete.id))
      setToDelete(null); notify.success("O'chirildi")
    } catch { notify.error('Xatolik') }
  }

  const jf = (k: string, v: any) => setJobPanel((p: any) => ({ ...p, [k]: v }))
  const bf = (k: string, v: any) => setBenPanel((p: any) => ({ ...p, [k]: v }))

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
        <p className="text-[9px] font-black text-gray-700 uppercase tracking-widest px-3 pb-2">Careers sahifasi</p>
        {SECTIONS.map(s => {
          const Icon = s.icon
          const on = active === s.id
          const cnt = s.id === 'jobs' ? jobs.length : benefits.length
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
                  {active === 'jobs' ? `${jobs.length} ta vakansiya` : `${benefits.length} ta imtiyoz`}
                </p>
              </div>
            </div>
            {active === 'jobs' && (
              <button onClick={() => openJob()}
                className="flex items-center gap-2 px-4 py-2 bg-[#fdc700] text-black text-xs font-black uppercase tracking-wider rounded-lg hover:bg-[#f5c000] transition-all active:scale-95">
                <Plus size={13} /> Qo'shish
              </button>
            )}
            {active === 'benefits' && (
              <button onClick={() => setBenPanel({ ...EMPTY_BEN })}
                className="flex items-center gap-2 px-4 py-2 bg-[#fdc700] text-black text-xs font-black uppercase tracking-wider rounded-lg hover:bg-[#f5c000] transition-all active:scale-95">
                <Plus size={13} /> Qo'shish
              </button>
            )}
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto">

            {/* ── JOBS ── */}
            {active === 'jobs' && (
              jobs.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 gap-3">
                  <Briefcase size={26} className="text-gray-700" />
                  <p className="text-gray-600 text-sm">Vakansiyalar yo'q</p>
                </div>
              ) : (
                <div className="p-4 space-y-2">
                  {jobs.map(job => {
                    const open = expandedJob === job.id
                    const reqs = Array.isArray(job.requirements_uz) ? job.requirements_uz : []
                    return (
                      <div key={job.id} className={`bg-[#0a0c12] border rounded-xl overflow-hidden transition-all ${open ? 'border-[#fdc700]/25' : 'border-white/6 hover:border-white/12'}`}>
                        <div className="flex items-center gap-3 px-4 py-3 cursor-pointer group" onClick={() => setExpandedJob(open ? null : job.id)}>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <p className={`text-sm font-bold truncate ${job.is_active ? 'text-white' : 'text-gray-500'}`}>
                                {job.title_en || 'Nomsiz'}
                              </p>
                              {!job.is_active && <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/6 text-gray-600 font-bold uppercase shrink-0">Yashirin</span>}
                            </div>
                            <div className="flex items-center gap-3 text-gray-600 text-xs">
                              <span className="flex items-center gap-1"><Briefcase size={10} /> {job.department_en}</span>
                              <span className="flex items-center gap-1"><MapPin size={10} /> {job.location}</span>
                              <span className="flex items-center gap-1"><Clock size={10} /> {job.type}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all shrink-0">
                            <button onClick={e => { e.stopPropagation(); openJob(job) }}
                              className="w-7 h-7 rounded-lg bg-white/6 text-gray-500 hover:text-[#fdc700] hover:bg-[#fdc700]/10 flex items-center justify-center transition-all">
                              <Save size={12} />
                            </button>
                            <button onClick={e => { e.stopPropagation(); setToDelete({ id: job.id, type: 'job' }) }}
                              className="w-7 h-7 rounded-lg bg-white/6 text-gray-500 hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center transition-all">
                              <Trash2 size={12} />
                            </button>
                          </div>
                          <ChevronDown size={14} className={`text-gray-600 transition-transform shrink-0 ${open ? 'rotate-180 text-[#fdc700]' : ''}`} />
                        </div>
                        {open && (
                          <div className="border-t border-white/6 px-4 py-4 space-y-3 bg-[#060810]">
                            {job.description_uz && (
                              <p className="text-gray-400 text-xs leading-relaxed">{job.description_uz}</p>
                            )}
                            {reqs.length > 0 && (
                              <div>
                                <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-2">Talablar</p>
                                <ul className="space-y-1">
                                  {reqs.map((r: string, i: number) => (
                                    <li key={i} className="flex items-start gap-2 text-gray-500 text-xs">
                                      <span className="w-1 h-1 rounded-full bg-[#fdc700] mt-1.5 shrink-0" />
                                      {r}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )
            )}

            {/* ── BENEFITS ── */}
            {active === 'benefits' && (
              benefits.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 gap-3">
                  <Heart size={26} className="text-gray-700" />
                  <p className="text-gray-600 text-sm">Imtiyozlar yo'q</p>
                </div>
              ) : (
                <div className="p-4 grid grid-cols-2 gap-3">
                  {benefits.map(item => {
                    const Icon = ICONS[item.icon] || Star
                    return (
                      <div key={item.id} className="group bg-[#0a0c12] border border-white/6 rounded-xl p-4 hover:border-[#fdc700]/20 transition-all">
                        <div className="flex items-start justify-between mb-3">
                          <div className="w-9 h-9 rounded-xl bg-[#fdc700]/10 flex items-center justify-center">
                            <Icon size={16} className="text-[#fdc700]" />
                          </div>
                          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                            <button onClick={() => setBenPanel({
                              ...item,
                              title_en: item.title_en || item.title?.en || '',
                              title_ru: item.title_ru || item.title?.ru || '',
                              title_uz: item.title_uz || item.title?.uz || '',
                              description_en: item.description_en || item.description?.en || '',
                              description_ru: item.description_ru || item.description?.ru || '',
                              description_uz: item.description_uz || item.description?.uz || '',
                            })}
                              className="w-6 h-6 rounded-lg bg-white/6 text-gray-500 hover:text-[#fdc700] hover:bg-[#fdc700]/10 flex items-center justify-center transition-all">
                              <Save size={11} />
                            </button>
                            <button onClick={() => setToDelete({ id: item.id, type: 'benefit' })}
                              className="w-6 h-6 rounded-lg bg-white/6 text-gray-500 hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center transition-all">
                              <Trash2 size={11} />
                            </button>
                          </div>
                        </div>
                        <p className="text-white text-sm font-bold mb-1 truncate">{item.title_en || item.title?.en}</p>
                        <p className="text-gray-600 text-xs line-clamp-2">{item.description_en || item.description?.en}</p>
                      </div>
                    )
                  })}
                </div>
              )
            )}

          </div>
        </div>
      </div>

      {/* ── Job slide panel ── */}
      {jobPanel && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setJobPanel(null)} />
          <div className="relative w-[560px] h-full bg-[#0d1018] border-l border-white/8 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/6 shrink-0">
              <span className="text-white font-bold text-sm">{jobPanel?.id ? 'Vakansiyani tahrirlash' : 'Yangi vakansiya'}</span>
              <button onClick={() => setJobPanel(null)} className="w-7 h-7 rounded-lg text-gray-600 hover:text-white hover:bg-white/8 flex items-center justify-center transition-all"><X size={14} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <LangRows label="Lavozim nomi *"
                fields={['title_en', 'title_ru', 'title_uz']}
                values={[jobPanel.title_en, jobPanel.title_ru, jobPanel.title_uz]}
                onChange={jf} />
              <LangRows label="Bo'lim *"
                fields={['department_en', 'department_ru', 'department_uz']}
                values={[jobPanel.department_en, jobPanel.department_ru, jobPanel.department_uz]}
                onChange={jf} />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label text="Joylashuv" />
                  <input value={jobPanel.location || ''} onChange={e => jf('location', e.target.value)}
                    className="w-full bg-[#0a0c12] border border-white/8 rounded-lg px-3.5 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700" />
                </div>
                <div>
                  <Label text="Ish turi" />
                  <select value={jobPanel.type || ''} onChange={e => jf('type', e.target.value)}
                    className="w-full bg-[#0a0c12] border border-white/8 rounded-lg px-3.5 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-[#fdc700]/40 transition-all appearance-none">
                    {['Full-time', 'Part-time', 'Remote', 'Contract', 'Internship'].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <LangRows label="Ta'rif"
                fields={['description_en', 'description_ru', 'description_uz']}
                values={[jobPanel.description_en, jobPanel.description_ru, jobPanel.description_uz]}
                onChange={jf} rows={3} />
              <LangRows label="Talablar (har biri yangi qatordan)"
                fields={['requirements_en', 'requirements_ru', 'requirements_uz']}
                values={[jobPanel.requirements_en, jobPanel.requirements_ru, jobPanel.requirements_uz]}
                onChange={jf} rows={5} />
              <Divider title="Sozlamalar" />
              <div className="flex items-center justify-between py-1">
                <span className="text-gray-400 text-sm">Saytda ko'rsatish</span>
                <Toggle checked={!!jobPanel.is_active} onChange={v => jf('is_active', v)} />
              </div>
            </div>
            <div className="px-6 py-4 border-t border-white/6 flex gap-3 shrink-0">
              <button onClick={saveJob as any} disabled={panelSaving}
                className="flex-1 py-2.5 rounded-lg bg-[#fdc700] hover:bg-[#f5c000] text-black text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50 transition-all">
                {panelSaving ? <div className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" /> : <Save size={13} />}
                {panelSaving ? 'Saqlanmoqda...' : 'Saqlash'}
              </button>
              <button type="button" onClick={() => setJobPanel(null)}
                className="px-5 rounded-lg bg-white/6 text-gray-400 text-xs font-bold hover:bg-white/10 hover:text-white transition-all">Bekor</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Benefit slide panel ── */}
      {benPanel && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setBenPanel(null)} />
          <div className="relative w-[500px] h-full bg-[#0d1018] border-l border-white/8 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/6 shrink-0">
              <span className="text-white font-bold text-sm">{benPanel?.id ? 'Imtiyozni tahrirlash' : 'Yangi imtiyoz'}</span>
              <button onClick={() => setBenPanel(null)} className="w-7 h-7 rounded-lg text-gray-600 hover:text-white hover:bg-white/8 flex items-center justify-center transition-all"><X size={14} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <div>
                <Label text="Ikonka tanlang" />
                <div className="grid grid-cols-7 gap-2">
                  {Object.entries(ICONS).map(([id, Icon]) => (
                    <button key={id} type="button" onClick={() => bf('icon', id)}
                      className={`w-full aspect-square rounded-xl border flex items-center justify-center transition-all ${
                        benPanel.icon === id ? 'bg-[#fdc700]/15 border-[#fdc700]/50 text-[#fdc700]' : 'bg-[#0a0c12] border-white/6 text-gray-600 hover:border-white/16 hover:text-gray-400'
                      }`}>
                      <Icon size={16} />
                    </button>
                  ))}
                </div>
              </div>
              <LangRows label="Sarlavha *"
                fields={['title_en', 'title_ru', 'title_uz']}
                values={[benPanel.title_en, benPanel.title_ru, benPanel.title_uz]}
                onChange={bf} />
              <LangRows label="Ta'rif *"
                fields={['description_en', 'description_ru', 'description_uz']}
                values={[benPanel.description_en, benPanel.description_ru, benPanel.description_uz]}
                onChange={bf} rows={3} />
            </div>
            <div className="px-6 py-4 border-t border-white/6 flex gap-3 shrink-0">
              <button onClick={saveBenefit as any} disabled={panelSaving}
                className="flex-1 py-2.5 rounded-lg bg-[#fdc700] hover:bg-[#f5c000] text-black text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50 transition-all">
                {panelSaving ? <div className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" /> : <Save size={13} />}
                {panelSaving ? 'Saqlanmoqda...' : 'Saqlash'}
              </button>
              <button type="button" onClick={() => setBenPanel(null)}
                className="px-5 rounded-lg bg-white/6 text-gray-400 text-xs font-bold hover:bg-white/10 hover:text-white transition-all">Bekor</button>
            </div>
          </div>
        </div>
      )}

      {toDelete && (
        <ConfirmDeleteModal
          itemName={toDelete.type === 'job' ? 'ushbu vakansiyani' : 'ushbu imtiyozni'}
          loading={false}
          onClose={() => setToDelete(null)}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  )
}
