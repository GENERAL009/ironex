'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Save, Plus, Trash2, X, Upload, Image as ImageIcon,
  MessageSquare, BarChart2, Star, Check, User,
} from 'lucide-react'
import { api, notify } from '../../../api/client'
import { uploadMedia } from '../../../infrastructure/http/ApiClient'
import ConfirmDeleteModal from '../../../components/ConfirmDeleteModal'
import { getImageUrl } from '../../../shared/utils/imageUrl'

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
    { code: fields[0], flag: '🇬🇧', label: 'EN' },
    { code: fields[1], flag: '🇷🇺', label: 'RU' },
    { code: fields[2], flag: '🇺🇿', label: 'UZ' },
  ]
  return (
    <div>
      <Label text={label} />
      <div className="space-y-2">
        {langs.map(({ code, flag, label: lbl }, i) => (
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
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative w-10 h-5 rounded-full transition-all ${checked ? 'bg-[#fdc700]' : 'bg-white/10'}`}
    >
      <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
  )
}

function ImageUpload({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [uploading, setUploading] = useState(false)
  const ref = useRef<HTMLInputElement>(null)

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return
    setUploading(true)
    try { const url = await uploadMedia(file); onChange(url); notify.success('Yuklandi') }
    catch (err: any) { notify.error(err.message || 'Xatolik') }
    finally { setUploading(false) }
  }

  return (
    <div className="space-y-2">
      {value && (
        <div className="relative w-full h-32 rounded-xl overflow-hidden border border-white/8">
          <img src={getImageUrl(value)} alt="" className="w-full h-full object-cover" />
          <button type="button" onClick={() => onChange('')} className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-rose-500 transition-all">
            <X size={11} />
          </button>
        </div>
      )}
      <div
        onClick={() => !uploading && ref.current?.click()}
        className={`flex items-center justify-center gap-2 h-11 border-2 border-dashed rounded-xl cursor-pointer transition-all ${uploading ? 'opacity-50 pointer-events-none border-white/8' : 'border-[#fdc700]/20 hover:border-[#fdc700]/50 hover:bg-[#fdc700]/4'}`}
      >
        <input ref={ref} type="file" accept="image/*" className="hidden" onChange={handleFile} />
        {uploading
          ? <div className="w-3.5 h-3.5 border-2 border-[#fdc700] border-t-transparent rounded-full animate-spin" />
          : <><Upload size={13} className="text-[#fdc700]/50" /><span className="text-[#fdc700]/50 text-[11px] font-bold uppercase tracking-wide">Rasm yuklash</span></>
        }
      </div>
    </div>
  )
}

// ─── empty defaults ───────────────────────────────────────────────────────────

const EMPTY_GAL = { src: '', title_en: '', title_ru: '', title_uz: '', category: '', description_en: '', description_ru: '', description_uz: '', is_active: true, order_index: 0 }
const EMPTY_TEST = { name: '', company: '', role_en: '', role_ru: '', role_uz: '', rating: 5, text_en: '', text_ru: '', text_uz: '', is_active: true, order_index: 0 }

// ─── nav ──────────────────────────────────────────────────────────────────────

const SECTIONS = [
  { id: 'gallery',      label: 'Galereya',   icon: ImageIcon,     count: (s: any) => s.gallery?.length ?? 0 },
  { id: 'testimonials', label: 'Fikrlar',    icon: MessageSquare, count: (s: any) => s.testimonials?.length ?? 0 },
  { id: 'stats',        label: 'Statistika', icon: BarChart2,     count: (s: any) => s.stats?.length ?? 0 },
]

// ─── main ─────────────────────────────────────────────────────────────────────

export function GalleryAdminFeature() {
  const [active, setActive] = useState('gallery')
  const [gallery, setGallery] = useState<any[]>([])
  const [testimonials, setTestimonials] = useState<any[]>([])
  const [stats, setStats] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const [galPanel, setGalPanel] = useState<any | null>(null)
  const [testPanel, setTestPanel] = useState<any | null>(null)
  const [panelSaving, setPanelSaving] = useState(false)

  const [statsSaving, setStatsSaving] = useState(false)
  const [statsSaved, setStatsSaved] = useState(false)

  const [toDelete, setToDelete] = useState<{ id: string; type: 'gallery' | 'testimonial' } | null>(null)

  const counts = { gallery, testimonials, stats }

  const load = async () => {
    setLoading(true)
    try {
      const [g, t, s] = await Promise.all([
        api.get<any[]>('/gallery/admin'),
        api.get<any[]>('/testimonials/admin'),
        api.get<any>('/settings'),
      ])
      setGallery(Array.isArray(g) ? g : [])
      setTestimonials(Array.isArray(t) ? t : [])
      setStats(Array.isArray(s?.gallery_stats) ? s.gallery_stats : [])
    } catch { notify.error("Yuklab bo'lmadi") }
    finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])

  // ── Gallery ──
  const submitGallery = async (e: React.FormEvent) => {
    e.preventDefault(); setPanelSaving(true)
    try {
      if (galPanel?.id) await api.put(`/gallery/${galPanel.id}`, galPanel)
      else await api.post('/gallery', galPanel)
      setGalPanel(null)
      const g = await api.get<any[]>('/gallery/admin')
      setGallery(Array.isArray(g) ? g : [])
      notify.success('Saqlandi!')
    } catch { notify.error('Xatolik') }
    finally { setPanelSaving(false) }
  }

  // ── Testimonials ──
  const submitTestimonial = async (e: React.FormEvent) => {
    e.preventDefault(); setPanelSaving(true)
    try {
      const payload = { ...testPanel, rating: Number(testPanel.rating) }
      if (testPanel?.id) await api.put(`/testimonials/${testPanel.id}`, payload)
      else await api.post('/testimonials', payload)
      setTestPanel(null)
      const t = await api.get<any[]>('/testimonials/admin')
      setTestimonials(Array.isArray(t) ? t : [])
      notify.success('Saqlandi!')
    } catch { notify.error('Xatolik') }
    finally { setPanelSaving(false) }
  }

  // ── Stats ──
  const saveStats = async () => {
    setStatsSaving(true)
    try {
      await api.put('/settings/gallery_stats', stats)
      setStatsSaved(true); setTimeout(() => setStatsSaved(false), 2000)
      notify.success('Saqlandi!')
    } catch { notify.error('Xatolik') }
    finally { setStatsSaving(false) }
  }

  // ── Delete ──
  const confirmDelete = async () => {
    if (!toDelete) return
    try {
      await api.delete(`/${toDelete.type === 'gallery' ? 'gallery' : 'testimonials'}/${toDelete.id}`)
      if (toDelete.type === 'gallery') setGallery(p => p.filter(x => x.id !== toDelete.id))
      else setTestimonials(p => p.filter(x => x.id !== toDelete.id))
      setToDelete(null); notify.success("O'chirildi")
    } catch { notify.error('Xatolik') }
  }

  const gf = (k: string, v: any) => setGalPanel((p: any) => ({ ...p, [k]: v }))
  const tf = (k: string, v: any) => setTestPanel((p: any) => ({ ...p, [k]: v }))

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
        <p className="text-[9px] font-black text-gray-700 uppercase tracking-widest px-3 pb-2">Gallery sahifasi</p>
        {SECTIONS.map(s => {
          const Icon = s.icon
          const on = active === s.id
          const cnt = s.id === 'gallery' ? gallery.length : s.id === 'testimonials' ? testimonials.length : stats.length
          return (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all ${
                on ? 'bg-[#fdc700]/10 border border-[#fdc700]/20 text-white' : 'text-gray-500 hover:text-gray-300 hover:bg-white/4'
              }`}
            >
              <Icon size={14} className={on ? 'text-[#fdc700]' : 'text-gray-600'} />
              <span className="text-sm font-semibold flex-1">{s.label}</span>
              <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-md ${on ? 'bg-[#fdc700]/20 text-[#fdc700]' : 'bg-white/6 text-gray-600'}`}>{cnt}</span>
            </button>
          )
        })}
      </nav>

      {/* ── Main panel ── */}
      <div className="flex-1 min-w-0">
        <div className="bg-[#0d1018] border border-white/8 rounded-2xl overflow-hidden">

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#fdc700]/10 flex items-center justify-center">
                <sec.icon size={15} className="text-[#fdc700]" />
              </div>
              <div>
                <h2 className="text-white font-bold text-sm">{sec.label}</h2>
                <p className="text-[11px] text-gray-600">Gallery · {sec.label} bo'limi</p>
              </div>
            </div>
            {active === 'gallery' && (
              <button
                onClick={() => setGalPanel({ ...EMPTY_GAL })}
                className="flex items-center gap-2 px-4 py-2 bg-[#fdc700] text-black text-xs font-black uppercase tracking-wider rounded-lg hover:bg-[#f5c000] transition-all active:scale-95"
              >
                <Plus size={13} /> Qo'shish
              </button>
            )}
            {active === 'testimonials' && (
              <button
                onClick={() => setTestPanel({ ...EMPTY_TEST })}
                className="flex items-center gap-2 px-4 py-2 bg-[#fdc700] text-black text-xs font-black uppercase tracking-wider rounded-lg hover:bg-[#f5c000] transition-all active:scale-95"
              >
                <Plus size={13} /> Qo'shish
              </button>
            )}
            {active === 'stats' && (
              <button
                onClick={saveStats}
                disabled={statsSaving}
                className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all active:scale-95 disabled:opacity-60 ${
                  statsSaved ? 'bg-emerald-500 text-white' : 'bg-[#fdc700] hover:bg-[#f5c000] text-black'
                }`}
              >
                {statsSaving ? <div className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  : statsSaved ? <Check size={13} /> : <Save size={13} />}
                {statsSaving ? 'Saqlanmoqda...' : statsSaved ? 'Saqlandi!' : 'Saqlash'}
              </button>
            )}
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto max-h-[calc(100vh-180px)]">

            {/* ── GALLERY ── */}
            {active === 'gallery' && (
              gallery.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 gap-3 border border-dashed border-white/8 rounded-2xl">
                  <ImageIcon size={26} className="text-gray-700" />
                  <p className="text-gray-600 text-sm">Galereya bo'sh</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                  {gallery.map(item => (
                    <div key={item.id} className="group bg-[#0a0c12] border border-white/6 rounded-xl overflow-hidden hover:border-[#fdc700]/20 transition-all">
                      <div className="relative h-40 bg-white/4">
                        {item.src
                          ? <img src={getImageUrl(item.src)} alt="" className="w-full h-full object-cover" />
                          : <div className="w-full h-full flex items-center justify-center"><ImageIcon size={22} className="text-gray-700" /></div>
                        }
                        {!item.is_active && (
                          <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 text-gray-500 text-[10px] font-bold uppercase">Yashirin</div>
                        )}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-2">
                          <button onClick={() => setGalPanel({ ...item })} className="px-3 py-1.5 bg-[#fdc700] text-black text-[11px] font-black rounded-lg">Tahrirlash</button>
                          <button onClick={() => setToDelete({ id: item.id, type: 'gallery' })} className="px-3 py-1.5 bg-rose-500 text-white text-[11px] font-black rounded-lg">O'chirish</button>
                        </div>
                      </div>
                      <div className="p-3 border-t border-white/4">
                        <p className="text-white text-sm font-semibold truncate">{item.title_en || 'Nomsiz'}</p>
                        <p className="text-gray-600 text-[11px] mt-0.5">{item.category}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}

            {/* ── TESTIMONIALS ── */}
            {active === 'testimonials' && (
              testimonials.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 gap-3 border border-dashed border-white/8 rounded-2xl">
                  <MessageSquare size={26} className="text-gray-700" />
                  <p className="text-gray-600 text-sm">Fikrlar yo'q</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {testimonials.map(item => (
                    <div key={item.id} className="group flex items-start gap-4 p-4 bg-[#0a0c12] border border-white/6 rounded-xl hover:border-[#fdc700]/20 transition-all">
                      <div className="w-10 h-10 rounded-full bg-[#fdc700]/10 flex items-center justify-center shrink-0">
                        <User size={16} className="text-[#fdc700]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-white text-sm font-bold">{item.name}</p>
                          <span className="text-gray-700 text-xs">·</span>
                          <p className="text-gray-500 text-xs">{item.company}</p>
                          {!item.is_active && <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/6 text-gray-600 font-bold uppercase">Yashirin</span>}
                        </div>
                        <p className="text-[#fdc700]/70 text-[11px] font-semibold mb-1.5">{item.role_en}</p>
                        <div className="flex gap-0.5 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={10} className={i < item.rating ? 'text-[#fdc700] fill-[#fdc700]' : 'text-gray-700'} />
                          ))}
                        </div>
                        <p className="text-gray-500 text-xs line-clamp-2 italic">"{item.text_en}"</p>
                      </div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all shrink-0">
                        <button onClick={() => setTestPanel({ ...item })} className="w-7 h-7 rounded-lg bg-white/6 text-gray-500 hover:text-[#fdc700] hover:bg-[#fdc700]/10 flex items-center justify-center transition-all">
                          <Save size={12} />
                        </button>
                        <button onClick={() => setToDelete({ id: item.id, type: 'testimonial' })} className="w-7 h-7 rounded-lg bg-white/6 text-gray-500 hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center transition-all">
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}

            {/* ── STATS ── */}
            {active === 'stats' && (
              <div className="space-y-2">
                {stats.map((stat, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-[#0a0c12] rounded-xl border border-white/6 group">
                    <input
                      value={stat.value || ''}
                      onChange={e => { const arr = [...stats]; arr[i] = { ...arr[i], value: e.target.value }; setStats(arr) }}
                      placeholder="98%"
                      className="w-20 shrink-0 bg-[#060810] border border-white/8 rounded-lg px-3 py-2.5 text-[#fdc700] text-sm font-black text-center focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700 placeholder:font-normal"
                    />
                    {(['en', 'ru', 'uz'] as const).map(lang => (
                      <input
                        key={lang}
                        value={stat.label?.[lang] || ''}
                        onChange={e => {
                          const arr = [...stats]
                          arr[i] = { ...arr[i], label: { ...(arr[i].label || {}), [lang]: e.target.value } }
                          setStats(arr)
                        }}
                        placeholder={lang.toUpperCase()}
                        className="flex-1 bg-[#060810] border border-white/6 rounded-lg px-3 py-2.5 text-gray-300 text-xs focus:outline-none focus:border-[#fdc700]/30 transition-all placeholder:text-gray-700"
                      />
                    ))}
                    <button
                      onClick={() => setStats(stats.filter((_, idx) => idx !== i))}
                      className="w-7 h-7 rounded-lg text-gray-700 hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center transition-all shrink-0 opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => setStats([...stats, { value: '', label: { en: '', ru: '', uz: '' } }])}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-dashed border-white/8 text-gray-600 hover:text-gray-400 hover:border-white/16 text-xs font-bold transition-all"
                >
                  <Plus size={12} /> Stat qo'shish
                </button>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* ── Gallery slide panel ── */}
      {galPanel && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setGalPanel(null)} />
          <div className="relative w-[520px] h-full bg-[#0d1018] border-l border-white/8 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/6 shrink-0">
              <span className="text-white font-bold text-sm">{galPanel?.id ? 'Rasmni tahrirlash' : 'Yangi rasm'}</span>
              <button onClick={() => setGalPanel(null)} className="w-7 h-7 rounded-lg text-gray-600 hover:text-white hover:bg-white/8 flex items-center justify-center transition-all"><X size={14} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <ImageUpload value={galPanel.src || ''} onChange={v => gf('src', v)} />

              <div>
                <Label text="URL (yoki yuqoridagi yuklash)" />
                <input value={galPanel.src || ''} onChange={e => gf('src', e.target.value)} placeholder="https://..." className="w-full bg-[#0a0c12] border border-white/8 rounded-lg px-3.5 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700" />
              </div>

              <LangRows
                label="Sarlavha *"
                fields={['title_en', 'title_ru', 'title_uz']}
                values={[galPanel.title_en, galPanel.title_ru, galPanel.title_uz]}
                onChange={gf}
              />

              <div>
                <Label text="Kategoriya *" />
                <input value={galPanel.category || ''} onChange={e => gf('category', e.target.value)} placeholder="Factory, Projects, Welding..." className="w-full bg-[#0a0c12] border border-white/8 rounded-lg px-3.5 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700" />
              </div>

              <LangRows
                label="Tavsif"
                fields={['description_en', 'description_ru', 'description_uz']}
                values={[galPanel.description_en, galPanel.description_ru, galPanel.description_uz]}
                onChange={gf}
                rows={2}
              />

              <Divider title="Sozlamalar" />
              <div className="flex items-center justify-between py-1">
                <span className="text-gray-400 text-sm">Saytda ko'rsatish</span>
                <Toggle checked={!!galPanel.is_active} onChange={v => gf('is_active', v)} />
              </div>
            </div>
            <div className="px-6 py-4 border-t border-white/6 flex gap-3 shrink-0">
              <button onClick={submitGallery as any} disabled={panelSaving} className="flex-1 py-2.5 rounded-lg bg-[#fdc700] hover:bg-[#f5c000] text-black text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50 transition-all">
                {panelSaving ? <div className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" /> : <Save size={13} />}
                {panelSaving ? 'Saqlanmoqda...' : 'Saqlash'}
              </button>
              <button type="button" onClick={() => setGalPanel(null)} className="px-5 rounded-lg bg-white/6 text-gray-400 text-xs font-bold hover:bg-white/10 hover:text-white transition-all">Bekor</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Testimonial slide panel ── */}
      {testPanel && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setTestPanel(null)} />
          <div className="relative w-[520px] h-full bg-[#0d1018] border-l border-white/8 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/6 shrink-0">
              <span className="text-white font-bold text-sm">{testPanel?.id ? 'Fikrni tahrirlash' : 'Yangi fikr'}</span>
              <button onClick={() => setTestPanel(null)} className="w-7 h-7 rounded-lg text-gray-600 hover:text-white hover:bg-white/8 flex items-center justify-center transition-all"><X size={14} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-5">

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label text="Ism-sharif *" />
                  <input value={testPanel.name || ''} onChange={e => tf('name', e.target.value)} placeholder="Abdulla Karimov" required className="w-full bg-[#0a0c12] border border-white/8 rounded-lg px-3.5 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700" />
                </div>
                <div>
                  <Label text="Kompaniya *" />
                  <input value={testPanel.company || ''} onChange={e => tf('company', e.target.value)} placeholder="Ironex Corp" required className="w-full bg-[#0a0c12] border border-white/8 rounded-lg px-3.5 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700" />
                </div>
              </div>

              <LangRows
                label="Lavozim *"
                fields={['role_en', 'role_ru', 'role_uz']}
                values={[testPanel.role_en, testPanel.role_ru, testPanel.role_uz]}
                onChange={tf}
              />

              <div>
                <Label text={`Reyting: ${testPanel.rating}/5`} />
                <div className="flex items-center gap-3 px-4 py-3 bg-[#0a0c12] border border-white/8 rounded-lg">
                  {[1,2,3,4,5].map(n => (
                    <button key={n} type="button" onClick={() => tf('rating', n)}>
                      <Star size={20} className={n <= testPanel.rating ? 'text-[#fdc700] fill-[#fdc700]' : 'text-gray-700'} />
                    </button>
                  ))}
                </div>
              </div>

              <LangRows
                label="Fikr matni *"
                fields={['text_en', 'text_ru', 'text_uz']}
                values={[testPanel.text_en, testPanel.text_ru, testPanel.text_uz]}
                onChange={tf}
                rows={3}
              />

              <Divider title="Sozlamalar" />
              <div className="flex items-center justify-between py-1">
                <span className="text-gray-400 text-sm">Saytda ko'rsatish</span>
                <Toggle checked={!!testPanel.is_active} onChange={v => tf('is_active', v)} />
              </div>
            </div>
            <div className="px-6 py-4 border-t border-white/6 flex gap-3 shrink-0">
              <button onClick={submitTestimonial as any} disabled={panelSaving} className="flex-1 py-2.5 rounded-lg bg-[#fdc700] hover:bg-[#f5c000] text-black text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50 transition-all">
                {panelSaving ? <div className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" /> : <Save size={13} />}
                {panelSaving ? 'Saqlanmoqda...' : 'Saqlash'}
              </button>
              <button type="button" onClick={() => setTestPanel(null)} className="px-5 rounded-lg bg-white/6 text-gray-400 text-xs font-bold hover:bg-white/10 hover:text-white transition-all">Bekor</button>
            </div>
          </div>
        </div>
      )}

      {toDelete && (
        <ConfirmDeleteModal
          itemName={toDelete.type === 'gallery' ? 'ushbu rasmni' : 'ushbu fikrni'}
          loading={false}
          onClose={() => setToDelete(null)}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  )
}
