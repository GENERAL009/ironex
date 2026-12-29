import { X } from 'lucide-react'

interface ModalProps {
  title: string
  onClose: () => void
  children: React.ReactNode
}

export default function Modal({ title, onClose, children }: ModalProps) {
  return (
    <div
      className="fixed inset-0 z-[100000] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(20px)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl p-8 relative shadow-[0_0_100px_rgba(253,199,0,0.15)] animate-in fade-in zoom-in duration-500 border border-[#fdc700]/20"
        style={{ background: '#0B0F19' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
          <h2 className="text-[#fdc700] text-xl font-black uppercase tracking-[0.2em]">{title}</h2>
          <button 
            onClick={onClose} 
            className="px-3 py-1.5 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all active:scale-95 text-[10px] font-bold uppercase"
          >
            Yopish
          </button>
        </div>
        <div className="text-white">
          {children}
        </div>
      </div>
    </div>
  )
}

interface FieldProps {
  label: string
  children: React.ReactNode
}

export function Field({ label, children }: FieldProps) {
  return (
    <div className="mb-5 space-y-2">
      <label className="block text-[11px] font-black text-[#9CA3AF] uppercase tracking-[0.1em] pl-1 opacity-70">
        {label}
      </label>
      {children}
    </div>
  )
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export function FInput(props: InputProps) {
  return (
    <input
      {...props}
      className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-3 text-gray-300 text-[13px] focus:outline-none focus:border-[#fdc700]/30 transition-all font-medium placeholder:text-gray-700 shadow-inner"
    />
  )
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export function FTextarea(props: TextareaProps) {
  return (
    <textarea
      {...props}
      rows={props.rows || 3}
      className="w-full bg-[#050505] border border-white/10 hover:border-white/20 rounded-xl px-4 py-3 text-gray-300 text-[13px] focus:outline-none focus:border-[#fdc700]/30 transition-all resize-none font-medium placeholder:text-gray-700 shadow-inner"
    />
  )
}
