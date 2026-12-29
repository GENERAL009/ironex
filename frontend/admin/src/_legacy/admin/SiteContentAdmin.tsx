import { useEffect, useRef, useState } from 'react'
import { api, getErrorMessage, notify } from '../../api/client'
import { uploadMedia } from '../../infrastructure/http/ApiClient'
import ConfirmDeleteModal from '../../components/ConfirmDeleteModal'

const TABS = [
  { key: 'home_hero',           label: 'Home Hero' },
  { key: 'home_stats',          label: 'Home Stats' },
  { key: 'home_services_meta',  label: 'Home Services' },
  { key: 'home_about_section',  label: 'Home About' },
  { key: 'home_cta',            label: 'Home CTA' },
  { key: 'about_footer',        label: 'Site Contact/Footer' },
]

const MEDIA_BASE = typeof window !== 'undefined' ? (process.env.NEXT_PUBLIC_BASE_URL || '') : ''

function ImageUploadField({ 
  label, 
  value, 
  onChange 
}: { 
  label: string; 
  value: string; 
  onChange: (v: string) => void 
}) {
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    
    setUploading(true)
    try {
      const url = await uploadMedia(file)
      const fullUrl = url.startsWith('http') ? url : `${MEDIA_BASE}${url}`
      onChange(fullUrl)
      notify.success('Image uploaded successfully')
    } catch (err: any) {
      notify.error(err.message || 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="mb-6 p-5 rounded-2xl bg-white/[0.03] border border-[#FDC700]/10">
      <p className="text-[10px] font-bold text-gray-400 mb-3 uppercase tracking-widest">{label}</p>
      
      <div className="flex flex-col md:flex-row gap-5 items-start">
        {/* Preview */}
        <div className="relative w-full md:w-48 h-32 rounded-xl overflow-hidden bg-black/40 border border-white/5 shadow-inner grow-0">
          {value ? (
            <img src={value} alt="preview" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-gray-700">
               <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
               <span className="text-[10px] uppercase font-black opacity-20">No Image</span>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex-1 w-full space-y-3">
          <input 
            className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-2 text-[#FDC700] text-sm focus:outline-none focus:border-[#fdc700] transition-all"
            value={value || ''} 
            onChange={e => onChange(e.target.value)}
            placeholder="Paste image URL here..."
          />
          <div className="flex gap-2">
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
            <button 
              type="button"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
              className="px-5 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-bold hover:bg-white/10 transition-all flex items-center gap-2"
            >
              {uploading ? (
                <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4m4-7l5-5 5 5m-5-5v12"/></svg>
              )}
              {uploading ? 'UPLOADING...' : 'UPLOAD IMAGE'}
            </button>
            {value && (
              <button 
                type="button"
                onClick={() => onChange('')}
                className="px-5 py-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-bold hover:bg-rose-500/20 transition-all"
              >
                REMOVE
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function LangFields({
  label,
  value,
  onChange,
  rows = 1,
}: {
  label: string
  value: { en?: string; ru?: string; uz?: string }
  onChange: (v: { en: string; ru: string; uz: string }) => void
  rows?: number
}) {
  const v = value || {}
  return (
    <div className="mb-6 p-4 rounded-xl bg-white/[0.02] border border-white/5">
      <p className="text-xs font-bold text-[#fdc700] mb-3 uppercase tracking-wider">{label}</p>
      {(['en', 'ru', 'uz'] as const).map(lang => (
        <div key={lang} className="flex items-center gap-3 mb-2.5 last:mb-0">
          <span className="text-[10px] font-bold text-gray-500 w-6 uppercase">{lang}</span>
          <textarea
            className="flex-1 bg-[#0a0a0a] border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#fdc700] transition-colors resize-none"
            rows={rows}
            value={v[lang] ?? ''}
            onChange={e => onChange({ en: v.en ?? '', ru: v.ru ?? '', uz: v.uz ?? '', [lang]: e.target.value })}
            onInput={e => {
              const target = e.target as HTMLTextAreaElement;
              if (rows === 1) {
                target.style.height = 'auto';
                target.style.height = target.scrollHeight + 'px';
              }
            }}
          />
        </div>
      ))}
    </div>
  )
}

function FeaturesEditor({ value, onChange }: { value: any; onChange: (v: any) => void }) {
  const v = value || { en: [], ru: [], uz: [] }
  const en = Array.isArray(v.en) ? v.en : []
  const ru = Array.isArray(v.ru) ? v.ru : []
  const uz = Array.isArray(v.uz) ? v.uz : []

  const maxLen = Math.max(en.length, ru.length, uz.length, 0)
  const rows = Array.from({ length: maxLen })

  const upd = (idx: number, lang: string, text: string) => {
    const newArr = [...(v[lang] || [])]
    while (newArr.length <= idx) newArr.push('')
    newArr[idx] = text
    onChange({ ...v, [lang]: newArr })
  }

  const removeRow = (idx: number) => {
    const newV = {
      en: en.filter((_, i) => i !== idx),
      ru: ru.filter((_, i) => i !== idx),
      uz: uz.filter((_, i) => i !== idx),
    }
    onChange(newV)
  }

  const addRow = () => {
    onChange({ en: [...en, ''], ru: [...ru, ''], uz: [...uz, ''] })
  }

  return (
    <div className="space-y-4">
      <div className="hidden md:grid grid-cols-3 gap-3 px-1">
        <div className="text-[10px] font-bold text-[#FDC700] uppercase tracking-widest opacity-70">English (EN)</div>
        <div className="text-[10px] font-bold text-[#FDC700] uppercase tracking-widest opacity-70">Russian (RU)</div>
        <div className="text-[10px] font-bold text-[#FDC700] uppercase tracking-widest opacity-70">Uzbek (UZ)</div>
      </div>

      <div className="space-y-3">
        {rows.map((_, idx) => (
          <div key={idx} className="flex gap-3 items-end group">
            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3">
              <input 
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#fdc700]"
                value={en[idx] ?? ''}
                onChange={e => upd(idx, 'en', e.target.value)}
                placeholder="Feature (EN)"
              />
              <input 
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#fdc700]"
                value={ru[idx] ?? ''}
                onChange={e => upd(idx, 'ru', e.target.value)}
                placeholder="Feature (RU)"
              />
              <input 
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#fdc700]"
                value={uz[idx] ?? ''}
                onChange={e => upd(idx, 'uz', e.target.value)}
                placeholder="Feature (UZ)"
              />
            </div>
            <button 
              type="button" 
              onClick={() => removeRow(idx)} 
              className="w-10 h-[40px] flex items-center justify-center text-rose-500/40 hover:text-rose-500 bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/20 rounded-xl transition-all shrink-0 md:opacity-0 group-hover:opacity-100"
              title="O'chirish"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
            </button>
          </div>
        ))}
      </div>
      <button type="button" onClick={addRow} className="w-full py-4 rounded-2xl border-2 border-dashed border-white/5 text-gray-500 hover:text-[#fdc700] hover:border-[#fdc700]/50 transition-all font-bold text-xs uppercase tracking-widest bg-white/[0.01]">+ Add New Feature Row</button>
    </div>
  )
}

function ListEditor({ value, onChange, addLabel, itemLabel = "Value" }: { value: any[]; onChange: (v: any[]) => void; addLabel: string; itemLabel?: string }) {
  const items = Array.isArray(value) ? value : []
  const upd = (idx: number, field: string, val: any) => {
    const newItems = [...items]
    newItems[idx] = { ...newItems[idx], [field]: val }
    onChange(newItems)
  }
  const [showConfirm, setShowConfirm] = useState(false)
  const [toRemove, setToRemove] = useState<number | null>(null)
  const askRemove = (idx: number) => { setToRemove(idx); setShowConfirm(true) }
  const confirmRemove = () => { if (toRemove !== null) onChange(items.filter((_, i) => i !== toRemove)); setShowConfirm(false); setToRemove(null) }
  const add = () => onChange([...items, { value: '', label: { en: '', ru: '', uz: '' } }])

  return (
    <div className="space-y-4">
      {items.map((item, idx) => (
        <div key={idx} className="relative p-5 rounded-2xl bg-white/[0.03] border border-white/10 group">
          <button onClick={() => askRemove(idx)} className="absolute top-4 right-4 text-rose-500 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold uppercase">Remove</button>
          <div className="flex gap-4">
            <div className="w-1/3">
              <p className="text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest">{itemLabel}</p>
              <textarea className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-[#fdc700] min-h-[44px] resize-none" value={item.value || ''} onChange={e => upd(idx, 'value', e.target.value)} />
            </div>
            <div className="flex-1"><LangFields label="Display Name / Key" value={item.label} onChange={v => upd(idx, 'label', v)} /></div>
          </div>
        </div>
      ))}
      <button onClick={add} className="w-full py-4 rounded-2xl border-2 border-dashed border-white/10 text-gray-500 hover:border-[#fdc700] hover:text-[#fdc700] transition-all font-bold text-xs uppercase tracking-widest">{addLabel}</button>
      {showConfirm && <ConfirmDeleteModal itemName={toRemove !== null ? items[toRemove]?.value : ''} message="Remove this item?" loading={false} onClose={() => setShowConfirm(false)} onConfirm={confirmRemove} />}
    </div>
  )
}

function JourneyEditor({ value, onChange }: { value: any[]; onChange: (v: any[]) => void }) {
  const items = Array.isArray(value) ? value : []
  const upd = (idx: number, field: string, val: any) => {
    const newItems = [...items]; newItems[idx] = { ...newItems[idx], [field]: val }; onChange(newItems)
  }
  const [showConfirm, setShowConfirm] = useState(false); const [toRemove, setToRemove] = useState<number | null>(null)
  const askRemove = (idx: number) => { setToRemove(idx); setShowConfirm(true) }
  const confirmRemove = () => { if (toRemove !== null) onChange(items.filter((_, i) => i !== toRemove)); setShowConfirm(false); setToRemove(null) }
  const add = () => onChange([...items, { year: '', title: { en: '', ru: '', uz: '' }, description: { en: '', ru: '', uz: '' } }])

  return (
    <div className="space-y-6">
      {items.map((item, idx) => (
        <div key={idx} className="relative p-6 rounded-2xl bg-white/[0.03] border border-white/10 group">
          <button onClick={() => askRemove(idx)} className="absolute top-4 right-4 text-rose-500 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold uppercase">Remove</button>
          <div className="w-32 mb-4"><p className="text-[10px] font-bold text-gray-500 mb-2 uppercase tracking-widest">Year</p><input className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-[#fdc700]" value={item.year || ''} onChange={e => upd(idx, 'year', e.target.value)} /></div>
          <LangFields label="Event Title" value={item.title} onChange={v => upd(idx, 'title', v)} />
          <LangFields label="Event Description" value={item.description} rows={3} onChange={v => upd(idx, 'description', v)} />
        </div>
      ))}
      <button onClick={add} className="w-full py-4 rounded-2xl border-2 border-dashed border-white/10 text-gray-500 hover:border-[#fdc700] hover:text-[#fdc700] transition-all font-bold text-xs uppercase tracking-widest">+ Add Journey Milestone</button>
      {showConfirm && <ConfirmDeleteModal itemName={toRemove !== null ? items[toRemove]?.year : ''} message="Remove this milestone?" loading={false} onClose={() => setShowConfirm(false)} onConfirm={confirmRemove} />}
    </div>
  )
}

function ValuesEditor({ value, onChange }: { value: any[]; onChange: (v: any[]) => void }) {
  const items = Array.isArray(value) ? value : []
  const upd = (idx: number, field: string, val: any) => { const newItems = [...items]; newItems[idx] = { ...newItems[idx], [field]: val }; onChange(newItems) }
  const [showConfirm, setShowConfirm] = useState(false); const [toRemove, setToRemove] = useState<number | null>(null)
  const askRemove = (idx: number) => { setToRemove(idx); setShowConfirm(true) }
  const confirmRemove = () => { if (toRemove !== null) onChange(items.filter((_, i) => i !== toRemove)); setShowConfirm(false); setToRemove(null) }
  const add = () => onChange([...items, { icon: '', title: { en: '', ru: '', uz: '' }, description: { en: '', ru: '', uz: '' } }])

  return (
    <div className="space-y-6">
      {items.map((item, idx) => (
        <div key={idx} className="relative p-6 rounded-2xl bg-white/[0.03] border border-white/10 group">
          <button onClick={() => askRemove(idx)} className="absolute top-4 right-4 text-rose-500 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold uppercase">Remove</button>
          <div className="w-48 mb-4"><p className="text-[10px] font-bold text-gray-500 mb-2 uppercase tracking-widest">Icon Name (Lucide)</p><input className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-[#fdc700]" value={item.icon || ''} onChange={e => upd(idx, 'icon', e.target.value)} /></div>
          <LangFields label="Value Title" value={item.title} onChange={v => upd(idx, 'title', v)} />
          <LangFields label="Value Description" value={item.description} rows={3} onChange={v => upd(idx, 'description', v)} />
        </div>
      ))}
      <button onClick={add} className="w-full py-4 rounded-2xl border-2 border-dashed border-white/10 text-gray-500 hover:border-[#fdc700] hover:text-[#fdc700] transition-all font-bold text-xs uppercase tracking-widest">+ Add Core Value</button>
      {showConfirm && <ConfirmDeleteModal itemName={toRemove !== null ? items[toRemove]?.title?.en : ''} message="Remove this value?" loading={false} onClose={() => setShowConfirm(false)} onConfirm={confirmRemove} />}
    </div>
  )
}

function renderFields(settingKey: string, value: any, setValue: (v: any) => void) {
  if (!value) return null
  const upd = (field: string, v: any) => setValue({ ...value, [field]: v })
  const isLong = (f: string) => f.includes('description') || f === 'text' || f.includes('subtitle')

  const langFieldMap: Record<string, string[]> = {
    home_hero:          ['badge', 'title1', 'title2', 'description', 'btn_start', 'btn_services'],
    home_services_meta: ['badge', 'title', 'description', 'learn_more'],
    home_about_section: ['badge', 'title', 'description', 'discover_story'],
    home_cta:           ['badge', 'title', 'description', 'contact_btn'],
    about_hero:         ['badge', 'title', 'description'],
    about_mission:      ['title', 'text'],
    about_vision:       ['title', 'text'],
  }

  if (langFieldMap[settingKey]) {
    return (
      <div className="grid gap-2">
        {/* Unified Image Upload Section */}
        {(['image', 'image_1', 'image_2'] as const).map(imgKey => {
           if (value[imgKey] !== undefined) {
             return <ImageUploadField key={imgKey} label={`${imgKey.replace('_', ' ')} Content`} value={value[imgKey]} onChange={v => upd(imgKey, v)} />
           }
           return null
        })}

        {langFieldMap[settingKey].map(f => <LangFields key={f} label={f} value={value[f]} rows={isLong(f) ? 4 : 1} onChange={v => upd(f, v)} />)}
        
        {settingKey === 'home_about_section' && (
          <div className="mt-8 border-t border-white/10 pt-8">
             <p className="text-sm font-bold text-white mb-6 uppercase tracking-widest">About Features List</p>
             <FeaturesEditor value={value.features} onChange={v => upd('features', v)} />
          </div>
        )}
      </div>
    )
  }

  if (settingKey === 'home_stats' || settingKey === 'about_stats') {
    return <ListEditor value={value} onChange={setValue} addLabel="+ Add New Statistic" itemLabel="Stat Value" />
  }

  if (settingKey === 'about_footer') {
    return <ListEditor value={value} onChange={setValue} addLabel="+ Add Contact Info / Social Link" itemLabel="Value (Text/Link)" />
  }

  if (settingKey === 'about_journey') {
    return (
      <>
        <LangFields label="Section Title" value={value.title} onChange={v => upd('title', v)} />
        <LangFields label="Section Description" value={value.description} rows={2} onChange={v => upd('description', v)} />
        <div className="mt-8 border-t border-white/10 pt-8"><p className="text-sm font-bold text-white mb-6">Milestones Timeline</p><JourneyEditor value={value.items} onChange={v => upd('items', v)} /></div>
      </>
    )
  }

  if (settingKey === 'about_values') {
    return (
      <>
        <LangFields label="Section Title" value={value.title} onChange={v => upd('title', v)} />
        <LangFields label="Section Description" value={value.description} rows={2} onChange={v => upd('description', v)} />
        <div className="mt-8 border-t border-white/10 pt-8"><p className="text-sm font-bold text-white mb-6">Core Values List</p><ValuesEditor value={value.items} onChange={v => upd('items', v)} /></div>
      </>
    )
  }

  if (settingKey === 'about_certifications') {
    return (
      <>
        <ImageUploadField label="Certification Header Background" value={value.image || ''} onChange={v => upd('image', v)} />
        <div className="p-4 rounded-xl bg-white/[0.04] border border-[#FDC700]/10 mb-6">
           <p className="text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest">Project Counter (Value)</p>
           <input className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-[#fdc700]" value={value.project_label_count || ''} onChange={e => upd('project_label_count', e.target.value)} />
        </div>
        <LangFields label="badge" value={value.badge} onChange={v => upd('badge', v)} />
        <LangFields label="title" value={value.title} onChange={v => upd('title', v)} />
        <LangFields label="description" value={value.description} rows={3} onChange={v => upd('description', v)} />
        <LangFields label="projects_label" value={value.projects_label} onChange={v => upd('projects_label', v)} />
         <div className="mt-8 border-t border-white/10 pt-8">
            <p className="text-xs font-bold text-[#fdc700] mb-4 uppercase tracking-widest">Certification List (One per line)</p>
            <textarea className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#fdc700] min-h-[120px]" value={Array.isArray(value.items) ? value.items.join('\n') : ''} onChange={e => upd('items', e.target.value.split('\n').filter(Boolean))} />
         </div>
      </>
    )
  }

  return <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/5 text-rose-400 text-sm italic">Config unrecognized. Try refreshing.</div>
}

export default function SiteContentAdmin() {
  const [activeTab, setActiveTab] = useState(TABS[0].key)
  const [settings, setSettings] = useState<Record<string, any>>({})
  const [loading, setLoading] = useState(true); const [error, setError] = useState(''); const [saving, setSaving] = useState(false); const [saved, setSaved] = useState(false)

  useEffect(() => {
    setLoading(true)
    api.get<Record<string, any>>('/settings').then(data => { setSettings(data); setError('') }).catch(err => { setSettings({}); setError(getErrorMessage(err)) }).finally(() => setLoading(false))
  }, [])

  const current = settings[activeTab]; const setValue = (v: any) => setSettings(prev => ({ ...prev, [activeTab]: v }))

  const save = async () => {
    setSaving(true); setSaved(false)
    try { await api.put(`/settings/${activeTab}`, current); setSaved(true); setTimeout(() => setSaved(false), 2000) } catch { alert('Save failed') } finally { setSaving(false) }
  }

  if (loading) return <div className="text-gray-400 p-8 text-center animate-pulse">Loading Configuration...</div>

  return (
    <div className="flex gap-8 h-full max-h-[calc(100vh-140px)]">
      <div className="w-56 shrink-0 flex flex-col gap-1.5 overflow-y-auto pb-4 scrollbar-hide">
        <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-4 px-4">Navigation</p>
        {TABS.map(t => (
          <button key={t.key} onClick={() => setActiveTab(t.key)} className="text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300" style={activeTab === t.key ? { background: 'linear-gradient(90deg, #FDC700, #F0B100)', color: '#000', boxShadow: '0 4px 15px rgba(253,199,0,0.2)' } : { color: '#99A1AF' }}>{t.label}</button>
        ))}
      </div>
      <div className="flex-1 flex flex-col bg-white/[0.02] rounded-[2rem] border border-white/5 overflow-hidden backdrop-blur-xl">
        <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
          <div><h2 className="text-white font-bold text-xl tracking-tight">{TABS.find(t => t.key === activeTab)?.label}</h2><p className="text-xs text-gray-500 mt-1">Configure section text and multi-language content</p></div>
          <button onClick={save} disabled={saving} className="px-8 py-2.5 rounded-xl text-sm font-black text-black transition-all" style={{ background: 'linear-gradient(90deg, #FDC700, #F0B100)', boxShadow: '0 4px 20px rgba(253,199,0,0.25)' }}>{saved ? 'Changes Saved!' : saving ? 'Saving...' : 'Save Configuration'}</button>
        </div>
        <div className="flex-1 overflow-y-auto p-8 scrollbar-thin">
          {!!error && <div className="mb-6 rounded-2xl px-6 py-4 text-sm font-medium bg-rose-500/10 border border-rose-500/20 text-rose-300">{error}</div>}
          {current !== undefined ? <div key={activeTab} className="max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500">{renderFields(activeTab, current, setValue)}</div> : <div className="flex flex-col items-center justify-center h-64 text-center"><div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 text-gray-600 font-bold">!</div><p className="text-gray-500 text-sm">No configuration data found.</p></div>}
        </div>
      </div>
    </div>
  )
}
