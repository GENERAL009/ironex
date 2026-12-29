import React from 'react'

interface LangFieldsProps {
  label?: string
  value: any
  onChange: (v: any) => void
  rows?: number
  compact?: boolean
  placeholder?: string
}

export function LangFields({ label, value, onChange, rows = 1, compact = false, placeholder }: LangFieldsProps) {
  const v = value || {}

  const LANG_CONFIG = {
    en: { label: 'EN', color: 'bg-blue-500' },
    ru: { label: 'RU', color: 'bg-red-500' },
    uz: { label: 'UZ', color: 'bg-emerald-500' },
  }

  return (
    <div className={compact ? "space-y-1" : "space-y-2"}>
      {label && (
        <label className="block text-[11px] font-black text-[#9CA3AF] uppercase tracking-[0.1em] pl-1 opacity-70">
          {label}
        </label>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {(['en', 'ru', 'uz'] as const).map(lang => (
          <div key={lang} className="flex flex-col gap-1.5 group">
            <div className="flex items-center gap-2 pl-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${LANG_CONFIG[lang].color} shadow-[0_0_8px_rgba(0,0,0,0.5)]`} />
              <span className="text-[10px] font-bold text-gray-500 group-focus-within:text-white transition-colors uppercase tracking-wider">
                {LANG_CONFIG[lang].label}
              </span>
            </div>

            <div className="relative">
              {rows > 1 ? (
                <textarea
                  className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-3 text-gray-300 text-[13px] focus:outline-none focus:border-[#fdc700]/30 transition-all resize-none min-h-[40px] font-medium placeholder:text-gray-700"
                  rows={rows}
                  value={v[lang] ?? ''}
                  onChange={e => onChange({ ...v, [lang]: e.target.value })}
                  placeholder={placeholder || "Ma'lumot kiriting..."}
                />
              ) : (
                <input
                  className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-2.5 text-gray-300 text-[13px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700"
                  value={v[lang] ?? ''}
                  onChange={e => onChange({ ...v, [lang]: e.target.value })}
                  placeholder={placeholder || "Ma'lumot kiriting..."}
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
