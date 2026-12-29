'use client'

import { useState } from 'react'
import AboutPageAdmin from '../../../_legacy/admin/AboutPageAdmin'

const TABS = [
  { key: 'general', label: 'Umumiy ma\'lumotlar' },
  { key: 'strategic_goals', label: 'Strategic Goals' },
  { key: 'journey', label: 'Yutuqlar tarixi' },
  { key: 'values', label: 'Qadriyatlar' },
]

export function AboutPageAdminFeature() {
  const [activeTab, setActiveTab] = useState('general')

  return (
    <div className="flex flex-col h-full bg-[#0B0F19] p-5 overflow-y-auto">
      {/* Header / Tabs */}
      <div className="shrink-0 flex items-center justify-between mb-6">
        <div className="flex bg-[#111827] p-1 rounded-lg border border-[#374151]">
          {TABS.map(t => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`px-4 py-1.5 rounded-md text-[13px] font-bold transition-all ${
                activeTab === t.key 
                ? 'bg-[#fdc700] text-black shadow-md' 
                : 'text-gray-500 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1">
        <AboutPageAdmin view={activeTab as any} showTabs={false} />
      </div>
    </div>
  )
}
