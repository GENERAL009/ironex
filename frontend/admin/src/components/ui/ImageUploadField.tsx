import React, { useRef, useState } from 'react'
import { Plus, Image as ImageIcon, Upload, X, Trash2 } from 'lucide-react'
import { uploadMedia } from '../../infrastructure/http/ApiClient'
import { notify } from '../../api/client'
import { getImageUrl } from '../../shared/utils/imageUrl'

export function ImageUploadField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const url = await uploadMedia(file)
      onChange(url)
      notify.success("Rasm yuklandi")
    } catch (err: any) {
      notify.error(err.message || "Xatolik yuz berdi")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-[11px] font-black text-[#9CA3AF] uppercase tracking-[0.1em] pl-1 opacity-70">
        {label}
      </label>
      
      <div className="flex flex-col sm:flex-row gap-4 items-start bg-[#111827]/20 p-3 rounded-2xl border border-white/5 group transition-all hover:border-white/10">
        <div 
          className="relative w-full sm:w-32 h-24 rounded-xl overflow-hidden bg-[#111827] border border-[#374151] group/img shrink-0 bg-cover bg-center cursor-pointer shadow-lg transition-transform hover:scale-[1.02]"
          style={{ backgroundImage: value ? `url(${getImageUrl(value)})` : 'none' }}
          onClick={() => fileRef.current?.click()}
        >
          {!value && (
              <span className="text-[9px] uppercase font-black tracking-widest text-[#374151]">No Media</span>
          )}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                 <span className="text-[10px] font-black uppercase">Yuklash</span>
          </div>
        </div>

        <div className="flex-1 w-full flex flex-col gap-3">
          <div className="relative">
            <input 
              className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-2 text-gray-300 text-[12px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700" 
              value={value || ''} 
              onChange={e => onChange(e.target.value)} 
              placeholder="Paste image URL here..." 
            />
          </div>
          
          <div className="flex items-center gap-2">
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
            <button 
              type="button" 
              disabled={uploading} 
              onClick={() => fileRef.current?.click()} 
              className="flex-1 px-4 py-2 bg-white/5 border border-white/5 rounded-xl text-white text-[11px] font-bold hover:bg-white/10 hover:border-white/10 transition-all flex items-center justify-center gap-2"
            >

              {uploading ? 'Yuklanmoqda...' : 'Kompyuterdan tanlash'}
            </button>
            
            {value && (
              <button 
                type="button" 
                onClick={() => onChange('')} 
                className="p-2.5 bg-rose-500/10 border border-rose-500/10 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all shadow-lg"
                title="Tozalash"
              >
                <span className="text-[10px] font-bold uppercase">Tozalash</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function LinkIcon({ size, className }: { size: number; className?: string }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  )
}
