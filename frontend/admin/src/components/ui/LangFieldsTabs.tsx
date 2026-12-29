import React, { useState } from 'react'

interface LangFieldsTabsProps {
  label?: string
  value: any
  onChange: (v: any) => void
  rows?: number
  placeholder?: string
}

const LANGS = [
  { key: 'uz', label: 'UZ', activeBg: 'bg-emerald-500/10', activeText: 'text-emerald-400', dot: 'bg-emerald-500', border: 'border-emerald-500/40' },
  { key: 'en', label: 'EN', activeBg: 'bg-blue-500/10', activeText: 'text-blue-400', dot: 'bg-blue-500', border: 'border-blue-500/40' },
  { key: 'ru', label: 'RU', activeBg: 'bg-red-500/10', activeText: 'text-red-400', dot: 'bg-red-500', border: 'border-red-500/40' },
] as const

export function LangFieldsTabs({ label, value, onChange, rows = 1, placeholder }: LangFieldsTabsProps) {
  const v = value || {}
  const [activeLang, setActiveLang] = useState<'uz' | 'en' | 'ru'>('uz')
  const lang = LANGS.find(l => l.key === activeLang)!

  const inputBase = `w-full bg-[#050505] border ${lang.border} rounded-b-xl rounded-tr-xl px-4 py-2.5 text-gray-200 text-[13px] focus:outline-none focus:border-opacity-70 transition-all font-medium placeholder:text-gray-600`

  return (
    <div className="space-y-0">
      {label && (
        <label className="block text-[11px] font-black text-[#9CA3AF] uppercase tracking-[0.1em] pl-1 opacity-70 mb-2">
          {label}
        </label>
      )}

      {/* Tabs */}
      <div className="flex">
        {LANGS.map((l, i) => {
          const isActive = activeLang === l.key
          const hasValue = !!(v[l.key])
          return (
            <button
              key={l.key}
              type="button"
              onClick={() => setActiveLang(l.key)}
              className={`relative flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wider transition-all duration-150
                ${i === 0 ? 'rounded-tl-lg' : ''}
                ${i === LANGS.length - 1 ? 'rounded-tr-lg' : ''}
                ${isActive
                  ? `${l.activeBg} ${l.activeText} border border-b-0 ${l.border} z-10`
                  : 'bg-transparent text-gray-600 hover:text-gray-400 border border-transparent border-b-0'
                }
              `}
              style={isActive ? { marginBottom: '-1px' } : {}}
            >
              <span className={`w-1.5 h-1.5 rounded-full transition-colors ${isActive ? l.dot : 'bg-gray-700'}`} />
              {l.label}
              {hasValue && !isActive && (
                <span className={`absolute top-0.5 right-0.5 w-1 h-1 rounded-full ${l.dot} opacity-70`} />
              )}
            </button>
          )
        })}
      </div>

      {/* Input */}
      {rows > 1 ? (
        <textarea
          key={activeLang}
          className={`${inputBase} resize-none`}
          rows={rows}
          value={v[activeLang] ?? ''}
          onChange={e => onChange({ ...v, [activeLang]: e.target.value })}
          placeholder={placeholder || `${lang.label} tilida kiriting...`}
        />
      ) : (
        <input
          key={activeLang}
          className={inputBase}
          value={v[activeLang] ?? ''}
          onChange={e => onChange({ ...v, [activeLang]: e.target.value })}
          placeholder={placeholder || `${lang.label} tilida kiriting...`}
        />
      )}
    </div>
  )
}
