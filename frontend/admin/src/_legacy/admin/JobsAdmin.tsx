import { useEffect, useState } from 'react'
import { api } from '../../infrastructure/http/ApiClient'
import { notify } from '../../api/client'
import ConfirmDeleteModal from '../../components/ConfirmDeleteModal'
import { Edit2, Trash2, Save, Briefcase, MapPin, Clock, CheckCircle, ChevronDown, ChevronUp, Plus } from 'lucide-react'
import { LangFields } from '../../components/ui/LangFields'
import { AccordionSection } from '../../components/ui/AccordionSection'


const EMPTY = {
  title_en: '', title_ru: '', title_uz: '',
  department_en: '', department_ru: '', department_uz: '',
  location: 'Tashkent, Uzbekistan', 
  type: 'Full Time',
  experience_level: 'Mid Level',
  description_en: '', description_ru: '', description_uz: '',
  requirements_en: '', 
  requirements_ru: '', 
  requirements_uz: '',
  is_active: true, order_index: 0,
}

const JOB_TYPES = ['Full Time', 'Part Time', 'Remote', 'Contract', 'Internship']
const EXP_LEVELS = ['Entry Level', 'Junior', 'Mid Level', 'Senior', 'Lead']

export default function JobsAdmin() {
  const [rows, setRows] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [mode, setMode] = useState<'add' | 'edit'>('add')
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [form, setForm] = useState<any>(EMPTY)
  const [saving, setSaving] = useState(false)
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null)
  const [expandedSection, setExpandedSection] = useState<string | null>(null)

  const load = () => {
    setLoading(true)
    api.get<any[]>('/jobs/admin')
      .then(data => {
        setRows(Array.isArray(data) ? data : [])
        setError('')
      })
      .catch(err => {
        setRows([])
        setError(err.message || 'Failed to load career listings.')
      })
      .finally(() => setLoading(false))
  }
  useEffect(load, [])

  const openEdit = (row: any) => {
    setForm({
      ...row,
      requirements_en: Array.isArray(row.requirements_en) ? row.requirements_en.join('\n') : (row.requirements_en || ''),
      requirements_ru: Array.isArray(row.requirements_ru) ? row.requirements_ru.join('\n') : (row.requirements_ru || ''),
      requirements_uz: Array.isArray(row.requirements_uz) ? row.requirements_uz.join('\n') : (row.requirements_uz || ''),
    })
    setMode('edit')
    setExpandedSection('job_form')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true)
    const toArr = (s: string) => (s || '').split('\n').map(x => x.trim()).filter(Boolean)
    const body = {
      ...form,
      requirements_en: toArr(form.requirements_en),
      requirements_ru: toArr(form.requirements_ru),
      requirements_uz: toArr(form.requirements_uz),
    }
    try {
      if (mode === 'add') await api.post('/jobs', body)
      else await api.put(`/jobs/${form.id}`, body)
      setForm(EMPTY); setMode('add'); load(); setExpandedSection(null)
      notify.success(mode === 'add' ? 'Job published' : 'Career listing updated')
    } catch (err: any) {
      notify.error(err.message || 'Save failed')
    } finally { setSaving(false) }
  }

  const handleDelete = async () => {
    if (!form || !form.id) return
    setSaving(true)
    try {
      await api.delete(`/jobs/${form.id}`)
      setShowDeleteModal(false); setForm(EMPTY); setMode('add'); load()
      notify.success('Job listing removed')
    } catch (err: any) {
      notify.error(err.message || 'Deletion failed')
    } finally { setSaving(false) }
  }

  const f = (key: string, val: any) => setForm((p: any) => ({ ...p, [key]: val }))

  return (
    <div className="space-y-12 pb-20">
      <AccordionSection 
        id="job_form" 
        title={mode === 'add' ? 'Yangi vakansiya qo\'shish' : 'Vakansiyani tahrirlash'} 
        expandedSection={expandedSection} 
        setExpandedSection={setExpandedSection}
      >
        <form onSubmit={save} className="p-6 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <LangFields label="Lavozim nomi" value={{ en: form.title_en, ru: form.title_ru, uz: form.title_uz }} onChange={v => {
                f('title_en', v.en); f('title_ru', v.ru); f('title_uz', v.uz);
              }} />
              <LangFields label="Bo'lim" value={{ en: form.department_en, ru: form.department_ru, uz: form.department_uz }} onChange={v => {
                f('department_en', v.en); f('department_ru', v.ru); f('department_uz', v.uz);
              }} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="block text-[#9CA3AF] text-[11px] font-bold uppercase tracking-wider pl-1">Joylashuv</label>
                <div className="relative group">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-600 group-focus-within:text-[#FDC700]" />
                  <input value={form.location} onChange={e => f('location', e.target.value)} placeholder="Tashkent, Uzbekistan" className="w-full bg-[#111827] border border-[#374151] rounded-md pl-9 pr-3 py-2 text-white text-[12px] focus:outline-none focus:border-[#fdc700]/50 transition-all font-medium placeholder:text-[#4B5563]" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-[#9CA3AF] text-[11px] font-bold uppercase tracking-wider pl-1">Job Type</label>
                <select value={form.type} onChange={e => f('type', e.target.value)} className="w-full bg-[#111827] border border-[#374151] rounded-md px-3 py-2 text-white text-[12px] focus:outline-none focus:border-[#fdc700]/50 transition-all font-medium appearance-none cursor-pointer">
                  {JOB_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-[#9CA3AF] text-[11px] font-bold uppercase tracking-wider pl-1">Experience Level</label>
                <select value={form.experience_level} onChange={e => f('experience_level', e.target.value)} className="w-full bg-[#111827] border border-[#374151] rounded-md px-3 py-2 text-white text-[12px] focus:outline-none focus:border-[#fdc700]/50 transition-all font-medium appearance-none cursor-pointer">
                  {EXP_LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
            </div>

            <LangFields label="Ta'rif" rows={3} value={{ en: form.description_en, ru: form.description_ru, uz: form.description_uz }} onChange={v => {
              f('description_en', v.en); f('description_ru', v.ru); f('description_uz', v.uz);
            }} />

            <LangFields label="Talablar (Har birini yangi qatordan)" rows={5} value={{ en: form.requirements_en, ru: form.requirements_ru, uz: form.requirements_uz }} onChange={v => {
              f('requirements_en', v.en); f('requirements_ru', v.ru); f('requirements_uz', v.uz);
            }} />

            <div className="flex items-center justify-between pt-8 border-t border-white/5">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className={`w-5 h-5 rounded flex items-center justify-center border-2 transition-all ${form.is_active ? 'bg-[#FDC700] border-[#FDC700]' : 'border-white/10 bg-[#0a0d14]'}`}>
                  {form.is_active && <CheckCircle className="w-4 h-4 text-black" />}
                </div>
                <input type="checkbox" className="hidden" checked={form.is_active || false} onChange={e => f('is_active', e.target.checked)} />
                <span className="text-gray-400 group-hover:text-white transition-colors text-[13px] font-medium">Public Visibility</span>
              </label>
              <div className="flex gap-4">
                {mode === 'edit' && (
                  <button type="button" onClick={() => { setForm(EMPTY); setMode('add'); setExpandedSection(null) }} className="px-10 py-2.5 rounded-md bg-white/5 text-white/70 border border-white/10 hover:bg-white/10 transition-all font-bold text-xs uppercase tracking-wider">
                    Bekor qilish
                  </button>
                )}
                <button type="submit" disabled={saving} className="px-10 py-2.5 rounded-md bg-gradient-to-r from-[#FDC700] to-[#F0B100] text-black font-bold text-xs uppercase tracking-wider shadow-xl active:scale-95 disabled:opacity-50 flex items-center gap-2 transition-all">
                  {saving ? 'Processing...' : <><Save className="w-4 h-4" /> {mode === 'add' ? 'Publish Job' : 'Confirm Updates'}</>}
                </button>
              </div>
            </div>
        </form>
      </AccordionSection>

      <section>
        <div className="flex items-center justify-between mb-8 px-2">
          <h2 className="text-white text-2xl font-semibold">Existing Careers</h2>
          <div className="px-5 py-2 rounded-full bg-white/5 border border-white/10 text-[11px] text-gray-400 uppercase tracking-widest font-black">
            {rows.length} Active Listings
          </div>
        </div>

        {loading ? (
          <div className="py-24 text-center space-y-4">
             <div className="w-10 h-10 border-4 border-[#FDC700] border-t-transparent rounded-full animate-spin mx-auto" />
             <p className="text-gray-500 font-medium">Loading directory...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {rows.map((job) => (
              <div key={job.id} className="flex flex-col">
                <div 
                  onClick={() => setExpandedJobId(expandedJobId === job.id ? null : job.id)}
                  className={`group bg-white/5 backdrop-blur-sm border rounded-xl transition-all duration-300 cursor-pointer relative ${expandedJobId === job.id ? 'border-yellow-400/50 shadow-lg shadow-yellow-400/5' : 'border-white/10 hover:border-yellow-400/50'}`}
                >
                  <div className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-white text-xl font-medium mb-3 group-hover:text-yellow-400 transition-colors">
                          {job.title_en || job.title?.en || 'Untitled Position'}
                        </h3>
                        <div className="flex flex-wrap gap-5 text-gray-400 text-xs font-medium">
                          <div className="flex items-center gap-2">
                            <Briefcase size={14} className="text-yellow-400/70" />
                            <span>{job.department_en || job.department?.en || 'General'}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin size={14} className="text-yellow-400/70" />
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock size={14} className="text-yellow-400/70" />
                            <span>{job.type}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button 
                             onClick={(e) => { e.stopPropagation(); openEdit(job); }} 
                             className="w-9 h-9 rounded-xl bg-white/5 text-blue-400 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all border border-white/10 hover:border-blue-500/50" 
                             title="Tahrirlash"
                           >
                              <Edit2 size={14} />
                           </button>
                           <button 
                             onClick={(e) => { e.stopPropagation(); setForm(job); setShowDeleteModal(true); }} 
                             className="w-9 h-9 rounded-xl bg-white/5 text-rose-500 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all border border-white/10 hover:border-rose-500/50" 
                             title="O'chirish"
                           >
                              <Trash2 size={14} />
                           </button>
                        </div>
                        <div className="w-px h-8 bg-white/10 mx-1" />
                        {expandedJobId === job.id ? (
                          <ChevronUp className="w-5 h-5 text-yellow-400 animate-in fade-in duration-300" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400 transition-colors group-hover:text-white" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expandable Details (Matching Main Frontend EXACTLY) */}
                {expandedJobId === job.id && (
                  <div className="border-x border-b border-white/10 p-8 bg-black/40 rounded-b-xl mx-2 -mt-1 space-y-8 animate-in slide-in-from-top-4 duration-300">
                     { (job.description_en || job.description?.en) && (
                       <div className="space-y-3">
                          <p className="text-gray-300 text-[14px] leading-relaxed font-normal">
                            {job.description_en || job.description?.en}
                          </p>
                       </div>
                     )}
                     
                     <div className="space-y-4">
                        <h4 className="text-white text-[13px] font-medium uppercase tracking-widest text-yellow-400/80">Requirements:</h4>
                        <ul className="space-y-3">
                           {(Array.isArray(job.requirements_en) ? job.requirements_en : (job.requirements_en || '').split('\n')).filter(Boolean).map((req: string, i: number) => (
                             <li key={i} className="flex items-start gap-3 text-gray-400 text-[13px] font-normal">
                                <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mt-2 shrink-0 shadow-[0_0_8px_rgba(250,204,21,0.5)]" />
                                <span>{req}</span>
                             </li>
                           ))}
                        </ul>
                     </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {showDeleteModal && (
        <ConfirmDeleteModal
          itemName={form.title_en || 'this job'}
          message="Confirm deletion of this listing."
          loading={saving}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  )
}
