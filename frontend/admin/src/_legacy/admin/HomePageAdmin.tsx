import { useEffect, useRef, useState } from 'react'
import { Save, Check, Plus, Trash2, Layout, Info, Link as LinkIcon, Image as ImageIcon, Send, Star, Zap } from 'lucide-react'
import { api, getErrorMessage, notify } from '../../api/client'
import { uploadMedia } from '../../infrastructure/http/ApiClient'
import ConfirmDeleteModal from '../../components/ConfirmDeleteModal'

const TABS = [
  { key: 'general', label: 'Hero & About' },
  { key: 'services', label: 'Services & Offers' },
]

const MEDIA_BASE = typeof window !== 'undefined' ? (process.env.NEXT_PUBLIC_BASE_URL || '') : ''

function ImageUploadField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return; setUploading(true)
    try {
      const url = await uploadMedia(file); const fullUrl = url.startsWith('http') ? url : `${MEDIA_BASE}${url}`
      onChange(fullUrl); notify.success('Image uploaded successfully')
    } catch (err: any) { notify.error(err.message || 'Upload failed') } finally { setUploading(false) }
  }
  return (
    <div className="mb-6 p-5 rounded-2xl bg-white/[0.03] border border-[#FDC700]/10">
      <p className="text-[10px] font-bold text-gray-400 mb-3 uppercase tracking-widest">{label}</p>
      <div className="flex flex-col md:flex-row gap-5 items-start">
        <div className="relative w-full md:w-48 h-32 rounded-xl overflow-hidden bg-black/40 border border-white/5 shadow-inner grow-0">
          {value ? <img src={value} alt="preview" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-700 font-black opacity-20 text-[10px]">NO IMAGE</div>}
        </div>
        <div className="flex-1 w-full space-y-3">
          <input className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-2 text-[#FDC700] text-sm focus:outline-none" value={value || ''} onChange={e => onChange(e.target.value)} placeholder="Paste image URL here..." />
          <div className="flex gap-2">
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
            <button type="button" disabled={uploading} onClick={() => fileRef.current?.click()} className="px-5 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-bold hover:bg-white/10 transition-all flex items-center gap-2">
              {uploading ? <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <ImageIcon className="w-3.5 h-3.5" />}
              {uploading ? 'UPLOADING...' : 'UPLOAD IMAGE'}
            </button>
            {value && <button type="button" onClick={() => onChange('')} className="px-5 py-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-bold hover:bg-rose-500/20">REMOVE</button>}
          </div>
        </div>
      </div>
    </div>
  )
}

function LangFields({ label, value, onChange, rows = 1, compact = false }: { label?: string; value: any; onChange: (v: any) => void; rows?: number; compact?: boolean }) {
  const v = value || {}
  return (
    <div className={compact ? "" : "mb-6"}>
      {label && <p className="text-[10px] font-black text-[#fdc700] mb-3 uppercase tracking-[0.2em] pl-0.5">{label}</p>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {(['en', 'ru', 'uz'] as const).map(lang => (
          <div key={lang} className="space-y-1.5">
            <div className="flex items-center gap-1.5 px-0.5">
              <span className="text-[9px] font-black text-white/30 uppercase tracking-widest">{lang}</span>
              <div className="h-[1px] flex-1 bg-white/5" />
            </div>
            <textarea 
              className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-2.5 text-white text-[13px] font-medium focus:outline-none focus:border-[#fdc700]/40 focus:bg-white/[0.05] transition-all duration-300 resize-none min-h-[44px] placeholder:text-white/10" 
              rows={rows} 
              value={v[lang] ?? ''} 
              onChange={e => onChange({ ...v, [lang]: e.target.value })} 
              placeholder={lang.toUpperCase()}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function HomePageAdmin() {
  const [activeTab, setActiveTab] = useState('general')
  const [settings, setSettings] = useState<Record<string, any>>({})
  const [offers, setOffers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [offerSaving, setOfferSaving] = useState(false)

  // CRUD State for Offers
  const [editingOffer, setEditingOffer] = useState<any | null>(null)
  const [confirm, setConfirm] = useState<{ show: boolean; title: string; itemName: string; onConfirm: () => void } | null>(null)

  const fetchData = async () => {
    setLoading(true)
    try {
      const [sData, oData] = await Promise.all([
        api.get<Record<string, any>>('/settings'),
        api.get<any[]>('/home_offer')
      ])
      setSettings(sData)
      setOffers(oData)
    } catch { notify.error('Failed to load data') } finally { setLoading(false) }
  }

  useEffect(() => { fetchData() }, [])

  const saveSettings = async () => {
    setSaving(true); setSaved(false)
    try {
      let keys: string[] = []
      if (activeTab === 'general') keys = ['home_hero', 'home_about_section', 'home_cta']
      else if (activeTab === 'services') keys = ['home_services_meta']
      
      await Promise.all(keys.map(k => api.put(`/settings/${k}`, settings[k])))
      setSaved(true); setTimeout(() => setSaved(false), 2000)
      notify.success('Settings saved')
    } catch { notify.error('Save failed') } finally { setSaving(false) }
  }

  const handleOfferSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setOfferSaving(true)
    try {
      if (editingOffer.id) {
        await api.put(`/home_offer/${editingOffer.id}`, editingOffer)
        notify.success('Offer updated')
      } else {
        await api.post('/home_offer', editingOffer)
        notify.success('Offer created')
      }
      setEditingOffer(null)
      const oData = await api.get<any[]>('/home_offer')
      setOffers(oData)
    } catch { notify.error('Failed to save offer') } finally { setOfferSaving(false) }
  }

  const deleteOffer = async (id: number) => {
    try {
      await api.delete(`/home_offer/${id}`)
      setOffers(prev => prev.filter(o => o.id !== id))
      notify.success('Offer deleted')
    } catch { notify.error('Delete failed') }
  }

  if (loading) return <div className="text-gray-400 p-8 text-center animate-pulse tracking-widest font-black uppercase text-xs">Loading Home Page Config...</div>

  const upd = (key: string, field: string, val: any) => setSettings(prev => ({ ...prev, [key]: { ...prev[key], [field]: val } }))

  return (
    <div className="flex flex-col h-full bg-white/[0.02] rounded-[2rem] border border-white/5 overflow-hidden backdrop-blur-xl">
      {/* Header */}
      <div className="shrink-0 flex items-center justify-between px-8 py-3 bg-[#0a0a0a]/50 backdrop-blur-xl border-b border-white/[0.03]">
        <div className="flex bg-white/[0.02] p-1 rounded-xl border border-white/[0.03]">
          {TABS.map(t => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`px-5 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                activeTab === t.key 
                ? 'bg-[#fdc700] text-black shadow-[0_0_20px_rgba(253,199,0,0.2)]' 
                : 'text-gray-500 hover:text-white hover:bg-white/5'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button
          onClick={saveSettings}
          disabled={saving}
          className={`group flex items-center gap-2.5 px-6 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all duration-500 ${
            saved 
            ? 'bg-emerald-500 text-white' 
            : 'bg-[#fdc700] text-black hover:shadow-[0_0_30px_rgba(253,199,0,0.3)] hover:scale-[1.02]'
          }`}
        >
          {saving ? <div className="w-3 h-3 border-2 border-black/20 border-t-black rounded-full animate-spin" /> : saved ? <Check className="w-3 h-3" /> : <Save className="w-3 h-3" />}
          {saving ? 'Ochilmoqda...' : saved ? 'Saqlandi!' : 'Saqlash'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-8 scrollbar-thin">
        {activeTab === 'general' && (
          <div className="space-y-12 max-w-5xl">
            {/* HERO SECTION */}
            <section>
              <div className="flex items-center gap-4 mb-8">
                <h3 className="text-white font-black text-[12px] uppercase tracking-[0.4em]">Hero Section</h3>
                <div className="h-[1px] flex-1 bg-gradient-to-r from-[#fdc700]/30 to-transparent" />
              </div>
              <LangFields label="Subtext Badge" value={settings.home_hero?.badge} onChange={v => upd('home_hero', 'badge', v)} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <LangFields label="Title Part 1" value={settings.home_hero?.title1} onChange={v => upd('home_hero', 'title1', v)} />
                <LangFields label="Title Part 2" value={settings.home_hero?.title2} onChange={v => upd('home_hero', 'title2', v)} />
              </div>
              <LangFields label="Description" value={settings.home_hero?.description} rows={2} onChange={v => upd('home_hero', 'description', v)} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <LangFields label="Start Button Text" value={settings.home_hero?.btn_start} onChange={v => upd('home_hero', 'btn_start', v)} />
                <LangFields label="Services Button Text" value={settings.home_hero?.btn_services} onChange={v => upd('home_hero', 'btn_services', v)} />
              </div>
            </section>

            {/* ABOUT SECTION */}
            <section>
              <div className="flex items-center gap-4 mb-8">
                <h3 className="text-white font-black text-[12px] uppercase tracking-[0.4em]">About Section</h3>
                <div className="h-[1px] flex-1 bg-gradient-to-r from-[#fdc700]/30 to-transparent" />
              </div>
              <LangFields label="Badge" value={settings.home_about_section?.badge} onChange={v => upd('home_about_section', 'badge', v)} />
              <LangFields label="Headline" value={settings.home_about_section?.title} rows={2} onChange={v => upd('home_about_section', 'title', v)} />
              <LangFields label="Description" value={settings.home_about_section?.description} rows={3} onChange={v => upd('home_about_section', 'description', v)} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ImageUploadField label="Main Image" value={settings.home_about_section?.image_1 || ''} onChange={v => upd('home_about_section', 'image_1', v)} />
                <ImageUploadField label="Secondary Image" value={settings.home_about_section?.image_2 || ''} onChange={v => upd('home_about_section', 'image_2', v)} />
              </div>
              <LangFields label="Action Button Label" value={settings.home_about_section?.discover_story} onChange={v => upd('home_about_section', 'discover_story', v)} />
              
              <div className="mt-6 p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                <p className="text-[10px] font-black text-[#fdc700] mb-4 uppercase tracking-widest pl-1">Key Features List</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {(['en', 'ru', 'uz'] as const).map(lang => (
                    <div key={lang} className="space-y-2">
                       <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest pl-1">{lang} items (line break)</p>
                       <textarea 
                        className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white text-xs min-h-[150px] focus:border-[#fdc700]/40 outline-none transition-all"
                        value={Array.isArray(settings.home_about_section?.features?.[lang]) ? settings.home_about_section.features[lang].join('\n') : ''}
                        onChange={e => {
                          const list = e.target.value.split('\n').filter(Boolean)
                          const currentFeats = { ...settings.home_about_section.features }
                          currentFeats[lang] = list
                          upd('home_about_section', 'features', currentFeats)
                        }}
                       />
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* CTA SECTION */}
            <section>
              <div className="flex items-center gap-4 mb-8">
                <h3 className="text-white font-black text-[12px] uppercase tracking-[0.4em]">Bottom CTA</h3>
                <div className="h-[1px] flex-1 bg-gradient-to-r from-[#fdc700]/30 to-transparent" />
              </div>
              <LangFields label="Title" value={settings.home_cta?.title} onChange={v => upd('home_cta', 'title', v)} />
              <LangFields label="Description" value={settings.home_cta?.description} rows={2} onChange={v => upd('home_cta', 'description', v)} />
              <LangFields label="Contact Button Label" value={settings.home_cta?.contact_btn} onChange={v => upd('home_cta', 'contact_btn', v)} />
            </section>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="space-y-12 max-w-5xl">
            {/* SERVICES META */}
            <section>
              <div className="flex items-center gap-4 mb-8">
                <h3 className="text-white font-black text-[12px] uppercase tracking-[0.4em]">Services Section Header</h3>
                <div className="h-[1px] flex-1 bg-gradient-to-r from-[#fdc700]/30 to-transparent" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <LangFields label="Badge" value={settings.home_services_meta?.badge} onChange={v => upd('home_services_meta', 'badge', v)} />
                <LangFields label="Learn More Label" value={settings.home_services_meta?.learn_more} onChange={v => upd('home_services_meta', 'learn_more', v)} />
              </div>
              <LangFields label="Main Title" value={settings.home_services_meta?.title} onChange={v => upd('home_services_meta', 'title', v)} />
              <LangFields label="Lead Description" value={settings.home_services_meta?.description} rows={2} onChange={v => upd('home_services_meta', 'description', v)} />
            </section>

            {/* OFFERS LIST CRUD */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4 flex-1">
                  <h3 className="text-white font-black text-[12px] uppercase tracking-[0.4em]">Home Offers</h3>
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-[#fdc700]/30 to-transparent" />
                </div>
                <button 
                  onClick={() => setEditingOffer({ title_en: '', title_ru: '', title_uz: '', description_en: '', description_ru: '', description_uz: '', image: '' })}
                  className="ml-6 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#fdc700] text-black font-black text-[11px] uppercase tracking-widest hover:shadow-[0_0_20px_rgba(253,199,0,0.3)] transition-all"
                >
                  <Plus className="w-4 h-4" /> Add Offer
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {offers.map(offer => (
                  <div key={offer.id} className="bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden group hover:border-[#fdc700]/30 transition-all shadow-xl">
                    <div className="aspect-[16/9] relative bg-black/40">
                      {offer.image ? <img src={offer.image} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center opacity-10"><ImageIcon size={48} /></div>}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                         <button onClick={() => setEditingOffer(offer)} className="p-3 rounded-full bg-white text-black hover:scale-110 transition-all"><Layout size={18} /></button>
                         <button 
                           onClick={() => setConfirm({
                             show: true,
                             title: 'Offer',
                             itemName: offer.title_en || 'Unnamed Offer',
                             onConfirm: () => { deleteOffer(offer.id); setConfirm(null) }
                           })} 
                           className="p-3 rounded-full bg-rose-500 text-white hover:scale-110 transition-all"
                         >
                           <Trash2 size={18} />
                         </button>
                      </div>
                    </div>
                    <div className="p-5">
                      <h4 className="text-white font-bold text-sm mb-2 line-clamp-1">{offer.title_en || 'No title'}</h4>
                      <p className="text-gray-500 text-xs line-clamp-2">{offer.description_en || 'No description'}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>

      {/* Offer Edit Modal */}
      {editingOffer && (
        <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setEditingOffer(null)} />
          <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#050505] border-2 border-[#fdc700]/50 rounded-[2.5rem] shadow-[0_0_100px_rgba(0,0,0,1)] flex flex-col overflow-hidden animate-in zoom-in duration-300">
             <div className="flex items-center justify-between px-10 py-6 border-b border-white/5">
                <h3 className="text-[#fdc700] font-black text-xs uppercase tracking-[0.5em]">{editingOffer.id ? 'Edit Offer' : 'New Offer'}</h3>
                <button onClick={() => setEditingOffer(null)} className="p-2 rounded-full hover:bg-white/5 text-gray-500 transition-all"><X className="w-5 h-5" /></button>
             </div>
             <form onSubmit={handleOfferSubmit} className="flex-1 overflow-y-auto p-10 space-y-8 scrollbar-thin">
                <ImageUploadField label="Service Image" value={editingOffer.image || ''} onChange={v => setEditingOffer({ ...editingOffer, image: v })} />
                
                <div className="space-y-6">
                  <p className="text-[10px] font-black text-[#fdc700] uppercase tracking-widest pl-1">Multilingual Titles</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                     {(['en', 'ru', 'uz'] as const).map(l => (
                       <div key={l} className="space-y-1.5">
                         <span className="text-[9px] font-black text-white/30 uppercase pl-1">{l}</span>
                         <input className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-2.5 text-white text-sm focus:border-[#fdc700]/40 outline-none" value={(editingOffer as any)[`title_${l}`] || ''} onChange={e => setEditingOffer({ ...editingOffer, [`title_${l}`]: e.target.value })} required />
                       </div>
                     ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <p className="text-[10px] font-black text-[#fdc700] uppercase tracking-widest pl-1">Multilingual Descriptions</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                     {(['en', 'ru', 'uz'] as const).map(l => (
                       <div key={l} className="space-y-1.5">
                         <span className="text-[9px] font-black text-white/30 uppercase pl-1">{l}</span>
                         <textarea className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-2.5 text-white text-xs min-h-[100px] focus:border-[#fdc700]/40 outline-none resize-none" value={(editingOffer as any)[`description_${l}`] || ''} onChange={e => setEditingOffer({ ...editingOffer, [`description_${l}`]: e.target.value })} required />
                       </div>
                     ))}
                  </div>
                </div>

                <div className="pt-6 flex justify-end gap-3">
                   <button type="button" onClick={() => setEditingOffer(null)} className="px-8 py-3 rounded-xl bg-white/5 text-white font-black text-[11px] uppercase tracking-widest">Cancel</button>
                   <button type="submit" disabled={offerSaving} className="px-8 py-3 rounded-xl bg-[#fdc700] text-black font-black text-[11px] uppercase tracking-widest shadow-xl flex items-center gap-2">
                     {offerSaving ? <div className="w-3 h-3 border-2 border-black/30 border-t-black rounded-full animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                     {offerSaving ? 'SAVING...' : 'SAVE OFFER'}
                   </button>
                </div>
             </form>
          </div>
        </div>
      )}

      {confirm?.show && (
        <ConfirmDeleteModal 
          title={`O'chirishni tasdiqlang`}
          message={`Haqiqatan ham ushbu ma'lumotni o'chirmoqchimisiz?`}
          itemName={confirm.itemName}
          loading={false}
          onClose={() => setConfirm(null)}
          onConfirm={confirm.onConfirm}
        />
      )}
    </div>
  )
}

function X(props: any) {
  return (
    <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18" /><path d="m6 6 12 12" />
    </svg>
  )
}
