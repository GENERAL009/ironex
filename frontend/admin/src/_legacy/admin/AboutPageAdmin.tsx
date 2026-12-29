import { useEffect, useRef, useState } from 'react'
import { Save, Check, Plus, Trash2, Clock, Target, Award, List, Info, History, Shield, Upload, X, Users, TrendingUp, CheckCircle, Edit2, ChevronDown } from 'lucide-react'
import { api, getErrorMessage, notify } from '../../api/client'
import { uploadMedia } from '../../infrastructure/http/ApiClient'
import ConfirmDeleteModal from '../../components/ConfirmDeleteModal'
import { LangFields } from '../../components/ui/LangFields'
import { ImageUploadField } from '../../components/ui/ImageUploadField'
import { AccordionSection } from '../../components/ui/AccordionSection'

const TABS = [
  { key: 'general', label: 'Umumiy ma\'lumotlar' },
  { key: 'strategic_goals', label: 'Strategic Goals' },
  { key: 'journey', label: 'Yutuqlar tarixi' },
  { key: 'values', label: 'Qadriyatlar' },
]

const MEDIA_BASE = typeof window !== 'undefined' ? (process.env.NEXT_PUBLIC_BASE_URL || '') : ''

function JourneyAdminComponent({ setConfirm, expandedSection, setExpandedSection }: { setConfirm: any, expandedSection: string | null, setExpandedSection: (id: string | null) => void }) {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [tempItem, setTempItem] = useState<{ year: string | number; title: any; description: any }>({ 
    year: '', 
    title: { en: '', ru: '', uz: '' }, 
    description: { en: '', ru: '', uz: '' }
  })
  const [saving, setSaving] = useState(false)

  const fetchJourney = () => {
    setLoading(true)
    api.get<any[]>('/about_journey/admin').then(res => setItems(res || [])).catch(() => notify.error("Yutuqlar yuklashda xato")).finally(() => setLoading(false))
  }

  useEffect(() => { fetchJourney() }, [])

  const handleEdit = (item: any) => {
    setEditingId(item.id)
    // Safe mapping for both nested objects and flattened fields
    setTempItem({
      year: item.year || '',
      title: typeof item.title === 'object' ? { ...item.title } : { 
        en: item.title_en || '', 
        ru: item.title_ru || '', 
        uz: item.title_uz || '' 
      },
      description: typeof item.description === 'object' ? { ...item.description } : { 
        en: item.description_en || '', 
        ru: item.description_ru || '', 
        uz: item.description_uz || '' 
      }
    })
    setExpandedSection('journey_form')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleReset = () => {
    setEditingId(null)
    setTempItem({ year: '', title: { en: '', ru: '', uz: '' }, description: { en: '', ru: '', uz: '' } })
  }

  const handleSave = async () => {
    if (!tempItem.year || (!tempItem.title.uz && !tempItem.title.en)) {
      notify.error("Iltimos barcha maydonlarni to'ldiring")
      return
    }
    setSaving(true)
    const payload = {
      year: Number(tempItem.year) || 0,
      title_en: tempItem.title.en,
      title_ru: tempItem.title.ru,
      title_uz: tempItem.title.uz,
      description_en: tempItem.description.en,
      description_ru: tempItem.description.ru,
      description_uz: tempItem.description.uz
    }
    try {
      if (!editingId) {
        await api.post('/about_journey', payload)
      } else {
        await api.put(`/about_journey/${editingId}`, payload)
      }
      notify.success("Saqlandi!")
      handleReset()
      fetchJourney()
    } catch {
      notify.error("Saqlashda xatolik yuz berdi")
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <div className="space-y-6">
        <AccordionSection
          id="journey_form"
          title={editingId ? "Yutuqni tahrirlash" : "Yangi yutuq qo'shish"}
          expandedSection={expandedSection}
          setExpandedSection={setExpandedSection}
        >
          <div className="space-y-6 py-2">
            <div className="space-y-1">
              <p className="text-[14px] font-medium text-white mb-1">Yil *</p>
              <input
                className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-3 text-gray-300 text-[14px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700"
                value={tempItem.year}
                onChange={e => setTempItem({ ...tempItem, year: e.target.value })}
                placeholder="Masalan: 2024"
              />
            </div>
            <LangFields label="Sarlavha *" value={tempItem.title} onChange={v => setTempItem({ ...tempItem, title: v })} />
            <LangFields label="Tavsif *" value={tempItem.description} rows={3} onChange={v => setTempItem({ ...tempItem, description: v })} />
            
            <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
              {editingId && (
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-xl bg-white/10 text-white hover:bg-white/20 font-bold text-[14px] transition-all"
                >
                  Bekor qilish
                </button>
              )}
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-6 py-2.5 rounded-xl bg-[#fdc700] hover:opacity-90 text-black font-bold text-[14px] flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(253,199,0,0.2)] disabled:opacity-50"
              >
                {saving ? <div className="w-4 h-4 border-2 border-black/30 border-t-black animate-spin rounded-full" /> : <Save size={16} />} 
                {editingId ? "Yangilash" : "Saqlash"}
              </button>
            </div>
          </div>
        </AccordionSection>

        <div className="pt-4 border-t border-white/5">
          <h4 className="text-white/50 font-bold text-[11px] uppercase tracking-[0.2em] mb-6">Yutuqlar ro'yxati</h4>
          {loading ? (
            <div className="text-center py-6 text-gray-500 text-xs uppercase font-bold animate-pulse tracking-widest">Yuklanmoqda...</div>
          ) : (
            <div className="space-y-4">
              {items.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-5 rounded-2xl bg-[#111827]/30 border border-white/5 group hover:border-[#fdc700]/20 transition-all">
                  <div className="flex-1 space-y-2 pr-4">
                    <div className="text-[#fdc700] font-medium text-[14px]">{item.year || 'YYYY'}</div>
                    <div className="text-white font-bold text-[16px]">
                      {item.title?.uz || item.title?.ru || item.title?.en || item.title_uz || 'Sarlavha yo\'q'}
                    </div>
                    <div className="text-gray-400 text-[14px] line-clamp-2">
                      {item.description?.uz || item.description?.ru || item.description?.en || item.description_uz || 'Tavsif yo\'q'}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <button 
                      onClick={() => handleEdit(item)} 
                      className="w-10 h-10 flex items-center justify-center bg-white text-black hover:bg-gray-200 rounded-xl transition-all shadow-lg active:scale-90"
                      title="Tahrirlash"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => setConfirm({
                        show: true,
                        title: 'Journey Milestone O\'chirish',
                        itemName: item.year?.toString() || 'Yutuq',
                        onConfirm: async () => {
                          try { await api.delete(`/about_journey/${item.id}`); notify.success("O'chirildi"); fetchJourney(); } catch { notify.error("O'chirishda xato"); }
                          setConfirm(null);
                        }
                      })} 
                      className="w-10 h-10 flex items-center justify-center bg-[#E11D48] text-white hover:bg-red-700 rounded-xl transition-all shadow-lg active:scale-90"
                      title="O'chirish"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
              {items.length === 0 && <div className="text-center p-8 border border-dashed border-white/5 rounded-2xl text-gray-500 text-sm">Ro'yxat bo'sh</div>}
            </div>
          )}
        </div>
      </div>

    </>
  )
}

function ValuesAdminComponent({ setConfirm, expandedSection, setExpandedSection }: { setConfirm: any, expandedSection: string | null, setExpandedSection: (id: string | null) => void }) {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)

  const PREDEFINED_ICONS = [
    { id: 'Target', label: 'Maqsad', icon: Target },
    { id: 'Award', label: 'Mukofot', icon: Award },
    { id: 'Users', label: 'Foydalanuvchilar', icon: Users },
    { id: 'TrendingUp', label: "O'sish", icon: TrendingUp },
    { id: 'CheckCircle', label: 'Tekshirish', icon: CheckCircle },
    { id: 'Shield', label: 'Himoya', icon: Shield },
  ]

  const [tempItem, setTempItem] = useState<{ icon: string; title: any; description: any }>({ icon: 'Target', title: { en: '', ru: '', uz: '' }, description: { en: '', ru: '', uz: '' } })
  const [saving, setSaving] = useState(false)

  const fetchValues = () => {
    setLoading(true)
    api.get<any[]>('/about_values/admin').then(res => setItems(res || [])).catch(() => notify.error("Qadriyatlarni yuklashda xato")).finally(() => setLoading(false))
  }

  useEffect(() => { fetchValues() }, [])

  const handleEdit = (item: any) => {
    setEditingId(item.id)
    setTempItem({
      icon: item.icon || 'Target',
      title: { en: item.title_en || '', ru: item.title_ru || '', uz: item.title_uz || '' },
      description: { en: item.description_en || '', ru: item.description_ru || '', uz: item.description_uz || '' }
    })
    setExpandedSection('values_form')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleReset = () => {
    setEditingId(null)
    setTempItem({ icon: 'Target', title: { en: '', ru: '', uz: '' }, description: { en: '', ru: '', uz: '' } })
  }

  const handleSave = async () => {
    if (!tempItem.title.uz || !tempItem.description.uz) {
      notify.error("Iltimos barcha maydonlarni to'ldiring")
      return
    }
    setSaving(true)
    const payload = {
      icon: tempItem.icon,
      title_en: tempItem.title.en, title_ru: tempItem.title.ru, title_uz: tempItem.title.uz,
      description_en: tempItem.description.en, description_ru: tempItem.description.ru, description_uz: tempItem.description.uz
    }
    try {
      if (!editingId) {
        await api.post('/about_values', payload)
      } else {
        await api.put(`/about_values/${editingId}`, payload)
      }
      notify.success("Saqlandi!")
      handleReset()
      fetchValues()
    } catch {
      notify.error("Saqlashda xatolik yuz berdi")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <AccordionSection
          id="values_form"
          title={editingId ? "Qadriyatni tahrirlash" : "Yangi qadriyat qo'shish"}
          expandedSection={expandedSection}
          setExpandedSection={setExpandedSection}
        >
          <div className="space-y-6 py-2">
            <div className="space-y-3">
              <p className="text-[14px] font-medium text-[#9CA3AF] uppercase tracking-wider text-[10px]">Ikonka *</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {PREDEFINED_ICONS.map(iconObj => {
                  const active = tempItem.icon === iconObj.id;
                  const IconC = iconObj.icon;
                  return (
                    <button
                      key={iconObj.id}
                      onClick={() => setTempItem({ ...tempItem, icon: iconObj.id })}
                      className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all ${active ? 'border-[#fdc700] bg-[#fdc700]/10 text-white' : 'border-[#1f2937] bg-[#111827] text-gray-500 hover:border-[#374151] hover:text-gray-300'}`}
                    >
                      <IconC size={28} strokeWidth={active ? 2.5 : 2} className={active ? "text-[#fdc700] mb-2" : "mb-2"} />
                      <span className="text-[13px] font-medium">{iconObj.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <LangFields label="Sarlavha *" value={tempItem.title} onChange={v => setTempItem({ ...tempItem, title: v })} />
            <LangFields label="Tavsif *" value={tempItem.description} rows={3} onChange={v => setTempItem({ ...tempItem, description: v })} />
            
            <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
              {editingId && (
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-xl bg-white/10 text-white hover:bg-white/20 font-bold text-[14px] transition-all"
                >
                  Bekor qilish
                </button>
              )}
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-6 py-2.5 rounded-xl bg-[#fdc700] hover:opacity-90 text-black font-bold text-[14px] flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(253,199,0,0.2)] disabled:opacity-50"
              >
                {saving ? <div className="w-4 h-4 border-2 border-black/30 border-t-black animate-spin rounded-full" /> : <Save size={16} />} 
                {editingId ? "Yangilash" : "Saqlash"}
              </button>
            </div>
          </div>
        </AccordionSection>

      <div className="pt-4 border-t border-white/5">
        <h4 className="text-white/50 font-bold text-[11px] uppercase tracking-[0.2em] mb-6">Qadriyatlar Ro'yxati</h4>

      {loading ? (
        <div className="text-center py-6 text-gray-500 text-xs uppercase font-bold animate-pulse tracking-widest">Yuklanmoqda...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item, idx) => {
            const IconComp = PREDEFINED_ICONS.find(i => i.id === item.icon)?.icon || Target;
            return (
              <div key={item.id || idx} className="p-5 rounded-2xl bg-[#0B0F19] border border-[#1f2937] relative group hover:border-[#374151] transition-all flex flex-col">
                <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => handleEdit(item)} 
                    className="w-8 h-8 flex items-center justify-center bg-white text-black hover:bg-gray-200 rounded-lg transition-all shadow-lg active:scale-90"
                    title="Tahrirlash"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button 
                    onClick={() => setConfirm({
                      show: true,
                      title: 'Qadriyatni O\'chirish',
                      itemName: item.title_uz || item.title_en || item.title_ru || 'Qadriyat',
                      onConfirm: async () => {
                        try {
                          await api.delete(`/about_values/${item.id}`)
                          notify.success("O'chirildi")
                          fetchValues()
                        } catch {
                          notify.error("O'chirishda xato")
                        }
                        setConfirm(null)
                      }
                    })} 
                    className="w-8 h-8 flex items-center justify-center bg-[#E11D48] text-white hover:bg-red-700 rounded-lg transition-all shadow-lg active:scale-90"
                    title="O'chirish"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <div className="w-12 h-12 bg-[#fdc700] rounded-xl flex items-center justify-center text-black mb-4 shrink-0">
                  <IconComp size={24} strokeWidth={2} />
                </div>

                <h4 className="text-white font-bold text-[16px] mb-2">{item.title_uz || item.title_ru || item.title_en || 'Nomsiz qadriyat'}</h4>
                <p className="text-gray-400 text-[14px] line-clamp-2">{item.description_uz || item.description_ru || item.description_en || 'Tavsif yo\'q'}</p>
              </div>
            )
          })}
          {items.length === 0 && <div className="col-span-2 text-center p-4 border border-dashed border-[#374151] rounded-lg text-gray-500 text-[11px]">Ro'yxat bo'sh</div>}
        </div>
      )}
    </div>

    </div>
  )
}

function StrategicGoalsAdmin({ setConfirm, expandedSection, setExpandedSection }: { setConfirm: any, expandedSection: string | null, setExpandedSection: (id: string | null) => void }) {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)

  const PREDEFINED_ICONS = [
    { id: 'Target', label: 'Maqsad', icon: Target },
    { id: 'Award', label: 'Mukofot', icon: Award },
    { id: 'Users', label: 'Foydalanuvchilar', icon: Users },
    { id: 'TrendingUp', label: "O'sish", icon: TrendingUp },
    { id: 'CheckCircle', label: 'Tekshirish', icon: CheckCircle },
    { id: 'Shield', label: 'Himoya', icon: Shield },
  ]

  const [tempItem, setTempItem] = useState<{ icon: string; title: any; text: any }>({ icon: 'Target', title: { en: '', ru: '', uz: '' }, text: { en: '', ru: '', uz: '' } })
  const [saving, setSaving] = useState(false)

  const fetchMissions = () => {
    setLoading(true)
    api.get<any[]>('/about_mission').then(res => {
      setItems(res || [])
    }).catch(() => notify.error("Strategic Goals yuklashda xato")).finally(() => setLoading(false))
  }

  useEffect(() => { fetchMissions() }, [])

  const handleEdit = (item: any) => {
    setEditingId(item.id)
    setTempItem({
      icon: item.icon || 'Target',
      title: { en: item.title?.en || item.title_en || '', ru: item.title?.ru || item.title_ru || '', uz: item.title?.uz || item.title_uz || '' },
      text: { en: item.text?.en || item.text_en || '', ru: item.text?.ru || item.text_ru || '', uz: item.text?.uz || item.text_uz || '' }
    })
    setExpandedSection('goals_form')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleReset = () => {
    setEditingId(null)
    setTempItem({ icon: 'Target', title: { en: '', ru: '', uz: '' }, text: { en: '', ru: '', uz: '' } })
  }

  const handleSave = async () => {
    if (!tempItem.title.uz || !tempItem.text.uz) {
      notify.error("Iltimos barcha maydonlarni to'ldiring")
      return
    }
    setSaving(true)
    const payload = {
      icon: tempItem.icon,
      title_en: tempItem.title.en, title_ru: tempItem.title.ru, title_uz: tempItem.title.uz,
      text_en: tempItem.text.en, text_ru: tempItem.text.ru, text_uz: tempItem.text.uz
    }
    try {
      if (!editingId) {
        await api.post('/about_mission', payload)
      } else {
        await api.put(`/about_mission/${editingId}`, payload)
      }
      notify.success("Saqlandi!")
      handleReset()
      fetchMissions()
    } catch {
      notify.error("Saqlashda xatolik yuz berdi")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
        <AccordionSection
          id="goals_form"
          title={editingId ? "Missiyani tahrirlash" : "Yangi missiya qo'shish"}
          expandedSection={expandedSection}
          setExpandedSection={setExpandedSection}
        >
          <div className="space-y-6 py-2">
            <div className="space-y-3">
              <p className="text-[14px] font-medium text-[#9CA3AF] uppercase tracking-wider text-[10px]">Ikonka *</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {PREDEFINED_ICONS.map(iconObj => {
                  const active = tempItem.icon === iconObj.id;
                  const IconC = iconObj.icon;
                  return (
                    <button
                      key={iconObj.id}
                      onClick={() => setTempItem({ ...tempItem, icon: iconObj.id })}
                      className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all ${active ? 'border-[#fdc700] bg-[#fdc700]/10 text-white' : 'border-[#1f2937] bg-[#111827] text-gray-500 hover:border-[#374151] hover:text-gray-300'}`}
                    >
                      <IconC size={28} strokeWidth={active ? 2.5 : 2} className={active ? "text-[#fdc700] mb-2" : "mb-2"} />
                      <span className="text-[13px] font-medium">{iconObj.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <LangFields label="Sarlavha *" value={tempItem.title} onChange={v => setTempItem({ ...tempItem, title: v })} />
            <LangFields label="Tavsif (Matn) *" value={tempItem.text} rows={3} onChange={v => setTempItem({ ...tempItem, text: v })} />
            
            <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
              {editingId && (
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-xl bg-white/10 text-white hover:bg-white/20 font-bold text-[14px] transition-all"
                >
                  Bekor qilish
                </button>
              )}
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-6 py-2.5 rounded-xl bg-[#fdc700] hover:opacity-90 text-black font-bold text-[14px] flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(253,199,0,0.2)] disabled:opacity-50"
              >
                {saving ? <div className="w-4 h-4 border-2 border-black/30 border-t-black animate-spin rounded-full" /> : <Save size={16} />} 
                {editingId ? "Yangilash" : "Saqlash"}
              </button>
            </div>
          </div>
        </AccordionSection>

      <div className="pt-4 border-t border-white/5">
        <h4 className="text-white/50 font-bold text-[11px] uppercase tracking-[0.2em] mb-6">Strategic Goals Ro'yxati</h4>

      {loading ? (
        <div className="text-center py-6 text-gray-500 text-xs uppercase font-bold animate-pulse tracking-widest">Yuklanmoqda...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item, idx) => {
            const IconComp = PREDEFINED_ICONS.find(i => i.id === item.icon)?.icon || Target;
            return (
              <div key={item.id || idx} className="p-5 rounded-2xl bg-[#0B0F19] border border-[#1f2937] relative group hover:border-[#374151] transition-all flex flex-col">
                <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => handleEdit(item)} className="w-8 h-8 flex items-center justify-center bg-white text-black hover:bg-gray-200 rounded-md transition-all shadow-sm">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></svg>
                  </button>
                  <button onClick={() => setConfirm({
                    show: true,
                    title: 'Missiyani O\'chirish',
                    itemName: item.title_uz || item.title_en || item.title_ru || 'Missiya/Maqsad',
                    onConfirm: async () => {
                      try {
                        await api.delete(`/about_mission/${item.id}`)
                        notify.success("O'chirildi")
                        fetchMissions()
                      } catch {
                        notify.error("O'chirishda xato")
                      }
                      setConfirm(null)
                    }
                  })} className="w-8 h-8 flex items-center justify-center bg-[#E11D48] text-white hover:bg-red-700 rounded-md transition-all shadow-sm">
                    <Trash2 size={14} />
                  </button>
                </div>

                <div className="w-12 h-12 bg-[#fdc700] rounded-xl flex items-center justify-center text-black mb-4 shrink-0">
                  <IconComp size={24} strokeWidth={2} />
                </div>
                <h4 className="text-white font-bold text-[16px] mb-2">{item.title?.uz || item.title?.ru || item.title?.en || item.title_uz || 'Nomsiz missiya'}</h4>
                <p className="text-gray-400 text-[14px] line-clamp-2">{item.text?.uz || item.text?.ru || item.text?.en || item.text_uz || 'Matn yo\'q'}</p>
              </div>
            )
          })}
          {items.length === 0 && <div className="col-span-2 text-center p-4 border border-dashed border-[#374151] rounded-lg text-gray-500 text-[11px]">Ro'yxat bo'sh</div>}
        </div>
      )}
    </div>

    </div>
  )
}

function ListEditor({ value, onChange, addLabel, itemLabel = "Value" }: { value: any[]; onChange: (v: any[]) => void; addLabel: string; itemLabel?: string }) {
  const items = Array.isArray(value) ? value : []
  const upd = (idx: number, field: string, val: any) => { const newItems = [...items]; newItems[idx] = { ...newItems[idx], [field]: val }; onChange(newItems) }
  const remove = (idx: number) => onChange(items.filter((_, i) => i !== idx))
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center mb-3">
        <p className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-widest opacity-60">{itemLabel} RO'YXATI</p>
        <button onClick={() => onChange([...items, { value: '', label: { en: '', ru: '', uz: '' } }])} className="px-2.5 py-1 rounded-md bg-white/5 border border-[#374151] hover:bg-white/10 text-white text-[10px] font-bold flex items-center gap-1.5 transition-all">
          <Plus size={10} strokeWidth={3} /> Qo'shish
        </button>
      </div>
      {items.map((item, idx) => (
        <div key={idx} className="flex flex-col md:flex-row gap-2 items-end bg-[#0B0F19] p-2 rounded-lg border border-[#374151]">
          <div className="flex flex-col gap-1 w-full md:w-24">
            {idx === 0 && (
              <div className="flex items-center gap-1.5 pl-1 opacity-60">
                <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">Qiymat</span>
              </div>
            )}
            <input className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-2 text-[#fdc700] text-[13px] font-black focus:outline-none focus:border-[#fdc700]/30 transition-all text-center placeholder:text-gray-700" value={item.value || ''} onChange={e => upd(idx, 'value', e.target.value)} placeholder="0%" />
          </div>
          {(['en', 'ru', 'uz'] as const).map(lang => (
            <div key={lang} className="flex-1 flex flex-col gap-1">
              {idx === 0 && (
                <div className="flex items-center gap-1.5 pl-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${lang === 'en' ? 'bg-blue-400' : lang === 'ru' ? 'bg-red-400' : 'bg-green-400'}`} />
                  <span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider">
                    {lang === 'uz' ? "O'zbekcha" : lang === 'ru' ? "Русский" : "English"}
                  </span>
                </div>
              )}
              <input
                className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-2 text-gray-300 text-[12px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700"
                placeholder={`${lang.toUpperCase()}`}
                value={item.label?.[lang] || ''}
                onChange={e => {
                  const lbl = { ...(item.label || {}) }
                  lbl[lang] = e.target.value
                  upd(idx, 'label', lbl)
                }}
              />
            </div>
          ))}
          <button 
            onClick={() => remove(idx)} 
            className="w-10 h-[40px] flex items-center justify-center text-rose-500/40 hover:text-rose-500 bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/20 rounded-xl transition-all shrink-0"
            title="O'chirish"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
      {items.length === 0 && <div className="text-center p-4 border border-dashed border-[#374151] rounded-lg text-gray-500 text-[11px]">Ro'yxat bo'sh</div>}
    </div>
  )
}

function CertificationListEditor({ value, onChange }: { value: any[]; onChange: (v: any[]) => void }) {
  const items = Array.isArray(value) ? value : []
  const upd = (idx: number, lang: string, val: string) => {
    const newItems = [...items];
    if (typeof newItems[idx] === 'string') newItems[idx] = { en: newItems[idx], ru: newItems[idx], uz: newItems[idx] }
    newItems[idx] = { ...(newItems[idx] || {}), [lang]: val };
    onChange(newItems)
  }
  const remove = (idx: number) => onChange(items.filter((_, i) => i !== idx))
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center mb-3">
        <p className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-widest opacity-60">SERTIFIKATLAR RO'YXATI</p>
        <button onClick={() => onChange([...items, { en: '', ru: '', uz: '' }])} className="px-2.5 py-1 rounded-md bg-white/5 border border-[#374151] hover:bg-white/10 text-white text-[10px] font-bold flex items-center gap-1.5 transition-all">
          <Plus size={10} strokeWidth={3} /> Qo'shish
        </button>
      </div>
      {items.map((item, idx) => {
        const valObj = typeof item === 'string' ? { en: item, ru: item, uz: item } : (item || {})
        return (
          <div key={idx} className="flex flex-col md:flex-row gap-2 items-end bg-[#0B0F19] p-2 rounded-lg border border-[#374151]">
            <div className="w-8 shrink-0 text-center text-[#fdc700] text-[10px] font-black mb-3">#{idx + 1}</div>
            {(['en', 'ru', 'uz'] as const).map(lang => (
              <div key={lang} className="flex-1 flex flex-col gap-1 w-full">
                {idx === 0 && (
                  <div className="flex items-center gap-1.5 pl-1">
                    <span className={`w-1.5 h-1.5 rounded-full ${lang === 'en' ? 'bg-blue-400' : lang === 'ru' ? 'bg-red-400' : 'bg-green-400'}`} />
                    <span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider">
                      {lang === 'uz' ? "O'zbekcha" : lang === 'ru' ? "Русский" : "English"}
                    </span>
                  </div>
                )}
                <input
                  className="w-full h-10 bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 text-gray-300 text-[12px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700"
                  placeholder={`${lang.toUpperCase()}`}
                  value={valObj[lang] || ''}
                  onChange={e => upd(idx, lang, e.target.value)}
                />
              </div>
            ))}
            <button 
              onClick={() => remove(idx)} 
              className="w-10 h-10 flex items-center justify-center text-rose-500/40 hover:text-rose-500 bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/20 rounded-xl transition-all shrink-0"
              title="O'chirish"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )
      })}
      {items.length === 0 && <div className="text-center p-4 border border-dashed border-[#374151] rounded-lg text-gray-500 text-[11px]">Ro'yxat bo'sh</div>}
    </div>
  )
}

export default function AboutPageAdmin({ view, showTabs = true }: { view?: string; showTabs?: boolean }) {
  const [internalTab, setInternalTab] = useState('general')
  const activeTab = view ?? internalTab
  const [settings, setSettings] = useState<Record<string, any>>({})
  const [loading, setLoading] = useState(true)
  const [savingSections, setSavingSections] = useState<Record<string, boolean>>({})
  const [expandedSection, setExpandedSection] = useState<string | null>(null)

  // Modal State
  const [confirm, setConfirm] = useState<{ show: boolean; title: string; itemName: string; onConfirm: () => void } | null>(null)

  useEffect(() => {
    api.get<Record<string, any>>('/settings').then(data => setSettings(data)).finally(() => setLoading(false))
  }, [])

  const saveSection = async (key: string) => {
    setSavingSections(prev => ({ ...prev, [key]: true }))
    try {
      await api.put(`/settings/${key}`, settings[key])
      notify.success("Muvaffaqiyatli saqlandi")
    } catch {
      notify.error("Xatolik yuz berdi")
    } finally {
      setSavingSections(prev => ({ ...prev, [key]: false }))
    }
  }

  if (loading) return <div className="text-gray-400 p-8 text-center animate-pulse tracking-widest font-black uppercase text-xs">Loading About Page Config...</div>

  const upd = (key: string, field: string, val: any) => setSettings(prev => ({ ...prev, [key]: { ...prev[key], [field]: val } }))

  return (
    <div className="flex flex-col h-full bg-[#0B0F19] p-5 overflow-y-auto">
      {/* Header / Tabs */}
      {showTabs && (
        <div className="shrink-0 flex items-center justify-between mb-6">
          <div className="flex bg-[#111827] p-1 rounded-lg border border-[#374151]">
            {TABS.map(t => (
              <button
                key={t.key}
                onClick={() => setInternalTab(t.key)}
                className={`px-4 py-1.5 rounded-md text-[13px] font-bold transition-all ${activeTab === t.key
                  ? 'bg-[#fdc700] text-black shadow-md'
                  : 'text-gray-500 hover:text-white'
                  }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex-1 space-y-8">
        {activeTab === 'general' && (
          <div className="space-y-4">
            <AccordionSection
              id="about_certifications"
              title="Certs & Standards"
              saveKey="about_certifications"
              expandedSection={expandedSection}
              setExpandedSection={setExpandedSection}
              savingSections={savingSections}
              saveSection={saveSection}
            >
              <ImageUploadField label="Background Image" value={settings.about_certifications?.image || ''} onChange={v => upd('about_certifications', 'image', v)} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <div className="space-y-2">
                  <p className="text-[10px] font-black text-[#fdc700] uppercase tracking-[0.15em] pl-0.5">Counter</p>
                  <input className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-2.5 text-gray-300 text-[13px] font-medium focus:outline-none focus:border-[#fdc700]/30 transition-all" value={settings.about_certifications?.project_label_count || ''} onChange={e => upd('about_certifications', 'project_label_count', e.target.value)} />
                </div>
              </div>
              <div className="pt-8 border-t border-white/[0.05]">
                <CertificationListEditor value={settings.about_certifications?.items || []} onChange={v => upd('about_certifications', 'items', v)} />
              </div>
            </AccordionSection>

            <AccordionSection
              id="about_stats"
              title="Section Stats"
              saveKey="about_stats"
              expandedSection={expandedSection}
              setExpandedSection={setExpandedSection}
              savingSections={savingSections}
              saveSection={saveSection}
            >
              <ListEditor value={settings.about_stats} onChange={v => setSettings(p => ({ ...p, about_stats: v }))} addLabel="+ Add Statistic" itemLabel="Val" />
            </AccordionSection>
          </div>
        )}

        {activeTab === 'strategic_goals' && (
          <div className="space-y-4">
            <StrategicGoalsAdmin setConfirm={setConfirm} expandedSection={expandedSection} setExpandedSection={setExpandedSection} />
          </div>
        )}

        {activeTab === 'journey' && (
          <div className="space-y-4">
            <JourneyAdminComponent setConfirm={setConfirm} expandedSection={expandedSection} setExpandedSection={setExpandedSection} />
          </div>
        )}

        {activeTab === 'values' && (
          <div className="space-y-4">
            <ValuesAdminComponent setConfirm={setConfirm} expandedSection={expandedSection} setExpandedSection={setExpandedSection} />
          </div>
        )}
      </div>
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
