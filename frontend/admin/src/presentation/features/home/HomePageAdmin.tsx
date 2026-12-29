'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Save, Plus, Trash2, X, Upload,
  BarChart2, AlignLeft, Check,
} from 'lucide-react'
import { api, notify } from '../../../api/client'
import { uploadMedia } from '../../../infrastructure/http/ApiClient'

// ─── shared components ────────────────────────────────────────────────────────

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

function LangRows({ label, value, onChange, rows = 0 }: {
  label: string; value: any; onChange: (v: any) => void; rows?: number
}) {
  const v = value || {}
  const langs = [
    { code: 'en', flag: '🇬🇧' },
    { code: 'ru', flag: '🇷🇺' },
    { code: 'uz', flag: '🇺🇿' },
  ]
  return (
    <div>
      <Label text={label} />
      <div className="space-y-2">
        {langs.map(({ code, flag }) => (
          <div key={code} className="relative">
            <span className="absolute left-3 top-3 text-[11px] font-black text-gray-600 w-5 text-center select-none">{code.toUpperCase()}</span>
            {rows > 1 ? (
              <textarea
                value={v[code] ?? ''}
                onChange={e => onChange({ ...v, [code]: e.target.value })}
                placeholder={`${flag}  Kiriting...`}
                rows={rows}
                className="w-full bg-[#0a0c12] border border-white/8 rounded-lg pl-10 pr-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700 resize-none"
              />
            ) : (
              <input
                value={v[code] ?? ''}
                onChange={e => onChange({ ...v, [code]: e.target.value })}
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

function ImageField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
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
    <div>
      <Label text={label} />
      {value && (
        <div className="relative w-full h-28 rounded-xl overflow-hidden border border-white/8 mb-2">
          <img src={value} alt="" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-rose-500 transition-all"
          >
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

// ─── nav config ──────────────────────────────────────────────────────────────

const SECTIONS = [
  { id: 'about',  label: 'About',      icon: AlignLeft, saveKeys: ['home_about_section'] },
  { id: 'stats',  label: 'Statistika', icon: BarChart2,  saveKeys: ['home_stats'] },
]

// ─── main ─────────────────────────────────────────────────────────────────────

export default function HomePageAdmin() {
  const [active, setActive] = useState('about')
  const [settings, setSettings] = useState<Record<string, any>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [savedSec, setSavedSec] = useState('')

  const load = async () => {
    setLoading(true)
    try {
      const s = await api.get<any>('/settings')
      setSettings(s)
    } catch { notify.error("Yuklab bo'lmadi") }
    finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])

  const upd = (key: string, field: string, val: any) =>
    setSettings(p => ({ ...p, [key]: { ...(p[key] || {}), [field]: val } }))

  const saveSection = async () => {
    const sec = SECTIONS.find(s => s.id === active)
    if (!sec?.saveKeys.length) return
    setSaving(true)
    try {
      await Promise.all(sec.saveKeys.map(k => api.put(`/settings/${k}`, settings[k])))
      setSavedSec(active)
      setTimeout(() => setSavedSec(''), 2000)
      notify.success('Saqlandi!')
    } catch { notify.error('Xatolik') }
    finally { setSaving(false) }
  }

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-80 gap-3">
      <div className="w-7 h-7 border-[3px] border-[#fdc700] border-t-transparent rounded-full animate-spin" />
      <span className="text-gray-700 text-xs uppercase tracking-widest">Yuklanmoqda</span>
    </div>
  )

  const sec = SECTIONS.find(s => s.id === active)!
  const isSaved = savedSec === active

  return (
    <div className="flex gap-5 min-h-full">

      {/* ── Left nav ── */}
      <nav className="w-44 shrink-0 pt-1 space-y-0.5">
        <p className="text-[9px] font-black text-gray-700 uppercase tracking-widest px-3 pb-2">Home sahifasi</p>
        {SECTIONS.map(s => {
          const Icon = s.icon
          const on = active === s.id
          return (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all ${
                on ? 'bg-[#fdc700]/10 border border-[#fdc700]/20 text-white' : 'text-gray-500 hover:text-gray-300 hover:bg-white/4'
              }`}
            >
              <Icon size={14} className={on ? 'text-[#fdc700]' : 'text-gray-600'} />
              <span className="text-sm font-semibold">{s.label}</span>
            </button>
          )
        })}
      </nav>

      {/* ── Main panel ── */}
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="bg-[#0d1018] border border-white/8 rounded-2xl flex flex-col overflow-hidden">

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/6 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#fdc700]/10 flex items-center justify-center">
                <sec.icon size={15} className="text-[#fdc700]" />
              </div>
              <div>
                <h2 className="text-white font-bold text-sm">{sec.label}</h2>
                <p className="text-[11px] text-gray-600">Home · {sec.label} bo'limi</p>
              </div>
            </div>
            <button
              onClick={saveSection}
              disabled={saving}
              className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all active:scale-95 disabled:opacity-60 ${
                isSaved ? 'bg-emerald-500 text-white' : 'bg-[#fdc700] hover:bg-[#f5c000] text-black'
              }`}
            >
              {saving
                ? <div className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                : isSaved ? <Check size={13} /> : <Save size={13} />}
              {saving ? 'Saqlanmoqda...' : isSaved ? 'Saqlandi!' : 'Saqlash'}
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-180px)]">

            {/* ── ABOUT ── */}
            {active === 'about' && (() => {
              const ab = settings.home_about_section || {}
              const set = (field: string, val: any) => upd('home_about_section', field, val)
              return (
                <>
                  <LangRows label="Sarlavha" value={ab.title} onChange={v => set('title', v)} rows={2} />
                  <LangRows label="Tavsif" value={ab.description} onChange={v => set('description', v)} rows={3} />

                  <Divider title="Rasmlar" />
                  <div className="grid grid-cols-2 gap-4">
                    <ImageField label="Asosiy rasm" value={ab.image_1 || ''} onChange={v => set('image_1', v)} />
                    <ImageField label="Qo'shimcha rasm" value={ab.image_2 || ''} onChange={v => set('image_2', v)} />
                  </div>

                  <Divider title="Ustunliklar" />
                  <div className="space-y-2">
                    {Array.from({ length: Math.max(
                      (ab.features?.en || []).length,
                      (ab.features?.ru || []).length,
                      (ab.features?.uz || []).length,
                    ) }).map((_, i) => (
                      <div key={i} className="flex items-center gap-2 p-2.5 bg-[#0a0c12] rounded-xl border border-white/6 group">
                        <span className="text-gray-700 text-[11px] font-mono w-5 text-center shrink-0">{i + 1}</span>
                        {(['en', 'ru', 'uz'] as const).map(lang => (
                          <input
                            key={lang}
                            value={ab.features?.[lang]?.[i] || ''}
                            onChange={e => {
                              const feats = { ...(ab.features || {}) }
                              const arr = [...(Array.isArray(feats[lang]) ? feats[lang] : [])]
                              arr[i] = e.target.value
                              set('features', { ...feats, [lang]: arr })
                            }}
                            placeholder={lang.toUpperCase()}
                            className="flex-1 bg-[#060810] border border-white/6 rounded-lg px-3 py-2 text-gray-300 text-xs focus:outline-none focus:border-[#fdc700]/30 transition-all placeholder:text-gray-700"
                          />
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            const feats = { ...(ab.features || {}) };
                            (['en', 'ru', 'uz'] as const).forEach(l => {
                              feats[l] = (feats[l] || []).filter((_: any, idx: number) => idx !== i)
                            })
                            set('features', feats)
                          }}
                          className="w-7 h-7 rounded-lg text-gray-700 hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center transition-all shrink-0 opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        const feats = { ...(ab.features || { en: [], ru: [], uz: [] }) };
                        (['en', 'ru', 'uz'] as const).forEach(l => {
                          feats[l] = [...(Array.isArray(feats[l]) ? feats[l] : []), '']
                        })
                        set('features', feats)
                      }}
                      className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-dashed border-white/8 text-gray-600 hover:text-gray-400 hover:border-white/16 text-xs font-bold transition-all"
                    >
                      <Plus size={12} /> Ustunlik qo'shish
                    </button>
                  </div>
                </>
              )
            })()}

            {/* ── STATS ── */}
            {active === 'stats' && (() => {
              const stats: any[] = Array.isArray(settings.home_stats) ? settings.home_stats : []
              const setStats = (arr: any[]) => setSettings(p => ({ ...p, home_stats: arr }))
              return (
                <div className="space-y-2">
                  {stats.map((stat, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-[#0a0c12] rounded-xl border border-white/6 group">
                      <input
                        value={stat.value || ''}
                        onChange={e => {
                          const arr = [...stats]; arr[i] = { ...arr[i], value: e.target.value }
                          setStats(arr)
                        }}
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
              )
            })()}

          </div>
        </div>
      </div>
    </div>
  )
}
