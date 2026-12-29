import { useEffect, useRef, useState } from 'react'
import { api, uploadMedia } from '../../infrastructure/http/ApiClient'
import { notify } from '../../api/client'
import ConfirmDeleteModal from '../../components/ConfirmDeleteModal'
import { Edit2, Trash2, Plus, X, UploadCloud, Save, ImageIcon, CheckCircle, ChevronDown } from 'lucide-react'

import { getImageUrl } from '../../shared/utils/imageUrl'

const EMPTY = { 
  src: '', title: '', category: 'Factory', description: '', 
  is_active: true, order_index: 0 
}

const CATEGORIES = ['Factory', 'Projects', 'Machine', 'Team', 'Other']

export default function GalleryAdmin() {
  const [rows, setRows] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [mode, setMode] = useState<'add' | 'edit'>('add')
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [form, setForm] = useState<any>(EMPTY)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const load = () => {
    setLoading(true)
    api.get<any[]>('/gallery')
      .then(data => {
        setRows(Array.isArray(data) ? data : [])
        setError('')
      })
      .catch(err => {
        setRows([])
        setError(err.message || 'Failed to load gallery assets.')
      })
      .finally(() => setLoading(false))
  }
  useEffect(load, [])

  const openEdit = (row: any) => {
    setForm({ ...row })
    setMode('edit')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleFileUpload = async (file: File) => {
    setUploading(true)
    try {
      const url = await uploadMedia(file)
      f('src', url)
      notify.success('Asset uploaded successfully')
    } catch (err: any) {
      notify.error(err.message || 'Asset upload failed')
    } finally {
      setUploading(false)
    }
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true)
    try {
      if (mode === 'add') await api.post('/gallery', form)
      else await api.put(`/gallery/${form.id}`, form)
      setForm(EMPTY); setMode('add'); load()
      notify.success(mode === 'add' ? 'Added to gallery' : 'Gallery asset updated')
    } catch (err: any) {
      notify.error(err.message || 'Save operation failed')
    } finally { setSaving(false) }
  }

  const handleDelete = async () => {
    if (!form || !form.id) return
    setSaving(true)
    try {
      await api.delete(`/gallery/${form.id}`)
      setShowDeleteModal(false); setForm(EMPTY); setMode('add'); load()
      notify.success('Asset removed from gallery')
    } catch (err: any) {
      notify.error(err.message || 'Deletion failed')
    } finally { setSaving(false) }
  }

  const f = (key: string, val: any) => setForm((p: any) => ({ ...p, [key]: val }))

  return (
    <div className="space-y-10 pb-20">
      {/* ============ ENTRY FORM SECTION ============ */}
      <section className="overflow-hidden">
        <div className="p-2">
          <div className="mb-8 flex justify-between items-start">
            <div>
              <h2 className="text-white text-2xl font-semibold mb-1">
                {mode === 'add' ? 'Add New Gallery Item' : 'Edit Gallery Asset'}
              </h2>
              <p className="text-gray-500 text-sm">Industrial visual portfolio management</p>
            </div>
            {mode === 'edit' && (
              <button 
                onClick={() => { setForm(EMPTY); setMode('add') }}
                className="px-4 py-2 bg-white/5 text-gray-400 rounded-xl text-xs font-bold hover:bg-white/10 border border-white/10 transition-all flex items-center gap-2"
              >
                Bekor qilish
              </button>
            )}
          </div>

          <form onSubmit={save} className="bg-[#111827]/30 border border-[#374151] rounded-xl p-6 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-[#9CA3AF] text-[11px] font-bold uppercase tracking-wider pl-1">Title *</label>
                  <input 
                    required 
                    value={form.title} 
                    onChange={e => f('title', e.target.value)}
                    placeholder="e.g. Modern Metal Staircase"
                    className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-2 text-gray-300 text-[12px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-[#9CA3AF] text-[11px] font-bold uppercase tracking-wider pl-1">Description</label>
                  <textarea 
                    value={form.description} 
                    onChange={e => f('description', e.target.value)}
                    placeholder="Brief description..."
                    rows={4}
                    className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-2 text-gray-300 text-[12px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700 resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-[#9CA3AF] text-[11px] font-bold uppercase tracking-wider pl-1">Category</label>
                  <input 
                    value={form.category} 
                    onChange={e => f('category', e.target.value)}
                    placeholder="Industrial, Factory, Metalwork..."
                    className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-2 text-gray-300 text-[12px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700"
                  />
                </div>
              </div>

              {/* Gallery Image Upload Section */}
              <div className="space-y-4">
                <label className="block text-[#9CA3AF] text-[11px] font-bold uppercase tracking-wider pl-1">Image Asset *</label>
                <div 
                  onClick={() => fileRef.current?.click()}
                  className={`h-24 border-2 border-dashed rounded-xl flex items-center justify-center transition-all ${uploading ? 'opacity-50 pointer-events-none' : 'border-[#FDC700]/30 hover:border-[#FDC700] bg-[#FDC700]/5 group cursor-pointer'}`}
                >
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => { const fl = e.target.files?.[0]; if (fl) handleFileUpload(fl) }} />
                  <div className="flex items-center gap-3">
                    <p className="text-[#FDC700] text-sm font-bold uppercase tracking-tight">Rasm yuklash</p>
                  </div>
                </div>

                <div className="relative">
                  <input 
                    value={form.src || ''} 
                    onChange={e => f('src', e.target.value)}
                    placeholder="Or paste image URL: https://example.com/image.jpg"
                    className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-2 text-gray-300 text-[12px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700"
                  />
                  {form.src && (
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded border border-white/10 overflow-hidden shadow-sm">
                      <img src={getImageUrl(form.src)} alt="" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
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
              <button 
                type="submit" 
                disabled={saving || uploading}
                className="px-10 py-2.5 rounded-md bg-gradient-to-r from-[#FDC700] to-[#F0B100] text-black font-bold text-xs uppercase tracking-wider shadow-xl active:scale-95 disabled:opacity-50 flex items-center gap-2 transition-all"
              >
                {saving ? 'Processing...' : (mode === 'add' ? 'Publish Item' : 'Confirm Updates')}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* ============ LIST SECTION ============ */}
      <section>
        <div className="flex items-center justify-between mb-8 px-2">
          <h2 className="text-white text-2xl font-bold">Existing Gallery</h2>
          <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-gray-400 uppercase tracking-widest font-bold">
            {rows.length} Total items
          </div>
        </div>

        {loading ? (
          <div className="py-24 text-center space-y-4">
            <div className="w-10 h-10 border-4 border-[#FDC700] border-t-transparent rounded-full animate-spin mx-auto shadow-lg shadow-[#FDC700]/20" />
            <p className="text-gray-500 animate-pulse">Syncing visual registry...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {rows.map((item) => (
              <div 
                key={item.id}
                className="group bg-[#121621] p-6 rounded-2xl border border-white/5 hover:border-[#FDC700]/30 transition-all flex flex-col md:flex-row gap-8 relative overflow-hidden"
              >
                <div className="absolute top-6 right-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    <button 
                      onClick={() => openEdit(item)}
                      className="w-8 h-8 rounded-lg bg-black/50 backdrop-blur-md text-white flex items-center justify-center hover:bg-[#fdc700] hover:text-black transition-all shadow-xl" 
                      title="Tahrirlash"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button 
                      onClick={() => { setForm(item); setShowDeleteModal(true) }}
                      className="w-8 h-8 rounded-lg bg-black/50 backdrop-blur-md text-white flex items-center justify-center hover:bg-rose-500 transition-all shadow-xl" 
                      title="O'chirish"
                    >
                      <Trash2 size={14} />
                    </button>
                </div>

                <div className="w-full md:w-56 h-44 rounded-2xl overflow-hidden shrink-0 border border-white/10 bg-black/30 group-hover:border-[#FDC700]/20 transition-all">
                  <img src={getImageUrl(item.src) || 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?q=80&w=400'} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                
                <div className="flex-1 min-w-0 pr-12">
                   <h3 className="text-white text-xl font-bold mb-1 group-hover:text-[#FDC700] transition-colors">
                     {item.title || 'Untitled Project'}
                   </h3>
                   <p className="text-[#FCC800]/80 text-[10px] font-black uppercase tracking-[0.25em] mb-4">
                     {item.category || 'Portfolio entry'}
                   </p>
                   <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-6">
                     {item.description || 'No description available'}
                   </p>
                </div>
              </div>
            ))}

            {rows.length === 0 && (
              <div className="text-center py-20 bg-[#121621] rounded-2xl border border-dashed border-white/5">
                <p className="text-gray-500">The gallery registry is currently empty.</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <ConfirmDeleteModal
          itemName={form.title || 'this asset'}
          message="Removing this item will permanently delete it from the website gallery section."
          loading={saving}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  )
}
