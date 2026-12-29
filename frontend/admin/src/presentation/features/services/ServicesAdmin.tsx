'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Wrench, ListOrdered, Save, Plus, Trash2, X,
  UploadCloud, ImageIcon, CheckCircle,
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
              <textarea value={values[i] || ''} onChange={e => onChange(code, e.target.value)}
                placeholder={`${flag}  Kiriting...`} rows={rows}
                className="w-full bg-[#0a0c12] border border-white/8 rounded-lg pl-10 pr-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700 resize-none" />
            ) : (
              <input value={values[i] || ''} onChange={e => onChange(code, e.target.value)}
                placeholder={`${flag}  Kiriting...`}
                className="w-full bg-[#0a0c12] border border-white/8 rounded-lg pl-10 pr-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700" />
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

const EMPTY_SVC = {
  title_en: '', title_ru: '', title_uz: '',
  tagline_en: '', tagline_ru: '', tagline_uz: '',
  description_en: '', description_ru: '', description_uz: '',
  image: '',
  features_en: [] as string[], features_ru: [] as string[], features_uz: [] as string[],
  specs: [] as { label: string; value: string }[],
  is_active: true, order_index: 0,
}

const EMPTY_PROC = {
  step: 1,
  title_en: '', title_ru: '', title_uz: '',
  description_en: '', description_ru: '', description_uz: '',
}

const SECTIONS = [
  { id: 'services',  label: 'Xizmatlar',  icon: Wrench },
  { id: 'processes', label: 'Jarayonlar', icon: ListOrdered },
]

// ─── main ─────────────────────────────────────────────────────────────────────

export function ServicesAdminFeature() {
  const [active, setActive] = useState('services')
  const [services, setServices]   = useState<any[]>([])
  const [processes, setProcesses] = useState<any[]>([])
  const [loading, setLoading]     = useState(true)

  const [svcPanel,  setSvcPanel]  = useState<any | null>(null)
  const [procPanel, setProcPanel] = useState<any | null>(null)
  const [panelSaving, setPanelSaving] = useState(false)
  const [uploading,   setUploading]   = useState(false)
  const [toDelete, setToDelete] = useState<{ id: string; type: string } | null>(null)

  const fileRef = useRef<HTMLInputElement>(null)

  const load = async () => {
    setLoading(true)
    try {
      const [sv, pr] = await Promise.all([
        api.get<any[]>('/services/admin'),
        api.get<any[]>('/processes'),
      ])
      setServices(Array.isArray(sv) ? sv : [])
      setProcesses(Array.isArray(pr) ? [...pr].sort((a, b) => (a.step ?? 0) - (b.step ?? 0)) : [])
    } catch { notify.error("Yuklab bo'lmadi") }
    finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])

  // ── Service panel ──
  const openSvc = (item?: any) => {
    if (item) {
      setSvcPanel({
        ...item,
        features_en: Array.isArray(item.features_en) ? item.features_en : (item.features?.en || []),
        features_ru: Array.isArray(item.features_ru) ? item.features_ru : (item.features?.ru || []),
        features_uz: Array.isArray(item.features_uz) ? item.features_uz : (item.features?.uz || []),
        specs: Array.isArray(item.specs) ? item.specs : [],
      })
    } else {
      setSvcPanel({ ...EMPTY_SVC, features_en: [], features_ru: [], features_uz: [], specs: [] })
    }
  }

  const sv = (k: string, v: any) => setSvcPanel((p: any) => ({ ...p, [k]: v }))

  const handleUpload = async (file: File) => {
    setUploading(true)
    try { const url = await uploadMedia(file); sv('image', url) }
    catch { notify.error("Yuklashda xatolik") }
    finally { setUploading(false) }
  }

  // features helpers — all 3 langs move together (same row count)
  const addFeatureRow = () => setSvcPanel((p: any) => ({
    ...p,
    features_en: [...p.features_en, ''],
    features_ru: [...p.features_ru, ''],
    features_uz: [...p.features_uz, ''],
  }))
  const removeFeatureRow = (i: number) => setSvcPanel((p: any) => ({
    ...p,
    features_en: p.features_en.filter((_: any, idx: number) => idx !== i),
    features_ru: p.features_ru.filter((_: any, idx: number) => idx !== i),
    features_uz: p.features_uz.filter((_: any, idx: number) => idx !== i),
  }))
  const setFeature = (lang: 'en' | 'ru' | 'uz', i: number, val: string) => setSvcPanel((p: any) => {
    const arr = [...p[`features_${lang}`]]
    arr[i] = val
    return { ...p, [`features_${lang}`]: arr }
  })

  const addSpec = () => setSvcPanel((p: any) => ({ ...p, specs: [...p.specs, { label: '', value: '' }] }))
  const removeSpec = (i: number) => setSvcPanel((p: any) => ({ ...p, specs: p.specs.filter((_: any, idx: number) => idx !== i) }))
  const setSpec = (i: number, field: 'label' | 'value', val: string) => setSvcPanel((p: any) => {
    const arr = [...p.specs]; arr[i] = { ...arr[i], [field]: val }; return { ...p, specs: arr }
  })

  const saveSvc = async () => {
    setPanelSaving(true)
    const body = {
      ...svcPanel,
      features_en: svcPanel.features_en.filter(Boolean),
      features_ru: svcPanel.features_ru.filter(Boolean),
      features_uz: svcPanel.features_uz.filter(Boolean),
      specs: svcPanel.specs.filter((s: any) => s.label || s.value),
    }
    try {
      if (svcPanel?.id) await api.put(`/services/${svcPanel.id}`, body)
      else await api.post('/services', body)
      setSvcPanel(null)
      const sv2 = await api.get<any[]>('/services/admin')
      setServices(Array.isArray(sv2) ? sv2 : [])
      notify.success('Saqlandi!')
    } catch { notify.error('Xatolik') }
    finally { setPanelSaving(false) }
  }

  // ── Process panel ──
  const openProc = (item?: any) => {
    if (item) {
      setProcPanel({
        ...item,
        title_en: item.title_en || item.title?.en || '',
        title_ru: item.title_ru || item.title?.ru || '',
        title_uz: item.title_uz || item.title?.uz || '',
        description_en: item.description_en || item.description?.en || '',
        description_ru: item.description_ru || item.description?.ru || '',
        description_uz: item.description_uz || item.description?.uz || '',
      })
    } else {
      setProcPanel({ ...EMPTY_PROC, step: (processes.length + 1) })
    }
  }

  const pf = (k: string, v: any) => setProcPanel((p: any) => ({ ...p, [k]: v }))

  const saveProc = async () => {
    setPanelSaving(true)
    const body = { ...procPanel, step: Number(procPanel.step) }
    try {
      if (procPanel?.id) await api.put(`/processes/${procPanel.id}`, body)
      else await api.post('/processes', body)
      setProcPanel(null)
      const pr = await api.get<any[]>('/processes')
      setProcesses(Array.isArray(pr) ? [...pr].sort((a, b) => (a.step ?? 0) - (b.step ?? 0)) : [])
      notify.success('Saqlandi!')
    } catch { notify.error('Xatolik') }
    finally { setPanelSaving(false) }
  }

  // ── Delete ──
  const confirmDelete = async () => {
    if (!toDelete) return
    const ep = toDelete.type === 'service' ? `/services/${toDelete.id}` : `/processes/${toDelete.id}`
    try {
      await api.delete(ep)
      if (toDelete.type === 'service') setServices(p => p.filter(x => x.id !== toDelete.id))
      else setProcesses(p => p.filter(x => x.id !== toDelete.id))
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
        <p className="text-[9px] font-black text-gray-700 uppercase tracking-widest px-3 pb-2">Xizmatlar sahifasi</p>
        {SECTIONS.map(s => {
          const Icon = s.icon
          const on = active === s.id
          const cnt = s.id === 'services' ? services.length : processes.length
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
                  {active === 'services' ? `${services.length} ta xizmat` : `${processes.length} ta jarayon`}
                </p>
              </div>
            </div>
            <button onClick={() => active === 'services' ? openSvc() : openProc()}
              className="flex items-center gap-2 px-4 py-2 bg-[#fdc700] text-black text-xs font-black uppercase tracking-wider rounded-lg hover:bg-[#f5c000] transition-all active:scale-95">
              <Plus size={13} /> Qo'shish
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto">

            {/* ── SERVICES ── */}
            {active === 'services' && (
              services.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 gap-3">
                  <Wrench size={26} className="text-gray-700" />
                  <p className="text-gray-600 text-sm">Xizmatlar yo'q</p>
                </div>
              ) : (
                <div className="p-4 space-y-3">
                  {services.map(item => {
                    const img = getImageUrl(item.image)
                    const title = item.title_en || item.title?.en || 'Nomsiz'
                    const tagline = item.tagline_en || item.tagline?.en || ''
                    const desc = item.description_en || item.description?.en || ''
                    const feats = Array.isArray(item.features_en) ? item.features_en : (item.features?.en || [])
                    return (
                      <div key={item.id}
                        className="group flex gap-4 p-4 bg-[#0a0c12] border border-white/6 rounded-xl hover:border-[#fdc700]/20 transition-all">
                        {/* Thumb */}
                        <div className="w-24 h-20 rounded-xl overflow-hidden shrink-0 border border-white/8 bg-white/4">
                          {img
                            ? <img src={img} alt={title} className="w-full h-full object-cover" />
                            : <div className="w-full h-full flex items-center justify-center"><Wrench size={18} className="text-gray-700" /></div>}
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-0.5">
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="text-white font-bold text-sm truncate">{title}</p>
                                {!item.is_active && <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/6 text-gray-600 font-bold uppercase shrink-0">Yashirin</span>}
                              </div>
                              {tagline && <p className="text-[#fdc700]/70 text-xs font-semibold truncate">{tagline}</p>}
                            </div>
                            <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-all shrink-0">
                              <button onClick={() => openSvc(item)}
                                className="w-7 h-7 rounded-lg bg-white/6 text-gray-500 hover:text-[#fdc700] hover:bg-[#fdc700]/10 flex items-center justify-center transition-all">
                                <Save size={12} />
                              </button>
                              <button onClick={() => setToDelete({ id: item.id, type: 'service' })}
                                className="w-7 h-7 rounded-lg bg-white/6 text-gray-500 hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center transition-all">
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                          {desc && <p className="text-gray-600 text-xs line-clamp-1 mt-1">{desc}</p>}
                          {feats.length > 0 && (
                            <div className="flex gap-1.5 mt-2 flex-wrap">
                              {feats.slice(0, 4).map((f: string, i: number) => (
                                <span key={i} className="flex items-center gap-1 text-[10px] text-gray-600 bg-white/4 border border-white/6 px-2 py-0.5 rounded-md">
                                  <CheckCircle size={9} className="text-emerald-600" /> {f}
                                </span>
                              ))}
                              {feats.length > 4 && <span className="text-[10px] text-gray-700">+{feats.length - 4}</span>}
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )
            )}

            {/* ── PROCESSES ── */}
            {active === 'processes' && (
              processes.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 gap-3">
                  <ListOrdered size={26} className="text-gray-700" />
                  <p className="text-gray-600 text-sm">Jarayonlar yo'q</p>
                </div>
              ) : (
                <div className="p-4 space-y-2">
                  {processes.map(item => {
                    const title = item.title_en || item.title?.en || 'Nomsiz'
                    const desc = item.description_en || item.description?.en || ''
                    return (
                      <div key={item.id ?? item.step}
                        className="group flex items-center gap-4 p-4 bg-[#0a0c12] border border-white/6 rounded-xl hover:border-[#fdc700]/20 transition-all">
                        {/* Step badge */}
                        <div className="w-12 h-12 rounded-xl bg-[#fdc700]/10 border border-[#fdc700]/20 flex items-center justify-center shrink-0">
                          <span className="text-[#fdc700] text-lg font-black">{item.step ?? 0}</span>
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <p className="text-white font-bold text-sm truncate">{title}</p>
                          {desc && <p className="text-gray-600 text-xs line-clamp-1 mt-0.5">{desc}</p>}
                        </div>

                        {/* Langs */}
                        <div className="flex gap-1 shrink-0">
                          {['EN', 'RU', 'UZ'].map(l => (
                            <span key={l} className="text-[9px] font-black px-1.5 py-0.5 rounded bg-white/5 text-gray-700 border border-white/6">{l}</span>
                          ))}
                        </div>

                        {/* Actions */}
                        <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-all shrink-0">
                          <button onClick={() => openProc(item)}
                            className="w-7 h-7 rounded-lg bg-white/6 text-gray-500 hover:text-[#fdc700] hover:bg-[#fdc700]/10 flex items-center justify-center transition-all">
                            <Save size={12} />
                          </button>
                          <button onClick={() => setToDelete({ id: item.id, type: 'process' })}
                            className="w-7 h-7 rounded-lg bg-white/6 text-gray-500 hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center transition-all">
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* ── Service slide panel ── */}
      {svcPanel && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSvcPanel(null)} />
          <div className="relative w-[620px] h-full bg-[#0d1018] border-l border-white/8 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/6 shrink-0">
              <span className="text-white font-bold text-sm">{svcPanel?.id ? 'Xizmatni tahrirlash' : 'Yangi xizmat'}</span>
              <button onClick={() => setSvcPanel(null)} className="w-7 h-7 rounded-lg text-gray-600 hover:text-white hover:bg-white/8 flex items-center justify-center transition-all"><X size={14} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">

              {/* Image */}
              <div>
                <Label text="Rasm" />
                <input ref={fileRef} type="file" accept="image/*" className="hidden"
                  onChange={e => { const f = e.target.files?.[0]; if (f) handleUpload(f) }} />
                <div onClick={() => fileRef.current?.click()}
                  className="relative h-28 bg-[#0a0c12] border-2 border-dashed border-white/10 rounded-xl flex items-center justify-center cursor-pointer hover:border-[#fdc700]/40 transition-all group overflow-hidden">
                  {svcPanel.image ? (
                    <>
                      <img src={getImageUrl(svcPanel.image)} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />
                      <div className="relative flex items-center gap-2 text-white">
                        <ImageIcon size={15} className="text-[#fdc700]" />
                        <span className="text-xs font-bold">Rasmni almashtirish</span>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <UploadCloud size={22} className="text-gray-600 group-hover:text-[#fdc700] transition-colors" />
                      <span className="text-xs text-gray-600">{uploading ? 'Yuklanmoqda...' : 'Rasm yuklash'}</span>
                    </div>
                  )}
                </div>
                <input value={svcPanel.image || ''} onChange={e => sv('image', e.target.value)}
                  placeholder="Yoki URL kiriting..."
                  className="mt-2 w-full bg-[#0a0c12] border border-white/8 rounded-lg px-3 py-2 text-gray-300 text-xs focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700" />
              </div>

              <LangRows label="Sarlavha *"
                fields={['title_en', 'title_ru', 'title_uz']}
                values={[svcPanel.title_en, svcPanel.title_ru, svcPanel.title_uz]}
                onChange={sv} />

              <LangRows label="Tagline"
                fields={['tagline_en', 'tagline_ru', 'tagline_uz']}
                values={[svcPanel.tagline_en, svcPanel.tagline_ru, svcPanel.tagline_uz]}
                onChange={sv} />

              <LangRows label="Tavsif *"
                fields={['description_en', 'description_ru', 'description_uz']}
                values={[svcPanel.description_en, svcPanel.description_ru, svcPanel.description_uz]}
                onChange={sv} rows={3} />

              {/* Features */}
              <Divider title="Xususiyatlar" />
              <div className="space-y-3">
                {svcPanel.features_en.map((_: string, i: number) => (
                  <div key={i} className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black text-gray-700 uppercase tracking-widest">#{i + 1}</span>
                      <button type="button" onClick={() => removeFeatureRow(i)}
                        className="w-5 h-5 rounded text-gray-700 hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center transition-all">
                        <X size={11} />
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {(['en', 'ru', 'uz'] as const).map((lang, li) => {
                        const flags = ['🇬🇧', '🇷🇺', '🇺🇿']
                        const lbls = ['EN', 'RU', 'UZ']
                        return (
                          <div key={lang} className="relative">
                            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[9px] font-black text-gray-700 select-none">{lbls[li]}</span>
                            <input value={svcPanel[`features_${lang}`][i] || ''} onChange={e => setFeature(lang, i, e.target.value)}
                              placeholder={flags[li]}
                              className="w-full bg-[#0a0c12] border border-white/8 rounded-lg pl-7 pr-2 py-2 text-gray-200 text-xs focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700" />
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
                <button type="button" onClick={addFeatureRow}
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-xl border border-dashed border-white/8 text-gray-600 hover:text-gray-400 hover:border-white/16 text-xs font-bold transition-all">
                  <Plus size={12} /> Xususiyat qo'shish
                </button>
              </div>

              {/* Specs */}
              <Divider title="Texnik xususiyatlar" />
              <div className="space-y-2">
                {svcPanel.specs.map((spec: { label: string; value: string }, i: number) => (
                  <div key={i} className="flex gap-2 items-center group/row">
                    <input value={spec.label} onChange={e => setSpec(i, 'label', e.target.value)}
                      placeholder="Masalan: Material"
                      className="flex-1 bg-[#0a0c12] border border-white/8 rounded-lg px-3 py-2.5 text-gray-200 text-xs focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700" />
                    <input value={spec.value} onChange={e => setSpec(i, 'value', e.target.value)}
                      placeholder="Masalan: Po'lat"
                      className="flex-1 bg-[#0a0c12] border border-white/8 rounded-lg px-3 py-2.5 text-[#fdc700] text-xs font-semibold focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700 placeholder:font-normal" />
                    <button type="button" onClick={() => removeSpec(i)}
                      className="w-8 h-9 rounded-lg bg-white/5 text-gray-700 hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center transition-all shrink-0">
                      <X size={13} />
                    </button>
                  </div>
                ))}
                <button type="button" onClick={addSpec}
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-xl border border-dashed border-white/8 text-gray-600 hover:text-gray-400 hover:border-white/16 text-xs font-bold transition-all">
                  <Plus size={12} /> Spec qo'shish
                </button>
              </div>

              <Divider title="Sozlamalar" />
              <div className="flex items-center justify-between py-1">
                <span className="text-gray-400 text-sm">Saytda ko'rsatish</span>
                <Toggle checked={!!svcPanel.is_active} onChange={v => sv('is_active', v)} />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-white/6 flex gap-3 shrink-0">
              <button onClick={saveSvc} disabled={panelSaving || uploading}
                className="flex-1 py-2.5 rounded-lg bg-[#fdc700] hover:bg-[#f5c000] text-black text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50 transition-all">
                {panelSaving ? <div className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" /> : <Save size={13} />}
                {panelSaving ? 'Saqlanmoqda...' : 'Saqlash'}
              </button>
              <button onClick={() => setSvcPanel(null)}
                className="px-5 rounded-lg bg-white/6 text-gray-400 text-xs font-bold hover:bg-white/10 hover:text-white transition-all">Bekor</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Process slide panel ── */}
      {procPanel && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setProcPanel(null)} />
          <div className="relative w-[500px] h-full bg-[#0d1018] border-l border-white/8 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/6 shrink-0">
              <span className="text-white font-bold text-sm">{procPanel?.id ? 'Jarayonni tahrirlash' : 'Yangi jarayon'}</span>
              <button onClick={() => setProcPanel(null)} className="w-7 h-7 rounded-lg text-gray-600 hover:text-white hover:bg-white/8 flex items-center justify-center transition-all"><X size={14} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <div>
                <Label text="Qadam raqami *" />
                <input type="number" min={1}
                  value={procPanel.step ?? 1}
                  onChange={e => pf('step', e.target.value)}
                  className="w-24 bg-[#0a0c12] border border-white/8 rounded-lg px-3.5 py-2.5 text-[#fdc700] font-black text-2xl text-center focus:outline-none focus:border-[#fdc700]/40 transition-all" />
              </div>
              <LangRows label="Sarlavha *"
                fields={['title_en', 'title_ru', 'title_uz']}
                values={[procPanel.title_en, procPanel.title_ru, procPanel.title_uz]}
                onChange={pf} />
              <LangRows label="Tavsif"
                fields={['description_en', 'description_ru', 'description_uz']}
                values={[procPanel.description_en, procPanel.description_ru, procPanel.description_uz]}
                onChange={pf} rows={3} />
            </div>

            <div className="px-6 py-4 border-t border-white/6 flex gap-3 shrink-0">
              <button onClick={saveProc} disabled={panelSaving}
                className="flex-1 py-2.5 rounded-lg bg-[#fdc700] hover:bg-[#f5c000] text-black text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50 transition-all">
                {panelSaving ? <div className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" /> : <Save size={13} />}
                {panelSaving ? 'Saqlanmoqda...' : 'Saqlash'}
              </button>
              <button onClick={() => setProcPanel(null)}
                className="px-5 rounded-lg bg-white/6 text-gray-400 text-xs font-bold hover:bg-white/10 hover:text-white transition-all">Bekor</button>
            </div>
          </div>
        </div>
      )}

      {toDelete && (
        <ConfirmDeleteModal
          itemName={toDelete.type === 'service' ? 'ushbu xizmatni' : 'ushbu jarayonni'}
          loading={false}
          onClose={() => setToDelete(null)}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  )
}
