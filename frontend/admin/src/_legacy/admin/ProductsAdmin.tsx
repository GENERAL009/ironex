'use client'
import { useEffect, useRef, useState } from 'react'
import { api, uploadMedia } from '../../infrastructure/http/ApiClient'
import { notify } from '../../api/client'
import {
  Trash2, Edit2, Tag, Plus, X, ImagePlus, Star, Eye, EyeOff,
  Package, Layers, ChevronRight, Upload, CheckCircle2, Circle
} from 'lucide-react'
import ConfirmDeleteModal from '../../components/ConfirmDeleteModal'
import { LangFields } from '../../components/ui/LangFields'
import { getImageUrl } from '../../shared/utils/imageUrl'

const EMPTY = {
  name_en: '', name_ru: '', name_uz: '',
  description_en: '', description_ru: '', description_uz: '',
  category: '', image: '',
  specs_1: '', specs_2: '', specs_3: '',
  featured: false, is_active: true, order_index: 0,
}
const CAT_EMPTY = { name_en: '', name_ru: '', name_uz: '' }

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="space-y-2">
    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.12em]">{label}</label>
    {children}
  </div>
)

const inputCls = 'w-full bg-[#0a0c12] border border-white/8 rounded-lg px-3.5 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-[#fdc700]/40 focus:bg-[#0d1018] transition-all placeholder:text-gray-700'
const selectCls = inputCls + ' cursor-pointer appearance-none'

const Toggle = ({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) => (
  <button type="button" onClick={() => onChange(!checked)} className="flex items-center gap-3 group">
    <div className={`relative w-10 h-5.5 rounded-full transition-all duration-300 ${checked ? 'bg-[#fdc700]' : 'bg-white/10'}`}>
      <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${checked ? 'left-[22px]' : 'left-0.5'}`} />
    </div>
    <span className={`text-xs font-medium transition-colors ${checked ? 'text-white' : 'text-gray-500'}`}>{label}</span>
  </button>
)

export default function ProductsAdmin({ showTabs = true }: { showTabs?: boolean }) {
  const [rows, setRows] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [panelOpen, setPanelOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [form, setForm] = useState<any>(EMPTY)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const [categories, setCategories] = useState<any[]>([])
  const [catPanelOpen, setCatPanelOpen] = useState(false)
  const [catForm, setCatForm] = useState<any>(CAT_EMPTY)
  const [catEditing, setCatEditing] = useState(false)
  const [catSaving, setCatSaving] = useState(false)
  const [catDeleteId, setCatDeleteId] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'products' | 'categories'>('products')

  const load = () => {
    setLoading(true)
    api.get<any[]>('/products')
      .then(d => { setRows(Array.isArray(d) ? d : []); setError('') })
      .catch(e => { setRows([]); setError(e.message || 'Xatolik') })
      .finally(() => setLoading(false))
  }
  const loadCats = () => {
    api.get<any[]>('/product_categories/admin')
      .then(d => setCategories(Array.isArray(d) ? d : []))
      .catch(() => {})
  }
  useEffect(() => { load(); loadCats() }, [])

  const f = (k: string, v: any) => setForm((p: any) => ({ ...p, [k]: v }))
  const cf = (k: string, v: any) => setCatForm((p: any) => ({ ...p, [k]: v }))

  const openAdd = () => { setForm(EMPTY); setIsEditing(false); setPanelOpen(true) }
  const openEdit = (row: any) => {
    const specs = Array.isArray(row.specs) ? row.specs : []
    setForm({
      ...row,
      name_en: row.name_en || row.name?.en || '',
      name_ru: row.name_ru || row.name?.ru || '',
      name_uz: row.name_uz || row.name?.uz || '',
      description_en: row.description_en || row.description?.en || '',
      description_ru: row.description_ru || row.description?.ru || '',
      description_uz: row.description_uz || row.description?.uz || '',
      specs_1: specs[0] || '', specs_2: specs[1] || '', specs_3: specs[2] || '',
    })
    setIsEditing(true)
    setPanelOpen(true)
  }
  const closePanel = () => { setPanelOpen(false); setForm(EMPTY); setIsEditing(false) }

  const handleFileUpload = async (file: File) => {
    setUploading(true)
    try { const url = await uploadMedia(file); f('image', url); notify.success('Rasm yuklandi') }
    catch (e: any) { notify.error(e.message || 'Yuklash xatoligi') }
    finally { setUploading(false) }
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    const body = { ...form, price: form.price || 0, specs: [form.specs_1, form.specs_2, form.specs_3].filter(Boolean) }
    try {
      if (!form.id) await api.post('/products', body)
      else await api.put(`/products/${form.id}`, body)
      closePanel(); load()
      notify.success(form.id ? 'Mahsulot yangilandi!' : "Mahsulot qo'shildi!")
    } catch (e: any) { notify.error(e.message || 'Xatolik') }
    finally { setSaving(false) }
  }

  const handleDelete = async () => {
    if (!deleteId) return
    try { await api.delete(`/products/${deleteId}`); setDeleteId(null); load(); notify.success("O'chirildi") }
    catch (e: any) { notify.error(e.message || 'Xatolik') }
  }

  const openCatAdd = () => { setCatForm(CAT_EMPTY); setCatEditing(false); setCatPanelOpen(true) }
  const openCatEdit = (cat: any) => { setCatForm({ ...cat }); setCatEditing(true); setCatPanelOpen(true) }
  const closeCatPanel = () => { setCatPanelOpen(false); setCatForm(CAT_EMPTY); setCatEditing(false) }

  const saveCat = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!catForm.name_en) { notify.error('EN nom majburiy'); return }
    setCatSaving(true)
    try {
      if (!catForm.id) await api.post('/product_categories', catForm)
      else await api.put(`/product_categories/${catForm.id}`, catForm)
      closeCatPanel(); loadCats()
      notify.success(catForm.id ? 'Yangilandi!' : "Qo'shildi!")
    } catch (e: any) { notify.error(e.message || 'Xatolik') }
    finally { setCatSaving(false) }
  }

  const handleCatDelete = async () => {
    if (!catDeleteId) return
    try { await api.delete(`/product_categories/${catDeleteId}`); setCatDeleteId(null); loadCats(); notify.success("O'chirildi") }
    catch (e: any) { notify.error(e.message || 'Xatolik') }
  }

  const deleteRow = rows.find(r => r.id === deleteId)
  const catDeleteRow = categories.find(c => c.id === catDeleteId)

  return (
    <div className="min-h-screen">

      {/* ── Header ─────────────────────────────────── */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-white text-2xl font-bold tracking-tight">Mahsulotlar</h1>
          <p className="text-gray-500 text-sm mt-0.5">Katalog va kategoriyalarni boshqaring</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => { setActiveTab('categories'); setCatPanelOpen(false) }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition-all ${activeTab === 'categories' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <Layers size={14} />
            Kategoriyalar
            <span className="bg-white/10 text-gray-400 rounded-full px-1.5 py-0.5 text-[10px]">{categories.length}</span>
          </button>
          <button
            onClick={() => { setActiveTab('products'); setPanelOpen(false) }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition-all ${activeTab === 'products' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <Package size={14} />
            Mahsulotlar
            <span className="bg-white/10 text-gray-400 rounded-full px-1.5 py-0.5 text-[10px]">{rows.length}</span>
          </button>
          {activeTab === 'products'
            ? <button onClick={openAdd} className="flex items-center gap-2 px-5 py-2 bg-[#fdc700] hover:bg-[#f5c000] text-black text-xs font-black uppercase tracking-wider rounded-lg transition-all active:scale-95 shadow-lg shadow-[#fdc700]/20">
                <Plus size={14} /> Mahsulot qo'shish
              </button>
            : <button onClick={openCatAdd} className="flex items-center gap-2 px-5 py-2 bg-[#fdc700] hover:bg-[#f5c000] text-black text-xs font-black uppercase tracking-wider rounded-lg transition-all active:scale-95 shadow-lg shadow-[#fdc700]/20">
                <Plus size={14} /> Kategoriya qo'shish
              </button>
          }
        </div>
      </div>

      {/* ── Tab: Products ──────────────────────────── */}
      {activeTab === 'products' && (
        <div className="flex gap-6">

          {/* List */}
          <div className={`flex-1 transition-all duration-300 ${panelOpen ? 'max-w-[calc(100%-580px)]' : 'max-w-full'}`}>
            {loading ? (
              <div className="flex flex-col items-center justify-center py-32 gap-4">
                <div className="w-10 h-10 border-[3px] border-[#fdc700] border-t-transparent rounded-full animate-spin" />
                <p className="text-gray-600 text-sm">Yuklanmoqda...</p>
              </div>
            ) : error ? (
              <div className="p-6 rounded-2xl bg-rose-500/8 border border-rose-500/20 text-rose-400 text-sm text-center">{error}</div>
            ) : rows.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-32 gap-4 border border-dashed border-white/8 rounded-2xl">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center">
                  <Package size={24} className="text-gray-600" />
                </div>
                <div className="text-center">
                  <p className="text-gray-400 font-medium">Mahsulotlar yo'q</p>
                  <p className="text-gray-600 text-sm mt-1">Birinchi mahsulotni qo'shing</p>
                </div>
                <button onClick={openAdd} className="flex items-center gap-2 px-5 py-2 bg-[#fdc700] text-black text-xs font-black uppercase tracking-wider rounded-lg mt-2">
                  <Plus size={13} /> Qo'shish
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {rows.map(row => {
                  const cat = categories.find(c => c.slug === row.category)
                  const isActive = form.id === row.id && panelOpen
                  return (
                    <div
                      key={row.id}
                      onClick={() => openEdit(row)}
                      className={`group relative flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                        isActive
                          ? 'bg-[#fdc700]/5 border-[#fdc700]/30'
                          : 'bg-[#0d1018] border-white/6 hover:border-white/15 hover:bg-[#111520]'
                      }`}
                    >
                      {/* Image */}
                      <div className="relative w-16 h-16 shrink-0 rounded-lg overflow-hidden bg-white/5">
                        {row.image
                          ? <img src={getImageUrl(row.image)} alt="" className="w-full h-full object-cover" />
                          : <div className="w-full h-full flex items-center justify-center"><Package size={18} className="text-gray-700" /></div>
                        }
                        {row.featured && (
                          <div className="absolute inset-0 flex items-end justify-start p-1">
                            <Star size={10} className="text-[#fdc700] fill-[#fdc700]" />
                          </div>
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-white font-semibold text-sm truncate">{row.name_en || row.name?.en || 'Nomsiz'}</span>
                          {!row.is_active && <span className="shrink-0 px-1.5 py-0.5 rounded bg-red-500/15 text-red-400 text-[9px] font-bold uppercase">Yashirin</span>}
                        </div>
                        <p className="text-gray-600 text-xs truncate mb-2">{row.description_en || row.description?.en || ''}</p>
                        <div className="flex items-center gap-2">
                          {cat && (
                            <span className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#fdc700]/10 text-[#fdc700] text-[10px] font-bold">
                              <Tag size={8} /> {cat.name_en}
                            </span>
                          )}
                          {row.price && <span className="text-gray-600 text-[10px] font-mono">{row.price}</span>}
                          {row.specs?.length > 0 && (
                            <span className="text-gray-700 text-[10px]">{row.specs.length} spec</span>
                          )}
                        </div>
                      </div>

                      {/* Arrow */}
                      <ChevronRight size={16} className={`text-gray-700 shrink-0 transition-all ${isActive ? 'text-[#fdc700] rotate-90' : 'group-hover:text-gray-500'}`} />

                      {/* Delete button */}
                      <button
                        onClick={e => { e.stopPropagation(); setDeleteId(row.id) }}
                        className="shrink-0 w-7 h-7 rounded-lg bg-transparent text-gray-700 flex items-center justify-center hover:bg-rose-500/15 hover:text-rose-400 transition-all opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* ── Form Panel ────────────────────────── */}
          {panelOpen && (
            <div className="w-[560px] shrink-0">
              <div className="sticky top-4 bg-[#0d1018] border border-white/8 rounded-2xl overflow-hidden">

                {/* Panel Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-white/6">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-[#fdc700]/15 flex items-center justify-center">
                      {isEditing ? <Edit2 size={13} className="text-[#fdc700]" /> : <Plus size={13} className="text-[#fdc700]" />}
                    </div>
                    <span className="text-white text-sm font-bold">{isEditing ? 'Tahrirlash' : "Yangi mahsulot"}</span>
                  </div>
                  <button onClick={closePanel} className="w-7 h-7 rounded-lg text-gray-600 hover:text-white hover:bg-white/8 flex items-center justify-center transition-all">
                    <X size={15} />
                  </button>
                </div>

                {/* Scrollable form */}
                <form onSubmit={save} className="overflow-y-auto max-h-[calc(100vh-200px)]">
                  <div className="p-5 space-y-6">

                    {/* NAME */}
                    <div className="space-y-3">
                      <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.12em]">Mahsulot nomi *</label>
                      <div className="space-y-2">
                        {[
                          { lang: 'EN', flag: '🇬🇧', key: 'name_en', val: form.name_en, color: 'blue' },
                          { lang: 'RU', flag: '🇷🇺', key: 'name_ru', val: form.name_ru, color: 'red' },
                          { lang: 'UZ', flag: '🇺🇿', key: 'name_uz', val: form.name_uz, color: 'green' },
                        ].map(({ lang, flag, key, val, color }) => (
                          <div key={lang} className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[11px] font-black text-gray-600 tracking-wider select-none w-6 text-center">{lang}</span>
                            <input
                              value={val}
                              onChange={e => f(key, e.target.value)}
                              placeholder={`${flag}  Mahsulot nomi...`}
                              className="w-full bg-[#0a0c12] border border-white/8 rounded-lg pl-10 pr-4 py-3 text-gray-200 text-sm focus:outline-none focus:border-[#fdc700]/40 focus:bg-[#0d1018] transition-all placeholder:text-gray-700 font-medium"
                              required={lang === 'EN'}
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CATEGORY */}
                    <Field label="Kategoriya *">
                      {categories.length === 0
                        ? <p className="text-amber-500/80 text-xs bg-amber-500/8 border border-amber-500/20 rounded-lg px-3 py-2">Avval kategoriya tab'idan kategoriya qo'shing</p>
                        : <div className="relative">
                            <select value={form.category} onChange={e => f('category', e.target.value)} className={selectCls} required>
                              <option value="">Kategoriya tanlang...</option>
                              {categories.filter(c => c.is_active).map(cat => (
                                <option key={cat.id} value={cat.slug}>{cat.name_en}</option>
                              ))}
                            </select>
                            <Tag size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none" />
                          </div>
                      }
                    </Field>

                    {/* DESCRIPTION */}
                    <div className="space-y-3">
                      <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.12em]">Tavsif *</label>
                      <div className="space-y-2">
                        {[
                          { lang: 'EN', flag: '🇬🇧', key: 'description_en', val: form.description_en },
                          { lang: 'RU', flag: '🇷🇺', key: 'description_ru', val: form.description_ru },
                          { lang: 'UZ', flag: '🇺🇿', key: 'description_uz', val: form.description_uz },
                        ].map(({ lang, flag, key, val }) => (
                          <div key={lang} className="relative">
                            <span className="absolute left-3 top-3 text-[11px] font-black text-gray-600 tracking-wider select-none w-6 text-center">{lang}</span>
                            <textarea
                              value={val}
                              onChange={e => f(key, e.target.value)}
                              placeholder={`${flag}  Tavsif...`}
                              rows={2}
                              className="w-full bg-[#0a0c12] border border-white/8 rounded-lg pl-10 pr-4 py-3 text-gray-200 text-sm focus:outline-none focus:border-[#fdc700]/40 focus:bg-[#0d1018] transition-all placeholder:text-gray-700 resize-none"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* PRICE */}
                    <Field label="Narx">
                      <input value={form.price || ''} onChange={e => f('price', e.target.value)} placeholder="€45.00/m" className={inputCls} />
                    </Field>

                    {/* SPECS */}
                    <div className="space-y-2">
                      <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.12em]">Xususiyatlar</label>
                      <div className="space-y-2">
                        <input value={form.specs_1} onChange={e => f('specs_1', e.target.value)} placeholder="Grade S355" className={inputCls} />
                        <input value={form.specs_2} onChange={e => f('specs_2', e.target.value)} placeholder="100–400mm" className={inputCls} />
                        <input value={form.specs_3} onChange={e => f('specs_3', e.target.value)} placeholder="CE Certified" className={inputCls} />
                      </div>
                    </div>

                    {/* IMAGE */}
                    <div className="space-y-2">
                      <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.12em]">Rasm</label>

                      {/* Preview */}
                      {form.image && (
                        <div className="relative w-full h-36 rounded-xl overflow-hidden border border-white/8 mb-2">
                          <img src={getImageUrl(form.image)} alt="preview" className="w-full h-full object-cover" />
                          <button type="button" onClick={() => f('image', '')} className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-rose-500 transition-all">
                            <X size={11} />
                          </button>
                        </div>
                      )}

                      {/* Upload zone */}
                      <div
                        onClick={() => !uploading && fileRef.current?.click()}
                        className={`relative flex flex-col items-center justify-center gap-2 h-20 border-2 border-dashed rounded-xl cursor-pointer transition-all ${
                          uploading ? 'opacity-50 pointer-events-none border-white/10' : 'border-[#fdc700]/25 hover:border-[#fdc700]/60 hover:bg-[#fdc700]/5'
                        }`}
                      >
                        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => { const file = e.target.files?.[0]; if (file) handleFileUpload(file) }} />
                        {uploading
                          ? <div className="w-5 h-5 border-2 border-[#fdc700] border-t-transparent rounded-full animate-spin" />
                          : <>
                              <Upload size={16} className="text-[#fdc700]/60" />
                              <span className="text-[#fdc700]/60 text-[11px] font-bold uppercase tracking-wide">Fayl tanlash</span>
                            </>
                        }
                      </div>

                      {/* URL input */}
                      <input
                        value={form.image}
                        onChange={e => f('image', e.target.value)}
                        placeholder="Yoki URL kiriting..."
                        className={inputCls}
                      />
                    </div>

                    {/* TOGGLES */}
                    <div className="flex flex-col gap-3 pt-2 border-t border-white/6">
                      <Toggle checked={form.featured} onChange={v => f('featured', v)} label="Tavsiya etilgan mahsulot" />
                      <Toggle checked={form.is_active} onChange={v => f('is_active', v)} label="Saytda ko'rinsin" />
                    </div>
                  </div>

                  {/* Sticky footer */}
                  <div className="sticky bottom-0 px-5 py-4 bg-[#0d1018] border-t border-white/6 flex gap-3">
                    <button
                      type="submit"
                      disabled={saving || uploading}
                      className="flex-1 py-2.5 rounded-lg bg-[#fdc700] hover:bg-[#f5c000] text-black text-xs font-black uppercase tracking-wider transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {saving
                        ? <><div className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" /> Saqlanmoqda...</>
                        : isEditing ? 'Saqlash' : "Qo'shish"
                      }
                    </button>
                    <button type="button" onClick={closePanel} className="px-4 py-2.5 rounded-lg bg-white/6 text-gray-400 text-xs font-bold hover:bg-white/10 hover:text-white transition-all">
                      Bekor
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Tab: Categories ────────────────────────── */}
      {activeTab === 'categories' && (
        <div className="flex gap-6">

          {/* Category list */}
          <div className={`flex-1 transition-all duration-300 ${catPanelOpen ? 'max-w-[calc(100%-420px)]' : 'max-w-full'}`}>
            {categories.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-32 gap-4 border border-dashed border-white/8 rounded-2xl">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center">
                  <Layers size={24} className="text-gray-600" />
                </div>
                <div className="text-center">
                  <p className="text-gray-400 font-medium">Kategoriyalar yo'q</p>
                  <p className="text-gray-600 text-sm mt-1">Birinchi kategoriyani qo'shing</p>
                </div>
                <button onClick={openCatAdd} className="flex items-center gap-2 px-5 py-2 bg-[#fdc700] text-black text-xs font-black uppercase tracking-wider rounded-lg mt-2">
                  <Plus size={13} /> Qo'shish
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {categories.map(cat => {
                  const productCount = rows.filter(r => r.category === cat.slug).length
                  const isActive = catForm.id === cat.id && catPanelOpen
                  return (
                    <div
                      key={cat.id}
                      onClick={() => openCatEdit(cat)}
                      className={`group flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                        isActive ? 'bg-[#fdc700]/5 border-[#fdc700]/30' : 'bg-[#0d1018] border-white/6 hover:border-white/15 hover:bg-[#111520]'
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${isActive ? 'bg-[#fdc700]/20' : 'bg-white/5 group-hover:bg-white/8'}`}>
                        <Tag size={15} className={isActive ? 'text-[#fdc700]' : 'text-gray-500'} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-white font-semibold text-sm">{cat.name_en}</span>
                          <span className="text-gray-600 text-xs">·</span>
                          <span className="text-gray-500 text-xs">{cat.name_ru}</span>
                          <span className="text-gray-600 text-xs">·</span>
                          <span className="text-gray-500 text-xs">{cat.name_uz}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-700 text-[10px] font-mono">#{cat.slug}</span>
                          <span className="text-gray-700 text-[10px]">·</span>
                          <span className="text-gray-600 text-[10px]">{productCount} mahsulot</span>
                        </div>
                      </div>

                      <ChevronRight size={15} className={`text-gray-700 shrink-0 transition-all ${isActive ? 'text-[#fdc700] rotate-90' : 'group-hover:text-gray-500'}`} />

                      <button
                        onClick={e => { e.stopPropagation(); setCatDeleteId(cat.id) }}
                        className="shrink-0 w-7 h-7 rounded-lg text-gray-700 flex items-center justify-center hover:bg-rose-500/15 hover:text-rose-400 transition-all opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Category form panel */}
          {catPanelOpen && (
            <div className="w-[400px] shrink-0">
              <div className="sticky top-4 bg-[#0d1018] border border-white/8 rounded-2xl overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-white/6">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-[#fdc700]/15 flex items-center justify-center">
                      {catEditing ? <Edit2 size={13} className="text-[#fdc700]" /> : <Plus size={13} className="text-[#fdc700]" />}
                    </div>
                    <span className="text-white text-sm font-bold">{catEditing ? 'Kategoriyani tahrirlash' : 'Yangi kategoriya'}</span>
                  </div>
                  <button onClick={closeCatPanel} className="w-7 h-7 rounded-lg text-gray-600 hover:text-white hover:bg-white/8 flex items-center justify-center transition-all">
                    <X size={15} />
                  </button>
                </div>

                <form onSubmit={saveCat} className="p-5 space-y-6">
                  <div className="space-y-3">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.12em]">Kategoriya nomi *</label>
                    <div className="space-y-2">
                      {[
                        { lang: 'EN', flag: '🇬🇧', key: 'name_en', val: catForm.name_en },
                        { lang: 'RU', flag: '🇷🇺', key: 'name_ru', val: catForm.name_ru },
                        { lang: 'UZ', flag: '🇺🇿', key: 'name_uz', val: catForm.name_uz },
                      ].map(({ lang, flag, key, val }) => (
                        <div key={lang} className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[11px] font-black text-gray-600 tracking-wider select-none w-6 text-center">{lang}</span>
                          <input
                            value={val}
                            onChange={e => cf(key, e.target.value)}
                            placeholder={`${flag}  Kategoriya nomi...`}
                            className="w-full bg-[#0a0c12] border border-white/8 rounded-lg pl-10 pr-4 py-3 text-gray-200 text-sm focus:outline-none focus:border-[#fdc700]/40 focus:bg-[#0d1018] transition-all placeholder:text-gray-700 font-medium"
                            required={lang === 'EN'}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {catEditing && catForm.slug && (
                    <div className="flex items-center gap-2 px-3 py-2 bg-white/4 rounded-lg border border-white/6">
                      <span className="text-gray-600 text-xs">Slug:</span>
                      <span className="text-gray-400 text-xs font-mono">#{catForm.slug}</span>
                    </div>
                  )}

                  <div className="flex gap-3 pt-2 border-t border-white/6">
                    <button
                      type="submit"
                      disabled={catSaving}
                      className="flex-1 py-2.5 rounded-lg bg-[#fdc700] hover:bg-[#f5c000] text-black text-xs font-black uppercase tracking-wider transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {catSaving
                        ? <><div className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" /> Saqlanmoqda...</>
                        : catEditing ? 'Saqlash' : "Qo'shish"
                      }
                    </button>
                    <button type="button" onClick={closeCatPanel} className="px-4 py-2.5 rounded-lg bg-white/6 text-gray-400 text-xs font-bold hover:bg-white/10 hover:text-white transition-all">
                      Bekor
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Confirm modals */}
      {deleteId && (
        <ConfirmDeleteModal
          itemName={deleteRow?.name_en || deleteRow?.name?.en || 'mahsulot'}
          message="Bu mahsulot saytdan butunlay o'chiriladi."
          loading={saving}
          onClose={() => setDeleteId(null)}
          onConfirm={handleDelete}
        />
      )}
      {catDeleteId && (
        <ConfirmDeleteModal
          itemName={catDeleteRow?.name_en || 'kategoriya'}
          message="O'chirishdan oldin bu kategoriyadagi mahsulotlarni boshqa kategoriyaga o'tkazing."
          loading={catSaving}
          onClose={() => setCatDeleteId(null)}
          onConfirm={handleCatDelete}
        />
      )}
    </div>
  )
}
