'use client'
import { useState, useEffect } from 'react'
import ProductsAdmin from '../../../_legacy/admin/ProductsAdmin'
import { api, notify } from '../../../api/client'
import { LangFields } from '../../../components/ui/LangFields'
import { AccordionSection } from '../../../components/ui/AccordionSection'

export function ProductsAdminFeature() {
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // No settings needed if summary is removed
    setLoading(false)
  }, [])

  if (loading) return <div className="h-full flex items-center justify-center"><div className="w-8 h-8 border-4 border-[#fdc700] border-t-transparent rounded-full animate-spin" /></div>

  return (
    <div className="flex flex-col h-full bg-[#0B0F19] p-5 overflow-y-auto">
      {/* Header */}
      <div className="shrink-0 flex items-center justify-between mb-6">
        <h2 className="text-white font-bold text-xl">Mahsulotlar Sahifasi Boshqaruvi</h2>
      </div>

      <div className="flex-1 space-y-4">
        <ProductsAdmin showTabs={false} />
      </div>
    </div>
  )
}
