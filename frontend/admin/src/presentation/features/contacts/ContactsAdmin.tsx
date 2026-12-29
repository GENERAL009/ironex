'use client'

import { useEffect, useState } from 'react'
import { Building2, MapPin, Save, Check, Link } from 'lucide-react'
import { api, notify } from '../../../api/client'

function Label({ text }: { text: string }) {
  return <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.12em] mb-2">{text}</p>
}

export function ContactsAdminFeature() {
  const [footer, setFooter] = useState<any[]>([])
  const [location, setLocation] = useState({ text: '', url: '' })
  const [loading, setLoading] = useState(true)

  const [footerSaving, setFooterSaving] = useState(false)
  const [footerSaved, setFooterSaved] = useState(false)
  const [locSaving, setLocSaving] = useState(false)
  const [locSaved, setLocSaved] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const settings = await api.get<any>('/settings')
      setFooter(Array.isArray(settings?.about_footer) ? settings.about_footer : [])
      setLocation({
        text: settings?.contact_location?.text || '',
        url: settings?.contact_location?.url || '',
      })
    } catch { notify.error("Yuklab bo'lmadi") }
    finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])

  const setFooterVal = (i: number, field: string, val: string) =>
    setFooter(p => p.map((item, idx) => idx === i ? { ...item, [field]: val } : item))

  const setFooterLabel = (i: number, lang: string, val: string) =>
    setFooter(p => p.map((item, idx) => idx === i
      ? { ...item, label: { ...(item.label || {}), [lang]: val } }
      : item
    ))

  const saveFooter = async () => {
    setFooterSaving(true)
    try {
      await api.put('/settings/about_footer', footer)
      setFooterSaved(true); setTimeout(() => setFooterSaved(false), 2000)
      notify.success('Saqlandi!')
    } catch { notify.error('Xatolik') }
    finally { setFooterSaving(false) }
  }

  const saveLocation = async () => {
    setLocSaving(true)
    try {
      await api.put('/settings/contact_location', location)
      setLocSaved(true); setTimeout(() => setLocSaved(false), 2000)
      notify.success('Saqlandi!')
    } catch { notify.error('Xatolik') }
    finally { setLocSaving(false) }
  }

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-80 gap-3">
      <div className="w-7 h-7 border-[3px] border-[#fdc700] border-t-transparent rounded-full animate-spin" />
      <span className="text-gray-700 text-xs uppercase tracking-widest">Yuklanmoqda</span>
    </div>
  )

  return (
    <div className="space-y-4">

      {/* ── Lokatsiya ── */}
      <div className="bg-[#0d1018] border border-white/8 rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#fdc700]/10 flex items-center justify-center">
              <MapPin size={15} className="text-[#fdc700]" />
            </div>
            <div>
              <h2 className="text-white font-bold text-sm">Lokatsiya</h2>
              <p className="text-[11px] text-gray-600">Saytda ko'rinadigan manzil va Google Maps havolasi</p>
            </div>
          </div>
          <button onClick={saveLocation} disabled={locSaving}
            className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all active:scale-95 disabled:opacity-60 ${
              locSaved ? 'bg-emerald-500 text-white' : 'bg-[#fdc700] hover:bg-[#f5c000] text-black'
            }`}>
            {locSaving ? <div className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              : locSaved ? <Check size={13} /> : <Save size={13} />}
            {locSaving ? 'Saqlanmoqda...' : locSaved ? 'Saqlandi!' : 'Saqlash'}
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <Label text="Manzil matni (saytda ko'rinadi)" />
            <div className="relative">
              <MapPin size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-600" />
              <input
                value={location.text}
                onChange={e => setLocation(p => ({ ...p, text: e.target.value }))}
                placeholder="Masalan: Toshkent, O'zbekiston"
                className="w-full bg-[#0a0c12] border border-white/8 rounded-xl pl-10 pr-4 py-3 text-gray-200 text-sm focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700"
              />
            </div>
          </div>

          <div>
            <Label text="Google Maps havolasi" />
            <div className="relative">
              <Link size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-600" />
              <input
                value={location.url}
                onChange={e => setLocation(p => ({ ...p, url: e.target.value }))}
                placeholder="https://maps.app.goo.gl/..."
                className="w-full bg-[#0a0c12] border border-white/8 rounded-xl pl-10 pr-4 py-3 text-[#fdc700] text-sm focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700 placeholder:text-gray-700"
              />
            </div>
            {location.url && (
              <a href={location.url} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-2 text-[11px] text-[#fdc700]/60 hover:text-[#fdc700] transition-colors">
                <MapPin size={11} /> Havolani tekshirish ↗
              </a>
            )}
          </div>
        </div>
      </div>

      {/* ── Kompaniya ma'lumotlari ── */}
      <div className="bg-[#0d1018] border border-white/8 rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#fdc700]/10 flex items-center justify-center">
              <Building2 size={15} className="text-[#fdc700]" />
            </div>
            <div>
              <h2 className="text-white font-bold text-sm">Kompaniya ma'lumotlari</h2>
              <p className="text-[11px] text-gray-600">{footer.length} ta ma'lumot</p>
            </div>
          </div>
          <button onClick={saveFooter} disabled={footerSaving}
            className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all active:scale-95 disabled:opacity-60 ${
              footerSaved ? 'bg-emerald-500 text-white' : 'bg-[#fdc700] hover:bg-[#f5c000] text-black'
            }`}>
            {footerSaving ? <div className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              : footerSaved ? <Check size={13} /> : <Save size={13} />}
            {footerSaving ? 'Saqlanmoqda...' : footerSaved ? 'Saqlandi!' : 'Saqlash'}
          </button>
        </div>

        <div className="p-6 space-y-2">
          {footer.map((item, i) => {
            if (i === 0) return null;
            return (
              <div key={i} className="flex items-center gap-2 p-2.5 bg-[#0a0c12] rounded-xl border border-white/6 hover:border-white/10 transition-all">
                <input
                  value={item.value || ''}
                  onChange={e => setFooterVal(i, 'value', e.target.value)}
                  placeholder="Qiymat..."
                  className="w-40 shrink-0 bg-[#060810] border border-white/6 rounded-lg px-3 py-2 text-[#fdc700] text-xs font-bold focus:outline-none focus:border-[#fdc700]/40 transition-all placeholder:text-gray-700 placeholder:font-normal"
                />
                {(['en', 'ru', 'uz'] as const).map(lang => (
                  <div key={lang} className="flex-1 relative">
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] font-black text-gray-700 select-none">{lang.toUpperCase()}</span>
                    <input
                      value={item.label?.[lang] || ''}
                      onChange={e => setFooterLabel(i, lang, e.target.value)}
                      placeholder="Nom..."
                      className="w-full bg-[#060810] border border-white/6 rounded-lg pl-8 pr-3 py-2 text-gray-300 text-xs focus:outline-none focus:border-[#fdc700]/30 transition-all placeholder:text-gray-700"
                    />
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  )
}
