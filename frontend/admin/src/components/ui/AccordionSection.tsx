import React from 'react'
import { ChevronDown } from 'lucide-react'

interface AccordionSectionProps {
  id: string
  title: string
  children: React.ReactNode
  saveKey?: string
  expandedSection: string | null
  setExpandedSection: (id: string | null) => void
  savingSections?: Record<string, boolean>
  saveSection?: (key: string) => Promise<void>
  onOpen?: () => void
}

export const AccordionSection = ({ 
  id, 
  title, 
  children, 
  saveKey,
  expandedSection,
  setExpandedSection,
  savingSections = {},
  saveSection,
  onOpen
}: AccordionSectionProps) => {
  const isExpanded = expandedSection === id
  const isSaving = saveKey ? savingSections[saveKey] : false

  return (
    <div className={`border rounded-xl overflow-hidden ${
      isExpanded ? 'bg-[#111827]/40 border-[#fdc700]/30 shadow-2xl' : 'bg-[#111827]/10 border-white/5 hover:border-white/10'
    }`}>
      <div 
        onClick={() => {
          if (!isExpanded && onOpen) onOpen();
          setExpandedSection(isExpanded ? null : id);
        }}
        className="flex items-center justify-between p-4 cursor-pointer group"
      >
        <div className="flex items-center gap-3">
          <h3 className={`font-bold text-[14px] ${isExpanded ? 'text-white' : 'text-gray-400'}`}>{title}</h3>
        </div>
        <div className="flex items-center gap-4">
          <ChevronDown 
            size={18} 
            className={`transition-transform duration-300 ${isExpanded ? 'rotate-180 text-[#fdc700]' : 'text-gray-600'}`} 
          />
        </div>
      </div>
      <div className={`${isExpanded ? 'block p-4 pt-0 border-t border-white/5' : 'hidden'}`}>
        <div className="space-y-6 py-4">
          {children}
          
          {saveKey && saveSection && (
            <div className="flex justify-end pt-4 border-t border-white/5">
              <button 
                onClick={(e) => { e.stopPropagation(); saveSection(saveKey); }} 
                disabled={isSaving} 
                className="flex items-center gap-2 px-6 py-2 bg-[#fdc700] text-black font-black text-[12px] uppercase rounded-lg hover:opacity-90 active:scale-95 disabled:opacity-50 shadow-lg tracking-wider"
              >
                {isSaving ? <div className="w-3 h-3 border-2 border-black/30 border-t-black animate-spin rounded-full" /> : null} 
                Saqlash
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
