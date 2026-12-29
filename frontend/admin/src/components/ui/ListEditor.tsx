import React from 'react'
import { Plus, Trash2 } from 'lucide-react'

export function ListEditor({ value, onChange, addLabel, itemLabel = "Value" }: { value: any[]; onChange: (v: any[]) => void; addLabel: string; itemLabel?: string }) {
  const items = Array.isArray(value) ? value : []
  const upd = (idx: number, field: string, val: any) => { const newItems = [...items]; newItems[idx] = { ...newItems[idx], [field]: val }; onChange(newItems) }
  const remove = (idx: number) => onChange(items.filter((_, i) => i !== idx))
  
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
        <p className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-widest opacity-60">{itemLabel} RO'YXATI</p>
        <button onClick={() => onChange([...items, { value: '', label: { en: '', ru: '', uz: '' } }])} className="px-3 py-1.5 rounded-md bg-[#fdc700]/10 border border-[#fdc700]/20 hover:bg-[#fdc700]/20 text-[#fdc700] text-[11px] font-bold flex items-center gap-2 transition-all">
          <Plus size={12} strokeWidth={3} /> {addLabel}
        </button>
      </div>

      <div className="space-y-4">
        {items.map((item, idx) => (
          <div key={idx} className="group bg-[#111827] rounded-xl border border-white/5 hover:border-[#fdc700]/30 transition-all p-4 relative">
            <div className="flex flex-col gap-4">
              {/* Top Row: Main Value (Prominent) */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2 px-1">
                  <span className="text-[10px] uppercase font-bold text-[#fdc700] tracking-wider opacity-80">Asosiy Qiymat</span>
                  <div className="h-[1px] flex-1 bg-[#fdc700]/10" />
                </div>
                <input 
                  className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-3 text-[#fdc700] text-[15px] font-bold focus:outline-none focus:border-[#fdc700]/50 transition-all placeholder:text-gray-800 shadow-inner" 
                  value={item.value || ''} 
                  onChange={e => upd(idx, 'value', e.target.value)} 
                  placeholder="Masalan: +998 77 123 45 67 yoki Manzil..." 
                />
              </div>

              {/* Bottom Row: Translations */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {(['en', 'ru', 'uz'] as const).map(lang => (
                  <div key={lang} className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-1.5 px-1">
                      <span className={`w-1.5 h-1.5 rounded-full ${lang === 'en' ? 'bg-blue-500' : lang === 'ru' ? 'bg-red-500' : 'bg-green-500'}`} />
                      <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">
                        {lang === 'uz' ? "O'zbekcha" : lang === 'ru' ? "Русский" : "English"}
                      </span>
                    </div>
                    <input
                      className="w-full bg-black/40 border border-white/5 hover:border-white/10 rounded-lg px-3 py-2 text-gray-400 text-[12px] focus:outline-none focus:border-white/20 transition-all font-medium placeholder:text-gray-800"
                      placeholder={`${lang.toUpperCase()} label`}
                      value={item.label?.[lang] || ''}
                      onChange={e => {
                        const lbl = { ...(item.label || {}) }
                        lbl[lang] = e.target.value
                        upd(idx, 'label', lbl)
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Delete Button (Floating on hover) */}
            <button 
              onClick={() => remove(idx)} 
              className="absolute -right-2 -top-2 w-8 h-8 flex items-center justify-center rounded-full bg-[#1F2937] text-gray-500 hover:bg-red-500 hover:text-white transition-all border border-white/10 shadow-xl opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100"
              title="O'chirish"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
