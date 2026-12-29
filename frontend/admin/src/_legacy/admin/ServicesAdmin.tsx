import { useEffect, useRef, useState } from 'react'
import { api, uploadMedia } from '../../infrastructure/http/ApiClient'
import { notify } from '../../api/client'
import ConfirmDeleteModal from '../../components/ConfirmDeleteModal'
import { Edit2, Trash2, Plus, X, UploadCloud, Save, ClipboardList, CheckCircle } from 'lucide-react'
import { LangFields } from '../../components/ui/LangFields'
import { AccordionSection } from '../../components/ui/AccordionSection'
import { getImageUrl } from '../../shared/utils/imageUrl'


const EMPTY = {
  title: { en: '', ru: '', uz: '' },
  tagline: { en: '', ru: '', uz: '' },
  description: { en: '', ru: '', uz: '' },
  image: '', 
  features: { en: [''], ru: [''], uz: [''] },
  specs: [{ label: '', value: '' }], 
  is_active: true, order_index: 0,
}

const EMPTY_PROCESS = {
  step: 0,
  title_en: '',
  title_ru: '',
  title_uz: '',
  description_en: '',
  description_ru: '',
  description_uz: '',
}

const LANGS = ['en', 'ru', 'uz'] as const

const isFilled = (value: unknown) => String(value ?? '').trim().length > 0
const isLangFilled = (value: any) => LANGS.every(lang => isFilled(value?.[lang]))

export type ServicesAdminView = 'services' | 'processes'

const TABS: { key: ServicesAdminView; label: string }[] = [
  { key: 'services', label: 'Xizmatlar' },
  { key: 'processes', label: 'Jarayonlar' },
]

interface ServicesAdminProps {
  view?: ServicesAdminView
  showTabs?: boolean
}

export default function ServicesAdmin({ view, showTabs = true }: ServicesAdminProps) {
  const [internalTab, setInternalTab] = useState<ServicesAdminView>('services')
  const activeTab = view ?? internalTab
  const [rows, setRows] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [mode, setMode] = useState<'add' | 'edit'>('add')
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [form, setForm] = useState<any>(EMPTY)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [processRows, setProcessRows] = useState<any[]>([])
  const [processLoading, setProcessLoading] = useState(true)
  const [processError, setProcessError] = useState('')
  const [processMode, setProcessMode] = useState<'add' | 'edit'>('add')
  const [processForm, setProcessForm] = useState<any>(EMPTY_PROCESS)
  const [processSaving, setProcessSaving] = useState(false)
  const [showProcessDeleteModal, setShowProcessDeleteModal] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const [expandedSection, setExpandedSection] = useState<string | null>(null)
  
  const isServiceFormValid =
    isLangFilled(form.title) &&
    isLangFilled(form.tagline) &&
    isLangFilled(form.description) &&
    isFilled(form.image)
    
  const isProcessFormValid =
    isFilled(processForm.step) &&
    isFilled(processForm.title_en) &&
    isFilled(processForm.title_ru) &&
    isFilled(processForm.title_uz) &&
    isFilled(processForm.description_en) &&
    isFilled(processForm.description_ru) &&
    isFilled(processForm.description_uz)

  const load = () => {
    setLoading(true)
    api.get<any[]>('/services')
      .then(data => {
        setRows(Array.isArray(data) ? data : [])
        setError('')
      })
      .catch(err => {
        setRows([])
        setError(err.message || 'Failed to load services.')
      })
      .finally(() => setLoading(false))
  }

  const loadProcesses = () => {
    setProcessLoading(true)
    api.get<any[]>('/processes')
      .then(data => {
        const items = Array.isArray(data) ? data : []
        setProcessRows([...items].sort((a, b) => Number(a.step ?? 0) - Number(b.step ?? 0)))
        setProcessError('')
      })
      .catch(err => {
        setProcessRows([])
        setProcessError(err.message || 'Failed to load processes.')
      })
      .finally(() => setProcessLoading(false))
  }

  useEffect(() => {
    load()
    loadProcesses()
  }, [])

  const openEdit = (row: any) => {
    if (!row) return;
    const feats = row.features || {};
    setForm({
      ...row,
      title: row.title || { en: row.title_en || '', ru: row.title_ru || '', uz: row.title_uz || '' },
      tagline: row.tagline || { en: row.tagline_en || '', ru: row.tagline_ru || '', uz: row.tagline_uz || '' },
      description: row.description || { en: row.description_en || '', ru: row.description_ru || '', uz: row.description_uz || '' },
      features: {
        en: Array.isArray(row.features_en) ? row.features_en : (Array.isArray(feats.en) ? feats.en : ['']),
        ru: Array.isArray(row.features_ru) ? row.features_ru : (Array.isArray(feats.ru) ? feats.ru : ['']),
        uz: Array.isArray(row.features_uz) ? row.features_uz : (Array.isArray(feats.uz) ? feats.uz : ['']),
      },
      specs: Array.isArray(row.specs) ? row.specs : [{ label: '', value: '' }],
    })
    setMode('edit')
    setExpandedSection('service_form')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleFileUpload = async (file: File) => {
    setUploading(true)
    try {
      const url = await uploadMedia(file)
      f('image', url)
      notify.success('Image uploaded successfully')
    } catch (err: any) {
      notify.error(err.message || 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isServiceFormValid) {
      notify.error("Bo'sh maydonni to'ldiring")
      return
    }
    setSaving(true)
    const body = {
      ...form,
      title_en: form.title.en, title_ru: form.title.ru, title_uz: form.title.uz,
      tagline_en: form.tagline.en, tagline_ru: form.tagline.ru, tagline_uz: form.tagline.uz,
      description_en: form.description.en, description_ru: form.description.ru, description_uz: form.description.uz,
      features_en: (form.features.en || []).filter(Boolean),
      features_ru: (form.features.ru || []).filter(Boolean),
      features_uz: (form.features.uz || []).filter(Boolean),
      specs: (form.specs || []).filter((s: any) => s && (s.label || s.value)),
    }
    try {
      if (mode === 'add') await api.post('/services', body)
      else await api.put(`/services/${form.id}`, body)
      setForm(EMPTY); setMode('add'); load(); setExpandedSection(null)
      notify.success(mode === 'add' ? 'Service created' : 'Service updated')
    } catch (err: any) {
      notify.error(err.message || 'Save failed')
    } finally { setSaving(false) }
  }

  const handleDelete = async () => {
    if (!form || !form.id) return
    setSaving(true)
    try {
      await api.delete(`/services/${form.id}`)
      setShowDeleteModal(false); setForm(EMPTY); setMode('add'); load()
      notify.success('Service deleted successfully')
    } catch (err: any) {
      notify.error(err.message || 'Delete failed')
    } finally { setSaving(false) }
  }

  const openProcessEdit = (row: any) => {
    if (!row) return
    setProcessForm({
      ...EMPTY_PROCESS,
      ...row,
      step: Number(row.step ?? 0),
      title_en: row.title_en || row.title?.en || '',
      title_ru: row.title_ru || row.title?.ru || '',
      title_uz: row.title_uz || row.title?.uz || '',
      description_en: row.description_en || row.description?.en || '',
      description_ru: row.description_ru || row.description?.ru || '',
      description_uz: row.description_uz || row.description?.uz || '',
    })
    setProcessMode('edit')
    setExpandedSection('process_form')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const resetProcessForm = () => {
    setProcessForm(EMPTY_PROCESS)
    setProcessMode('add')
    setExpandedSection(null)
  }

  const saveProcess = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isProcessFormValid) {
      notify.error("Bo'sh maydonni to'ldiring")
      return
    }
    setProcessSaving(true)
    const body = {
      step: Number(processForm.step ?? 0),
      title_en: processForm.title_en || '',
      title_ru: processForm.title_ru || '',
      title_uz: processForm.title_uz || '',
      description_en: processForm.description_en || '',
      description_ru: processForm.description_ru || '',
      description_uz: processForm.description_uz || '',
    }

    try {
      if (processMode === 'add') await api.post('/processes', body)
      else await api.put(`/processes/${processForm.id}`, body)
      resetProcessForm()
      loadProcesses()
      notify.success(processMode === 'add' ? 'Process created' : 'Process updated')
    } catch (err: any) {
      notify.error(err.message || 'Process save failed')
    } finally {
      setProcessSaving(false)
    }
  }

  const handleProcessDelete = async () => {
    if (!processForm || !processForm.id) return
    setProcessSaving(true)
    try {
      await api.delete(`/processes/${processForm.id}`)
      setShowProcessDeleteModal(false)
      resetProcessForm()
      loadProcesses()
      notify.success('Process deleted successfully')
    } catch (err: any) {
      notify.error(err.message || 'Process delete failed')
    } finally {
      setProcessSaving(false)
    }
  }

  const f = (key: string, val: any) => setForm((p: any) => ({ ...p, [key]: val }))
  const pf = (key: string, val: any) => setProcessForm((p: any) => ({ ...p, [key]: val }))

  const addFeatureRow = () => {
    setForm((p: any) => ({
      ...p,
      features: {
        en: [...(p.features?.en || []), ''],
        ru: [...(p.features?.ru || []), ''],
        uz: [...(p.features?.uz || []), ''],
      }
    }))
  }

  const removeFeatureRow = (index: number) => {
    setForm((p: any) => ({
      ...p,
      features: {
        en: (p.features?.en || []).filter((_: any, i: number) => i !== index),
        ru: (p.features?.ru || []).filter((_: any, i: number) => i !== index),
        uz: (p.features?.uz || []).filter((_: any, i: number) => i !== index),
      }
    }))
  }

  const updateFeature = (lang: 'en' | 'ru' | 'uz', index: number, val: string) => {
    setForm((p: any) => {
      const fts = { ...p.features }
      const arr = [...(fts[lang] || [])]
      arr[index] = val
      fts[lang] = arr
      return { ...p, features: fts }
    })
  }

  const addSpecRow = () => setForm((p: any) => ({ ...p, specs: [...(p.specs || []), { label: '', value: '' }] }))
  const removeSpecRow = (index: number) => setForm((p: any) => ({ ...p, specs: (p.specs || []).filter((_: any, i: number) => i !== index) }))
  const updateSpec = (index: number, key: 'label'|'value', val: string) => {
    setForm((p: any) => {
      const arr = [...(p.specs || [])]
      arr[index] = { ...arr[index], [key]: val }
      return { ...p, specs: arr }
    })
  }

  return (
    <div className="space-y-8 pb-16">
      {showTabs && (
        <div className="flex bg-[#111827] p-1 rounded-lg border border-[#374151] w-fit">
          {TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setInternalTab(tab.key)}
              className={`px-4 py-1.5 rounded-md text-[13px] font-bold transition-all ${
                activeTab === tab.key
                  ? 'bg-[#fdc700] text-black shadow-md'
                  : 'text-gray-500 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {activeTab === 'services' ? (
        <>
          <section className="overflow-hidden">
            <div className="p-2">
            <AccordionSection 
              id="service_form" 
              title={mode === 'add' ? 'Yangi xizmat qo\'shish' : 'Xizmatni tahrirlash'} 
              expandedSection={expandedSection} 
              setExpandedSection={setExpandedSection}
            >
              <form onSubmit={save} className="p-6 space-y-8">
                <div className="space-y-6">
                  <LangFields label="Service Name" value={form.title} onChange={v => f('title', v)} />
                  <LangFields label="Tagline / Subtitle" value={form.tagline} onChange={v => f('tagline', v)} />
                  <LangFields label="Main Description" value={form.description} rows={3} onChange={v => f('description', v)} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                   <div className="space-y-4">
                      <label className="block text-[#9CA3AF] text-[11px] font-bold uppercase tracking-wider pl-1">Image Asset *</label>
                      <div onClick={() => fileRef.current?.click()} className={`h-24 border-2 border-dashed rounded-xl flex items-center justify-center transition-all ${uploading ? 'opacity-50' : 'border-[#FDC700]/30 hover:border-[#FDC700] bg-[#FDC700]/5 group cursor-pointer'}`}>
                        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => { const fl = e.target.files?.[0]; if (fl) handleFileUpload(fl) }} />
                        <div className="flex items-center gap-3">
                          <p className="text-[#FDC700] text-sm font-bold uppercase tracking-tight">Rasm yuklash</p>
                        </div>
                      </div>
                      <div className="relative">
                        <input value={form.image || ''} onChange={e => f('image', e.target.value)} placeholder="Or paste image URL: https://cloudinary.com/..." className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-2 text-gray-300 text-[12px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700" />
                        {form.image && <div className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded border border-white/10 overflow-hidden shadow-sm"><img src={getImageUrl(form.image)} alt="" className="w-full h-full object-cover" /></div>}
                      </div>
                   </div>

                   <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <label className="block text-[#9CA3AF] text-[11px] font-bold uppercase tracking-wider pl-1">Technical Specs</label>
                        <button type="button" onClick={addSpecRow} className="text-[#FDC700] text-[10px] font-bold flex items-center gap-1.5 hover:underline pl-1 uppercase tracking-wider">Spec qo'shish</button>
                      </div>
                      <div className="space-y-2 pr-2">
                        {(form.specs || []).map((s: any, i: number) => (
                          <div key={i} className="flex gap-2 group/row items-center">
                            <input value={s.label || ''} onChange={e => updateSpec(i, 'label', e.target.value)} placeholder="e.g. Materials" className="flex-1 bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-2 text-gray-300 text-[12px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700" />
                            <input value={s.value || ''} onChange={e => updateSpec(i, 'value', e.target.value)} placeholder="e.g. Steel" className="flex-1 bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-2 text-gray-300 text-[12px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700" />
                            <button 
                              type="button" 
                              onClick={() => removeSpecRow(i)} 
                              className="w-10 h-[40px] flex items-center justify-center text-rose-500/40 hover:text-rose-500 bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/20 rounded-xl transition-all shrink-0" 
                              title="O'chirish"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                   </div>
                </div>

                <div className="space-y-6 pt-8 border-t border-white/5">
                  <div className="flex justify-between items-center">
                    <label className="block text-[#9CA3AF] text-[11px] font-bold uppercase tracking-wider pl-1">Key Service Features</label>
                    <button type="button" onClick={addFeatureRow} className="px-3 py-1 bg-[#FDC700] text-black rounded text-[10px] font-bold hover:opacity-90 transition-all uppercase tracking-wider">
                      Qator qo'shish
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {(form.features?.en || []).map((_: any, index: number) => (
                      <div key={index} className="flex flex-col md:flex-row gap-4 pb-4 border-b border-white/5 last:border-0 group/row items-end">
                        <div className="flex-1 w-full space-y-1.5">
                          <div className="flex items-center gap-1.5 pl-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                            <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">English</span>
                          </div>
                          <input value={form.features.en?.[index] || ''} onChange={e => updateFeature('en', index, e.target.value)} placeholder="English..." className="w-full h-10 bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 text-gray-300 text-[12px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700" />
                        </div>
                        <div className="flex-1 w-full space-y-1.5">
                          <div className="flex items-center gap-1.5 pl-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                            <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Russian</span>
                          </div>
                          <input value={form.features.ru?.[index] || ''} onChange={e => updateFeature('ru', index, e.target.value)} placeholder="Russian..." className="w-full h-10 bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 text-gray-300 text-[12px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700" />
                        </div>
                        <div className="flex-1 w-full space-y-1.5">
                          <div className="flex items-center gap-1.5 pl-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                            <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Uzbek</span>
                          </div>
                          <input value={form.features.uz?.[index] || ''} onChange={e => updateFeature('uz', index, e.target.value)} placeholder="Uzbek..." className="w-full h-10 bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 text-gray-300 text-[12px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700" />
                        </div>
                        <button 
                          type="button" 
                          onClick={() => removeFeatureRow(index)} 
                          className="w-10 h-10 flex items-center justify-center text-rose-500/40 hover:text-rose-500 bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/20 rounded-xl transition-all shrink-0" 
                          title="O'chirish"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-8 border-t border-white/5">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className={`w-5 h-5 rounded flex items-center justify-center border-2 transition-all ${form.is_active ? 'bg-[#FDC700] border-[#FDC700]' : 'border-white/10 bg-[#0a0d14]'}`}>
                      {form.is_active && <CheckCircle className="w-4 h-4 text-black" />}
                    </div>
                    <input type="checkbox" className="hidden" checked={form.is_active || false} onChange={e => f('is_active', e.target.checked)} />
                    <span className="text-gray-400 group-hover:text-white transition-colors text-[13px] font-medium">Public Visibility</span>
                  </label>
                  <div className="flex gap-3">
                    {mode === 'edit' && (
                      <button type="button" onClick={() => { setForm(EMPTY); setMode('add'); setExpandedSection(null) }} className="px-6 py-2.5 rounded-md bg-white/5 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-all">
                        Bekor qilish
                      </button>
                    )}
                    <button type="submit" disabled={saving || uploading} className="px-10 py-2.5 rounded-md bg-gradient-to-r from-[#FDC700] to-[#F0B100] text-black font-bold text-xs uppercase tracking-wider shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all">
                      {saving ? 'Processing...' : (mode === 'add' ? 'Publish Service' : 'Confirm Updates')}
                    </button>
                  </div>
                </div>
              </form>
            </AccordionSection>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-8 px-2">
              <h2 className="text-white text-2xl font-semibold">Existing Services</h2>
              <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-gray-400 uppercase tracking-widest font-semibold">
                {rows.length} Services
              </div>
            </div>

            {loading ? (
              <div className="py-24 text-center space-y-4">
                <div className="w-10 h-10 border-4 border-[#FDC700] border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-gray-500">Syncing services...</p>
              </div>
            ) : error ? (
              <div className="p-8 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-center">
                {error}
              </div>
            ) : rows.length === 0 ? (
              <div className="text-center py-20 bg-[#121621] rounded-2xl border border-dashed border-white/5">
                <ClipboardList className="w-10 h-10 text-[#FDC700]/70 mx-auto mb-4" />
                <p className="text-gray-500">Service catalog is currently empty.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5">
                {rows.map((row) => {
                  const f_uz = Array.isArray(row.features_uz) ? row.features_uz : (row.features?.uz || [])
                  const s_list = Array.isArray(row.specs) ? row.specs : []
                  return (
                    <div key={row.id} className="group bg-[#121621] p-6 rounded-2xl border border-white/5 hover:border-[#FDC700]/30 transition-all flex flex-col md:flex-row gap-6 relative">
                      <div className="w-full md:w-48 h-32 md:h-48 rounded-xl overflow-hidden bg-white/5 border border-white/10 shrink-0">
                        <img src={getImageUrl(row.image)} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>

                      <div className="flex-1 min-w-0 pr-12">
                        <div className="flex flex-col mb-3">
                           <h3 className="text-white text-xl font-normal group-hover:text-[#FDC700] transition-colors">{row.title_en || row.title?.en || 'Untitled Service'}</h3>
                           {row.tagline_en && <p className="text-[#fdc700] text-sm font-normal">{row.tagline_en}</p>}
                        </div>
                        
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">{row.description_en || row.description?.en || 'No description available'}</p>

                        <div className="space-y-5">
                          {/* Features */}
                          {f_uz.length > 0 && (
                            <div>
                              <div className="flex items-center gap-2 text-[#4ade80] mb-2.5">
                                <CheckCircle size={16} />
                                <span className="text-[13px] font-medium uppercase tracking-wide">Xususiyatlar:</span>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-2 pl-1">
                                {f_uz.map((feat: string, i: number) => (
                                  <div key={i} className="flex items-center gap-2 text-gray-300 text-[12px]">
                                     <span className="text-[#4ade80] text-lg leading-none">•</span>
                                     <span className="line-clamp-1">{feat}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Technical Specs */}
                          {s_list.length > 0 && (
                            <div className="pt-2">
                              <div className="flex items-center gap-2 text-[#3b82f6] mb-2.5">
                                <ClipboardList size={16} />
                                <span className="text-[13px] font-medium uppercase tracking-wide">Texnik xususiyatlar:</span>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-2 pl-1">
                                {s_list.map((s: any, i: number) => (
                                  <div key={i} className="flex items-center gap-2 text-gray-300 text-[12px]">
                                     <span className="text-[#3b82f6] text-lg leading-none">•</span>
                                     <span className="line-clamp-1"><span className="text-gray-500">{s?.label}:</span> {s?.value}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="absolute top-6 right-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openEdit(row)} className="w-10 h-10 rounded-xl bg-[#1e293b] text-[#3b82f6] flex items-center justify-center hover:bg-[#3b82f6] hover:text-white transition-all shadow-lg border border-[#3b82f6]/20" title="Tahrirlash">
                          <Edit2 size={16} />
                        </button>
                        <button onClick={() => { setForm(row); setShowDeleteModal(true) }} className="w-10 h-10 rounded-xl bg-[#2d1b1e] text-[#ef4444] flex items-center justify-center hover:bg-[#ef4444] hover:text-white transition-all shadow-lg border border-[#ef4444]/20" title="O'chirish">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </section>

          {showDeleteModal && (
            <ConfirmDeleteModal
              itemName={form.title_en || form.title?.en || 'this service'}
              message="This will permanently remove the service from all catalog listings."
              loading={saving}
              onClose={() => setShowDeleteModal(false)}
              onConfirm={handleDelete}
            />
          )}
        </>
      ) : (
        <>
          <section className="overflow-hidden">
            <div className="p-2">
            <AccordionSection 
              id="process_form" 
              title={processMode === 'add' ? 'Yangi jarayon qo\'shish' : 'Jarayonni tahrirlash'} 
              expandedSection={expandedSection} 
              setExpandedSection={setExpandedSection}
            >
              <form onSubmit={saveProcess} className="p-6 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-6 items-start">
                  <div>
                    <label className="block text-[#9CA3AF] text-[11px] font-bold uppercase tracking-wider pl-1 mb-1.5">Step *</label>
                    <div className="flex items-center gap-1.5 pl-1 mb-1.5 invisible">
                      <span className="w-2 h-2 rounded-full bg-blue-400" />
                      <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Step</span>
                    </div>
                    <input
                      required
                      type="number"
                      min={0}
                      value={processForm.step ?? 0}
                      onChange={e => pf('step', e.target.value)}
                      className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-2 text-gray-300 text-[12px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700"
                    />
                  </div>

                  <LangFields
                    label="Process Title"
                    value={{
                      en: processForm.title_en,
                      ru: processForm.title_ru,
                      uz: processForm.title_uz,
                    }}
                    onChange={v => setProcessForm((p: any) => ({
                      ...p,
                      title_en: v.en,
                      title_ru: v.ru,
                      title_uz: v.uz,
                    }))}
                  />
                </div>

                <LangFields
                  label="Process Description"
                  rows={3}
                  value={{
                    en: processForm.description_en,
                    ru: processForm.description_ru,
                    uz: processForm.description_uz,
                  }}
                  onChange={v => setProcessForm((p: any) => ({
                    ...p,
                    description_en: v.en,
                    description_ru: v.ru,
                    description_uz: v.uz,
                  }))}
                />

                <div className="flex items-center justify-end gap-3 pt-6 border-t border-white/5">
                  <button
                    type="button"
                    onClick={resetProcessForm}
                    className="px-8 py-2.5 rounded-md font-bold text-xs text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-all uppercase tracking-wider"
                  >
                    Reset
                  </button>
                  <button
                    type="submit"
                    disabled={processSaving}
                    className="px-10 py-2.5 rounded-md bg-gradient-to-r from-[#FDC700] to-[#F0B100] text-black font-bold text-xs uppercase tracking-wider shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all"
                  >
                    {processSaving ? 'Processing...' : (processMode === 'add' ? 'Publish Process' : 'Confirm Updates')}
                  </button>
                </div>
              </form>
            </AccordionSection>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-8 px-2">
              <h2 className="text-white text-2xl font-semibold">Process Steps</h2>
              <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-gray-400 uppercase tracking-widest font-semibold">
                {processRows.length} Processes
              </div>
            </div>

            {processLoading ? (
              <div className="py-24 text-center space-y-4">
                <div className="w-10 h-10 border-4 border-[#FDC700] border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-gray-500">Syncing processes...</p>
              </div>
            ) : processError ? (
              <div className="p-8 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-center">
                {processError}
              </div>
            ) : processRows.length === 0 ? (
              <div className="text-center py-20 bg-[#121621] rounded-2xl border border-dashed border-white/5">
                <ClipboardList className="w-10 h-10 text-[#FDC700]/70 mx-auto mb-4" />
                <p className="text-gray-500">Process list is currently empty.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5">
                {processRows.map((row) => (
                  <div key={row.id ?? row.step} className="group bg-[#121621] p-6 rounded-2xl border border-white/5 hover:border-[#FDC700]/30 transition-all flex flex-col md:flex-row gap-6 relative overflow-hidden">
                    <div className="absolute top-6 right-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                      <button onClick={() => openProcessEdit(row)} className="w-8 h-8 rounded-lg bg-black/50 backdrop-blur-md text-white flex items-center justify-center hover:bg-[#fdc700] hover:text-black transition-all shadow-xl" title="Tahrirlash">
                        <Edit2 size={14} />
                      </button>
                      <button onClick={() => { setProcessForm({ ...EMPTY_PROCESS, ...row }); setShowProcessDeleteModal(true) }} className="w-8 h-8 rounded-lg bg-black/50 backdrop-blur-md text-white flex items-center justify-center hover:bg-rose-500 transition-all shadow-xl" title="O'chirish">
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="w-16 h-16 rounded-2xl shrink-0 bg-[#FDC700]/10 border border-[#FDC700]/20 text-[#FDC700] flex items-center justify-center text-2xl font-black">
                      {row.step ?? 0}
                    </div>

                    <div className="flex-1 min-w-0 pr-12">
                      <h3 className="text-white text-xl font-bold mb-2 group-hover:text-[#FDC700] transition-colors">
                        {row.title_en || row.title?.en || 'Untitled process'}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">
                        {row.description_en || row.description?.en || 'No description available'}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {(['ru', 'uz'] as const).map(lang => {
                          const title = row[`title_${lang}`] || row.title?.[lang]
                          return title ? (
                            <span key={lang} className="px-2 py-0.5 bg-white/5 text-gray-400 text-[9px] rounded border border-white/10 font-bold uppercase">
                              {lang}: {title}
                            </span>
                          ) : null
                        })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {showProcessDeleteModal && (
            <ConfirmDeleteModal
              itemName={processForm.title_en || processForm.title?.en || 'this process'}
              message="This will permanently remove the process step from all listings."
              loading={processSaving}
              onClose={() => setShowProcessDeleteModal(false)}
              onConfirm={handleProcessDelete}
            />
          )}
        </>
      )}
    </div>
  )
}
