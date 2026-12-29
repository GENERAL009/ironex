import { useEffect, useRef, useState } from 'react'
import { api, uploadMedia } from '../../infrastructure/http/ApiClient'
import { notify } from '../../api/client'
import ConfirmDeleteModal from '../../components/ConfirmDeleteModal'
import { Edit2, Trash2, Plus, X, UploadCloud, Save, Linkedin, Mail, CheckCircle, Award, UserPlus } from 'lucide-react'
import { LangFields } from '../../components/ui/LangFields'



import { getImageUrl } from '../../shared/utils/imageUrl'
import { AccordionSection } from '../../components/ui/AccordionSection'

const EMPTY = {
  name_en: '', name_ru: '', name_uz: '',
  position_en: '', position_ru: '', position_uz: '',
  bio_en: '', bio_ru: '', bio_uz: '',
  image: '', email: '', linkedin: '', 
  achievements: [''], 
  is_active: true, order_index: 0,
}

export default function TeamAdmin() {
  const [rows, setRows] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [mode, setMode] = useState<'add' | 'edit'>('add')
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [form, setForm] = useState<any>(EMPTY)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [expandedSection, setExpandedSection] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const load = () => {
    setLoading(true)
    api.get<any[]>('/team')
      .then(data => {
        setRows(Array.isArray(data) ? data : [])
        setError('')
      })
      .catch(err => {
        setRows([])
        setError(err.message || 'Failed to load team directory.')
      })
      .finally(() => setLoading(false))
  }
  useEffect(load, [])

  const openEdit = (row: any) => {
    setForm({
      ...row,
      name_en: row.name_en || row.name?.en || '',
      name_ru: row.name_ru || row.name?.ru || '',
      name_uz: row.name_uz || row.name?.uz || '',
      position_en: row.position_en || row.position?.en || '',
      position_ru: row.position_ru || row.position?.ru || '',
      position_uz: row.position_uz || row.position?.uz || '',
      bio_en: row.bio_en || row.bio?.en || '',
      bio_ru: row.bio_ru || row.bio?.ru || '',
      bio_uz: row.bio_uz || row.bio?.uz || '',
      achievements: Array.isArray(row.achievements) ? row.achievements : [''],
    })
    setMode('edit')
    setExpandedSection('team_form')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleFileUpload = async (file: File) => {
    setUploading(true)
    try {
      const url = await uploadMedia(file)
      f('image', url)
      notify.success('Member photo updated')
    } catch (err: any) {
      notify.error(err.message || 'Photo upload failed')
    } finally {
      setUploading(false)
    }
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true)
    const body = {
      ...form,
      achievements: (form.achievements || []).filter(Boolean),
    }
    try {
      if (mode === 'add') await api.post('/team', body)
      else await api.put(`/team/${form.id}`, body)
      setForm(EMPTY); setMode('add'); load(); setExpandedSection(null)
      notify.success(mode === 'add' ? 'Member added to team' : 'Team profile updated')
    } catch (err: any) {
      notify.error(err.message || 'Save failed')
    } finally { setSaving(false) }
  }

  const handleDelete = async () => {
    if (!form || !form.id) return
    setSaving(true)
    try {
      await api.delete(`/team/${form.id}`)
      setShowDeleteModal(false); setForm(EMPTY); setMode('add'); load()
      notify.success('Member removed from directory')
    } catch (err: any) {
      notify.error(err.message || 'Delete failed')
    } finally { setSaving(false) }
  }

  const f = (key: string, val: any) => setForm((p: any) => ({ ...p, [key]: val }))

  const addAchievement = () => setForm((p: any) => ({ ...p, achievements: [...(p.achievements || []), ''] }))
  const removeAchievement = (index: number) => setForm((p: any) => ({ ...p, achievements: (p.achievements || []).filter((_: any, i: number) => i !== index) }))
  const updateAchievement = (index: number, val: string) => {
    const list = [...(form.achievements || [])]
    list[index] = val
    f('achievements', list)
  }

  return (
    <div className="space-y-12 pb-20">
      {/* ============ TEAM ENTRY FORM ============ */}
      {/* ============ TEAM ENTRY FORM ============ */}
      <AccordionSection
        id="team_form"
        title={mode === 'add' ? "Yangi jamoa a'zosi qo'shish" : "Jamoa a'zosini tahrirlash"}
        expandedSection={expandedSection}
        setExpandedSection={setExpandedSection}
      >
        <form onSubmit={save} className="space-y-8 py-2">
          {/* Identity Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="block text-[#9CA3AF] text-[11px] font-bold uppercase tracking-wider pl-1">A'zo rasmi *</label>
                <div onClick={() => fileRef.current?.click()} className={`relative h-24 border-2 border-dashed rounded-xl flex items-center justify-center transition-all ${uploading ? 'opacity-50' : 'border-[#FDC700]/30 hover:border-[#FDC700] bg-[#FDC700]/5 group cursor-pointer'}`}>
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => { const fl = e.target.files?.[0]; if (fl) handleFileUpload(fl) }} />
                  {form.image ? (
                    <div className="flex items-center gap-3">
                        <img src={getImageUrl(form.image)} alt="" className="w-12 h-12 rounded-full object-cover border-2 border-[#FDC700]" />
                        <span className="text-[#FDC700] text-xs font-bold uppercase tracking-wider">Rasmni almashtirish</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <UploadCloud className="w-6 h-6 text-[#FDC700]" />
                      <p className="text-[#FDC700] text-sm font-bold uppercase tracking-tight">Rasm yuklash</p>
                    </div>
                  )}
                </div>
                <input value={form.image || ''} onChange={e => f('image', e.target.value)} placeholder="Yoki rasm havolasini qo'ying..." className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-2.5 text-white text-[13px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700" />
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-[#9CA3AF] text-[11px] font-bold uppercase tracking-wider pl-1">Aloqa va Ijtimoiy tarmoqlar</label>
                      <div className="relative group">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-[#FDC700] transition-colors" />
                        <input type="email" value={form.email || ''} onChange={e => f('email', e.target.value)} placeholder="email@ironex.uz" className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-white text-[13px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700" />
                      </div>
                      <div className="relative group">
                        <Linkedin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-[#FDC700] transition-colors" />
                        <input value={form.linkedin || ''} onChange={e => f('linkedin', e.target.value)} placeholder="linkedin.com/in/username" className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-white text-[13px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700" />
                      </div>
                  </div>
                <div className="space-y-3">
                  <label className="block text-[#9CA3AF] text-[11px] font-bold uppercase tracking-wider pl-1 opacity-70">Yutuqlar (Achievements)</label>
                  <div className="space-y-2">
                      {form.achievements.map((a: string, i: number) => (
                        <div key={i} className="flex gap-2 group/row items-center">
                          <input value={a} onChange={e => updateAchievement(i, e.target.value)} placeholder="Masalan: 10 yillik tajriba" className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-2.5 text-white text-[13px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700" />
                          <button 
                            type="button" 
                            onClick={() => removeAchievement(i)} 
                            className="w-10 h-[40px] flex items-center justify-center text-rose-500/40 hover:text-rose-500 bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/20 rounded-xl transition-all shrink-0"
                            title="O'chirish"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                      <button type="button" onClick={addAchievement} className="text-[#FDC700] text-[10px] font-bold flex items-center gap-1.5 hover:underline pl-1 uppercase tracking-wider"><Plus className="w-3 h-3" /> Qator qo'shish</button>
                  </div>
                </div>
              </div>
          </div>

          {/* Name & Position Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <LangFields label="To'liq ismi *" value={{ en: form.name_en, ru: form.name_ru, uz: form.name_uz }} onChange={v => {
              f('name_en', v.en); f('name_ru', v.ru); f('name_uz', v.uz);
            }} />
            <LangFields label="Lavozimi *" value={{ en: form.position_en, ru: form.position_ru, uz: form.position_uz }} onChange={v => {
              f('position_en', v.en); f('position_ru', v.ru); f('position_uz', v.uz);
            }} />
          </div>

          {/* Bio / About */}
          <div className="space-y-4">
            <LangFields label="Biografiya (Qisqacha)" rows={3} value={{ en: form.bio_en, ru: form.bio_ru, uz: form.bio_uz }} onChange={v => {
              f('bio_en', v.en); f('bio_ru', v.ru); f('bio_uz', v.uz);
            }} />
          </div>

          <div className="flex items-center justify-between pt-8 border-t border-white/5">
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-5 h-5 rounded flex items-center justify-center border-2 transition-all ${form.is_active ? 'bg-[#FDC700] border-[#FDC700]' : 'border-white/10 bg-[#0a0d14]'}`}>
                {form.is_active && <CheckCircle className="w-4 h-4 text-black" />}
              </div>
              <input type="checkbox" className="hidden" checked={form.is_active} onChange={e => f('is_active', e.target.checked)} />
              <span className="text-gray-400 group-hover:text-white transition-colors text-[13px] font-medium">Ommaviy ko'rinish</span>
            </label>
            <div className="flex gap-4">
              {mode === 'edit' && (
                <button type="button" onClick={() => { setForm(EMPTY); setMode('add'); setExpandedSection(null); }} className="px-10 py-2.5 rounded-md bg-white/5 text-white font-bold text-xs uppercase tracking-wider border border-white/10 hover:bg-white/10 transition-all">
                  Bekor qilish
                </button>
              )}
              <button type="submit" disabled={saving || uploading} className="px-10 py-2.5 rounded-md bg-gradient-to-r from-[#FDC700] to-[#F0B100] text-black font-bold text-xs uppercase tracking-wider shadow-xl hover:shadow-[#FDC700]/20 active:scale-95 disabled:opacity-50 flex items-center gap-2 transition-all">
                {saving ? 'Processing...' : <><Save className="w-4 h-4" /> {mode === 'add' ? 'Saqlash' : 'Yangilash'}</>}
              </button>
            </div>
          </div>
        </form>
      </AccordionSection>

      {/* ============ TEAM LIST SECTION (MATCHING SCREENSHOT) ============ */}
      <section>
        <div className="flex items-center justify-between mb-8 px-2">
          <h2 className="text-white text-2xl font-bold">Existing Team</h2>
          <div className="px-5 py-2 rounded-full bg-white/5 border border-white/10 text-[11px] text-gray-400 uppercase tracking-[0.2em] font-black">
            {rows.length} Members listed
          </div>
        </div>

        {loading ? (
          <div className="py-24 text-center space-y-4">
             <div className="w-12 h-12 border-4 border-[#FDC700] border-t-transparent rounded-full animate-spin mx-auto shadow-lg shadow-[#FDC700]/20" />
             <p className="text-gray-500 font-medium">Synchronizing Team Data...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5">
            {rows.map((member) => (
              <div key={member.id} className="group bg-[#121621] p-6 rounded-2xl border border-white/5 hover:border-[#FDC700]/30 transition-all flex flex-col md:flex-row gap-6 relative">
                
                {/* Circular Avatar */}
                <div className="relative w-32 h-32 shrink-0">
                  <div className="absolute inset-0 rounded-full border-2 border-[#FDC700]/30 group-hover:border-[#FDC700] transition-colors" />
                   <div className="w-full h-full rounded-full overflow-hidden border-4 border-transparent p-1">
                      <img 
                        src={getImageUrl(member.image) || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200'} 
                        alt="" 
                        className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-110" 
                      />
                   </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 pr-12">
                   <div className="flex flex-col mb-2">
                      <h3 className="text-white text-xl font-normal group-hover:text-[#FDC700] transition-colors">{member.name_en || member.name?.en || 'Anonymous'}</h3>
                      <p className="text-[#fdc700] text-sm font-normal tracking-wide">{member.position_en || member.position?.en || 'Team Member'}</p>
                   </div>
                   
                   <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2 max-w-2xl font-normal">
                     {member.bio_en || member.bio?.en || 'No biography available.'}
                   </p>

                   {/* Green Achievement Badges */}
                   <div className="flex flex-wrap gap-2 mb-4">
                      {(member.achievements || []).map((ach: string, i: number) => (
                        <span key={i} className="px-3 py-1 bg-[#052c1e] text-[#4ade80] text-[10px] font-medium rounded border border-[#4ade80]/20 uppercase tracking-tight">
                          {ach}
                        </span>
                      ))}
                   </div>

                   {/* Language Tags */}
                   <div className="flex items-center gap-1.5">
                      {['EN', 'RU', 'UZ'].map((lang) => (
                        <span key={lang} className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[9px] font-semibold text-gray-500 uppercase tracking-widest group-hover:text-gray-400 transition-colors">
                          {lang}
                        </span>
                      ))}
                   </div>
                </div>

                {/* Actions (Top Right) */}
                <div className="absolute top-6 right-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button onClick={() => openEdit(member)} className="w-10 h-10 rounded-xl bg-[#1e293b] text-[#3b82f6] flex items-center justify-center hover:bg-[#3b82f6] hover:text-white transition-all shadow-lg border border-[#3b82f6]/20" title="Tahrirlash">
                      <Edit2 size={16} />
                   </button>
                   <button onClick={() => { setForm(member); setShowDeleteModal(true) }} className="w-10 h-10 rounded-xl bg-[#2d1b1e] text-[#ef4444] flex items-center justify-center hover:bg-[#ef4444] hover:text-white transition-all shadow-lg border border-[#ef4444]/20" title="O'chirish">
                      <Trash2 size={16} />
                   </button>
                </div>

              </div>
            ))}

            {rows.length === 0 && (
              <div className="text-center py-20 bg-[#121621] rounded-2xl border border-dashed border-white/5">
                <p className="text-gray-500 font-medium">Team registry is currently empty.</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Delete Confirmation */}
      {showDeleteModal && (
        <ConfirmDeleteModal
          itemName={form.name_en || form.name?.en || 'this member'}
          message="Removing this profile will delete all associated data from the company personnel directory."
          loading={saving}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  )
}
