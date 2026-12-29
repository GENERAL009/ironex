import { useEffect, useState } from 'react'
import { api, getErrorMessage, notify } from '../../api/client'
import CrudTable from '../../components/CrudTable'
import Modal, { Field } from '../../components/Modal'
import { MailOpen, Eye, AlertTriangle, Trash2 } from 'lucide-react'

export default function ApplicationsAdmin() {
  const [rows, setRows] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modal, setModal] = useState<'view' | 'delete' | null>(null)
  const [selected, setSelected] = useState<any>(null)
  const [saving, setSaving] = useState(false)

  const load = () => {
    setLoading(true)
    api.get<any[]>('/applications')
      .then(data => {
        setRows(Array.isArray(data) ? data : [])
        setError('')
      })
      .catch(err => {
        setRows([])
        setError(getErrorMessage(err, 'Failed to load applications.'))
      })
      .finally(() => setLoading(false))
  }
  useEffect(load, [])

  const markRead = async (id: string) => {
    try {
      await api.patch(`/applications/${id}/read`)
      load()
      notify.info('Marked as read')
    } catch (err) {
      notify.error(getErrorMessage(err, 'Failed to mark as read'))
    }
  }

  const handleDelete = async () => {
    if (!selected) return
    setSaving(true)
    try {
      await api.delete(`/applications/${selected.id}`)
      setModal(null)
      load()
      notify.success('Application deleted')
    } catch (err) {
      notify.error(getErrorMessage(err, 'Delete failed'))
    } finally {
      setSaving(false)
    }
  }

  const columns = [
    { key: 'name', label: 'Applicant' },
    { key: 'position', label: 'Position', render: (r: any) => <span className="text-[#FDC700] font-medium">{r.position}</span> },
    { key: 'email', label: 'Email' },
    { key: 'created_at', label: 'Date', render: (r: any) => new Date(r.created_at).toLocaleDateString() },
    { 
      key: 'is_read', 
      label: 'Status', 
      render: (r: any) => (
        <span className={r.is_read ? 'text-gray-500' : 'text-[#FDC700] font-bold'}>
          {r.is_read ? 'Read' : 'New'}
        </span>
      ) 
    },
  ]

  const actions = (row: any) => (
    <div className="flex gap-2">
      <button 
        onClick={() => { setSelected(row); setModal('view') }}
        className="p-2 text-blue-400 hover:bg-blue-400/10 rounded-lg transition-colors"
        title="View Details"
      >
        <Eye size={16} />
      </button>
      {!row.is_read && (
        <button 
          onClick={() => markRead(row.id)}
          className="p-2 text-emerald-400 hover:bg-emerald-400/10 rounded-lg transition-colors"
          title="Mark as Read"
        >
          <MailOpen size={16} />
        </button>
      )}
    </div>
  )

  return (
    <>
      <CrudTable 
        columns={columns} 
        rows={rows} 
        loading={loading} 
        error={error}
        onDelete={(row) => { setSelected(row); setModal('delete') }}
        customActions={actions}
      />

      {modal === 'view' && selected && (
        <Modal title="Application Details" onClose={() => {
          if (!selected.is_read) markRead(selected.id)
          setModal(null)
        }}>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <span className="text-[#9CA3AF] text-[10px] font-bold uppercase tracking-wider pl-1">Applicant Name</span>
                <div className="bg-[#111827] border border-[#374151] rounded-md px-3 py-2 text-white text-[12px] font-medium">{selected.name}</div>
              </div>
              <div className="space-y-1.5">
                <span className="text-[#9CA3AF] text-[10px] font-bold uppercase tracking-wider pl-1">Position Applied</span>
                <div className="bg-[#111827] border border-[#fdc700]/30 rounded-md px-3 py-2 text-[#fdc700] text-[12px] font-bold uppercase tracking-wider">{selected.position}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <span className="text-[#9CA3AF] text-[10px] font-bold uppercase tracking-wider pl-1">Email Address</span>
                <div className="bg-[#111827] border border-[#374151] rounded-md px-3 py-2 text-white text-[12px] font-medium">{selected.email}</div>
              </div>
              <div className="space-y-1.5">
                <span className="text-[#9CA3AF] text-[10px] font-bold uppercase tracking-wider pl-1">Phone Number</span>
                <div className="bg-[#111827] border border-[#374151] rounded-md px-3 py-2 text-white text-[12px] font-medium">{selected.phone || 'N/A'}</div>
              </div>
            </div>
            <div className="space-y-1.5">
              <span className="text-[#9CA3AF] text-[10px] font-bold uppercase tracking-wider pl-1">Date Received</span>
              <div className="bg-[#111827] border border-[#374151] rounded-md px-3 py-2 text-white text-[12px] font-medium">{new Date(selected.created_at || Date.now()).toLocaleString()}</div>
            </div>
            <div className="space-y-1.5">
              <span className="text-[#9CA3AF] text-[10px] font-bold uppercase tracking-wider pl-1">Message / Cover Letter</span>
              <div className="bg-[#111827] border border-[#374151] rounded-md px-3 py-2 text-white text-[12px] min-h-[120px] whitespace-pre-wrap leading-relaxed font-medium">{selected.message}</div>
            </div>
            <div className="pt-4 border-t border-white/5">
              <button onClick={() => setModal(null)} className="w-full py-2.5 rounded-md bg-white/5 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider transition-all">Close Details</button>
            </div>
          </div>
        </Modal>
      )}

      {modal === 'delete' && selected && (
        <Modal title="Confirm Delete" onClose={() => setModal(null)}>
          <div className="text-center py-4">
            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="text-red-500" size={32} />
            </div>
            <h3 className="text-white text-lg font-semibold mb-2">Are you sure?</h3>
            <p className="text-gray-400 text-sm mb-8">
              This action cannot be undone. You are about to delete the application from <span className="text-white font-medium">"{selected.name}"</span>.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => setModal(null)} className="py-3 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium transition-all">Cancel</button>
              <button
                onClick={handleDelete}
                disabled={saving}
                className="py-3 rounded-lg bg-red-500 hover:bg-red-600 text-white font-bold transition-all flex items-center justify-center gap-2"
              >
                {saving ? 'Deleting...' : <><Trash2 size={18} /> Delete Now</>}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  )
}
