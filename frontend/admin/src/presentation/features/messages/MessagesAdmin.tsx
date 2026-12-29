'use client'

import { useEffect, useState } from 'react'
import {
  Mail, MailOpen, Trash2, Phone, User, X, Clock, Briefcase, Inbox,
} from 'lucide-react'
import { api, notify } from '../../../api/client'
import ConfirmDeleteModal from '../../../components/ConfirmDeleteModal'

// ─── helpers ─────────────────────────────────────────────────────────────────

function Label({ text }: { text: string }) {
  return <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.12em] mb-2">{text}</p>
}

function formatDate(d: string) {
  if (!d) return ''
  const dt = new Date(d)
  return dt.toLocaleDateString('uz-UZ', { day: '2-digit', month: '2-digit', year: 'numeric' }) +
    '  ' + dt.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
}

type MsgType = 'message' | 'app'
interface UnifiedItem {
  id: string
  _type: MsgType
  name: string
  email: string
  phone?: string
  subject?: string   // contacts only
  position?: string  // apps only
  message: string
  is_read: boolean
  created_at: string
}

const TABS = [
  { id: 'all',      label: 'Barchasi',  icon: Inbox },
  { id: 'message',  label: 'Xabarlar',  icon: Mail },
  { id: 'app',      label: 'Arizalar',  icon: Briefcase },
]

// ─── main ─────────────────────────────────────────────────────────────────────

export function MessagesAdminFeature() {
  const [tab, setTab] = useState<'all' | MsgType>('all')
  const [items, setItems] = useState<UnifiedItem[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<UnifiedItem | null>(null)
  const [toDelete, setToDelete] = useState<UnifiedItem | null>(null)

  const load = async () => {
    setLoading(true)
    try {
      const [msgs, apps] = await Promise.all([
        api.get<any[]>('/contacts'),
        api.get<any[]>('/applications'),
      ])
      const unified: UnifiedItem[] = [
        ...(Array.isArray(msgs) ? msgs : []).map(m => ({ ...m, _type: 'message' as MsgType })),
        ...(Array.isArray(apps) ? apps : []).map(a => ({ ...a, _type: 'app' as MsgType })),
      ].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      setItems(unified)
    } catch { notify.error("Yuklab bo'lmadi") }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const visible = tab === 'all' ? items : items.filter(i => i._type === tab)
  const unreadMsg = items.filter(i => i._type === 'message' && !i.is_read).length
  const unreadApp = items.filter(i => i._type === 'app' && !i.is_read).length
  const unreadAll = unreadMsg + unreadApp

  const openItem = async (item: UnifiedItem) => {
    setSelected(item)
    if (!item.is_read) {
      const ep = item._type === 'message' ? `/contacts/${item.id}/read` : `/applications/${item.id}/read`
      try {
        await api.patch(ep)
        setItems(p => p.map(x => x.id === item.id && x._type === item._type ? { ...x, is_read: true } : x))
        setSelected(p => p ? { ...p, is_read: true } : p)
      } catch { /* silent */ }
    }
  }

  const deleteItem = async () => {
    if (!toDelete) return
    const ep = toDelete._type === 'message' ? `/contacts/${toDelete.id}` : `/applications/${toDelete.id}`
    try {
      await api.delete(ep)
      setItems(p => p.filter(x => !(x.id === toDelete.id && x._type === toDelete._type)))
      if (selected?.id === toDelete.id && selected?._type === toDelete._type) setSelected(null)
      setToDelete(null)
      notify.success("O'chirildi")
    } catch { notify.error('Xatolik') }
  }

  const tabCount = (id: string) => {
    if (id === 'all') return unreadAll > 0 ? unreadAll : items.length
    const filtered = items.filter(i => i._type === id)
    const unread = filtered.filter(i => !i.is_read).length
    return unread > 0 ? unread : filtered.length
  }

  const hasUnread = (id: string) => {
    if (id === 'all') return unreadAll > 0
    return items.filter(i => i._type === id && !i.is_read).length > 0
  }

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-80 gap-3">
      <div className="w-7 h-7 border-[3px] border-[#fdc700] border-t-transparent rounded-full animate-spin" />
      <span className="text-gray-700 text-xs uppercase tracking-widest">Yuklanmoqda</span>
    </div>
  )

  return (
    <div className="flex gap-5 min-h-full">

      {/* ── Left nav ── */}
      <nav className="w-44 shrink-0 pt-1 space-y-0.5">
        <p className="text-[9px] font-black text-gray-700 uppercase tracking-widest px-3 pb-2">Kiruvchi xabarlar</p>
        {TABS.map(t => {
          const Icon = t.icon
          const on = tab === t.id
          const cnt = tabCount(t.id)
          const urgent = hasUnread(t.id)
          return (
            <button key={t.id} onClick={() => { setTab(t.id as any); setSelected(null) }}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all ${
                on ? 'bg-[#fdc700]/10 border border-[#fdc700]/20 text-white' : 'text-gray-500 hover:text-gray-300 hover:bg-white/4'
              }`}>
              <Icon size={14} className={on ? 'text-[#fdc700]' : 'text-gray-600'} />
              <span className="text-sm font-semibold flex-1">{t.label}</span>
              <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-md ${
                urgent ? 'bg-[#fdc700] text-black'
                : on ? 'bg-[#fdc700]/20 text-[#fdc700]' : 'bg-white/6 text-gray-600'
              }`}>{cnt}</span>
            </button>
          )
        })}
      </nav>

      {/* ── Main content ── */}
      <div className="flex-1 min-w-0 flex gap-4">

        {/* List panel */}
        <div className={`bg-[#0d1018] border border-white/8 rounded-2xl flex flex-col overflow-hidden transition-all ${selected ? 'w-80 shrink-0' : 'flex-1'}`}>
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/6 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#fdc700]/10 flex items-center justify-center">
                {(() => { const Icon = TABS.find(t => t.id === tab)!.icon; return <Icon size={15} className="text-[#fdc700]" /> })()}
              </div>
              <div>
                <h2 className="text-white font-bold text-sm">{TABS.find(t => t.id === tab)!.label}</h2>
                <p className="text-[11px] text-gray-600">
                  {visible.length} ta
                  {(tab === 'all' ? unreadAll : items.filter(i => i._type === tab && !i.is_read).length) > 0
                    ? `, ${tab === 'all' ? unreadAll : items.filter(i => i._type === tab && !i.is_read).length} yangi` : ''}
                </p>
              </div>
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto">
            {visible.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 gap-3">
                <Inbox size={26} className="text-gray-700" />
                <p className="text-gray-600 text-sm">Xabarlar yo'q</p>
              </div>
            ) : (
              <div className="divide-y divide-white/4">
                {visible.map(item => (
                  <button key={`${item._type}-${item.id}`} onClick={() => openItem(item)}
                    className={`w-full text-left px-5 py-4 hover:bg-white/3 transition-all group ${
                      selected?.id === item.id && selected?._type === item._type ? 'bg-[#fdc700]/5 border-l-2 border-[#fdc700]' : ''
                    }`}>
                    <div className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${item.is_read ? 'bg-white/10' : 'bg-[#fdc700]'}`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-0.5">
                          <p className={`text-sm truncate ${item.is_read ? 'text-gray-400 font-medium' : 'text-white font-bold'}`}>
                            {item.name}
                          </p>
                          <div className="flex items-center gap-1 shrink-0">
                            <span className={`text-[9px] font-black px-1.5 py-0.5 rounded uppercase tracking-wide ${
                              item._type === 'app'
                                ? 'bg-[#fdc700]/12 text-[#fdc700]/80'
                                : 'bg-white/8 text-gray-500'
                            }`}>
                              {item._type === 'app' ? 'Ariza' : 'Xabar'}
                            </span>
                            <button onClick={e => { e.stopPropagation(); setToDelete(item) }}
                              className="w-6 h-6 rounded-lg text-gray-700 hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                              <Trash2 size={11} />
                            </button>
                          </div>
                        </div>
                        {item._type === 'app'
                          ? <p className="text-[#fdc700]/70 text-xs font-semibold truncate">{item.position}</p>
                          : <p className="text-gray-500 text-xs truncate">{item.subject || '(Mavzusiz)'}</p>
                        }
                        <p className="text-gray-700 text-[11px] mt-0.5">{formatDate(item.created_at)}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="flex-1 bg-[#0d1018] border border-white/8 rounded-2xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/6 shrink-0">
              <div className="flex items-center gap-2">
                {selected.is_read
                  ? <MailOpen size={15} className="text-gray-600" />
                  : <Mail size={15} className="text-[#fdc700]" />}
                <span className="text-white font-bold text-sm truncate">
                  {selected._type === 'app' ? selected.position : (selected.subject || '(Mavzusiz)')}
                </span>
                {!selected.is_read && (
                  <span className="text-[10px] font-black px-2 py-0.5 rounded bg-[#fdc700]/15 text-[#fdc700] uppercase">Yangi</span>
                )}
              </div>
              <div className="flex gap-2">
                <button onClick={() => setToDelete(selected)}
                  className="w-7 h-7 rounded-lg text-gray-600 hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center transition-all">
                  <Trash2 size={13} />
                </button>
                <button onClick={() => setSelected(null)}
                  className="w-7 h-7 rounded-lg text-gray-600 hover:text-white hover:bg-white/8 flex items-center justify-center transition-all">
                  <X size={13} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {/* Sender card */}
              <div className="flex items-start gap-4 p-4 bg-[#0a0c12] rounded-xl border border-white/6">
                <div className="w-10 h-10 rounded-full bg-[#fdc700]/10 flex items-center justify-center shrink-0">
                  <User size={16} className="text-[#fdc700]" />
                </div>
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-white font-bold text-sm">{selected.name}</p>
                    <span className={`text-[9px] font-black px-1.5 py-0.5 rounded uppercase tracking-wide ${
                      selected._type === 'app'
                        ? 'bg-[#fdc700]/12 text-[#fdc700]/80'
                        : 'bg-white/8 text-gray-500'
                    }`}>
                      {selected._type === 'app' ? 'Ish arizasi' : 'Kontakt xabari'}
                    </span>
                  </div>
                  {selected._type === 'app' && selected.position && (
                    <p className="text-[#fdc700]/80 text-xs font-semibold">{selected.position}</p>
                  )}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-gray-500 text-xs">
                      <Mail size={11} />
                      <a href={`mailto:${selected.email}`} className="hover:text-[#fdc700] transition-colors">{selected.email}</a>
                    </div>
                    {selected.phone && (
                      <div className="flex items-center gap-2 text-gray-500 text-xs">
                        <Phone size={11} />
                        <a href={`tel:${selected.phone}`} className="hover:text-[#fdc700] transition-colors">{selected.phone}</a>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-gray-600 text-xs">
                      <Clock size={11} />
                      <span>{formatDate(selected.created_at)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Message body */}
              <div>
                <Label text="Xabar" />
                <div className="p-4 bg-[#0a0c12] rounded-xl border border-white/6 text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
                  {selected.message || <span className="text-gray-600 italic">Xabar yo'q</span>}
                </div>
              </div>

              {/* Reply */}
              <a href={`mailto:${selected.email}?subject=Re: ${selected._type === 'app' ? selected.position : (selected.subject || '')}`}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#fdc700]/10 border border-[#fdc700]/20 text-[#fdc700] text-xs font-black uppercase tracking-wider hover:bg-[#fdc700]/15 transition-all">
                <Mail size={13} /> Javob yozish
              </a>
            </div>
          </div>
        )}
      </div>

      {toDelete && (
        <ConfirmDeleteModal
          itemName={`"${toDelete.name}" ${toDelete._type === 'app' ? 'arizasini' : 'xabarini'}`}
          loading={false}
          onClose={() => setToDelete(null)}
          onConfirm={deleteItem}
        />
      )}
    </div>
  )
}
