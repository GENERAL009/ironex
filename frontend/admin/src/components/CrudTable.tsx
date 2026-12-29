import { Pencil, Trash2, Plus, Eye, EyeOff } from 'lucide-react'

interface Column {
  key: string
  label: string
  render?: (row: any) => React.ReactNode
}

interface CrudTableProps {
  columns: Column[]
  rows: any[]
  loading: boolean
  error?: string
  onAdd: () => void
  onEdit?: (row: any) => void
  onDelete: (row: any) => void
  onToggleActive?: (row: any) => void
  addLabel?: string
  hideAdd?: boolean
  customActions?: (row: any) => React.ReactNode
}

export default function CrudTable({
  columns, rows, loading, error, onAdd, onEdit, onDelete, onToggleActive, 
  addLabel = 'Add New', hideAdd = false, customActions,
}: CrudTableProps) {
  const card = { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }
  const muted = '#99A1AF'

  return (
    <div>
      {!hideAdd && (
        <div className="flex justify-end mb-4">
          <button
            onClick={onAdd}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-black"
            style={{ background: 'linear-gradient(90deg, #FDC700, #F0B100)' }}
          >
            <Plus size={16} /> {addLabel}
          </button>
        </div>
      )}

      {!!error && !loading && (
        <div
          className="mb-6 rounded-xl px-4 py-4 text-sm flex items-center gap-3 border-l-4"
          style={{
            background: 'rgba(239,68,68,0.08)',
            borderColor: '#EF4444',
            color: '#FCA5A5',
          }}
        >
          <div className="shrink-0 w-5 h-5 rounded-full bg-[#EF4444] text-black flex items-center justify-center font-bold text-[10px]">!</div>
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center py-16" style={{ color: muted }}>Loading…</div>
      ) : rows.length === 0 ? (
        <div className="text-center py-16 rounded-xl" style={{ ...card, color: muted }}>
          No records found. Click "{addLabel}" to create one.
        </div>
      ) : (
        <div className="rounded-xl overflow-hidden" style={card}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                {columns.map(col => (
                  <th key={col.key} className="text-left px-4 py-3 font-medium" style={{ color: muted }}>
                    {col.label}
                  </th>
                ))}
                <th className="text-right px-4 py-3 font-medium" style={{ color: muted }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={row.id || i}
                  style={{ borderBottom: i < rows.length - 1 ? '1px solid rgba(255,255,255,0.05)' : undefined }}
                >
                  {columns.map(col => (
                    <td key={col.key} className="px-4 py-3 text-white">
                      {col.render ? col.render(row) : (
                        <span className="truncate block max-w-xs">{row[col.key] ?? '—'}</span>
                      )}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      {customActions && customActions(row)}
                      {onToggleActive && (
                        <button
                          onClick={() => onToggleActive(row)}
                          title={row.is_active ? 'Deactivate' : 'Activate'}
                          className="p-1.5 rounded-lg transition-colors"
                          style={{ color: row.is_active ? '#10B981' : muted }}
                        >
                          {row.is_active ? <Eye size={15} /> : <EyeOff size={15} />}
                        </button>
                      )}
                      {onEdit && (
                        <button
                          onClick={() => onEdit(row)}
                          className="p-1.5 rounded-lg transition-colors"
                          style={{ color: '#FDC700' }}
                        >
                          <Pencil size={15} />
                        </button>
                      )}
                      <button
                        onClick={() => onDelete(row)}
                        className="p-1.5 rounded-lg transition-colors"
                        style={{ color: '#EF4444' }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
