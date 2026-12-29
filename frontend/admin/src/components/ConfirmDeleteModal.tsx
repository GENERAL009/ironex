import { AlertTriangle, Trash2 } from 'lucide-react'
import Modal from './Modal'

interface ConfirmDeleteModalProps {
  title?: string
  message: string
  itemName: string
  loading: boolean
  onClose: () => void
  onConfirm: () => void
}

export default function ConfirmDeleteModal({
  title = 'Confirm Delete',
  message,
  itemName,
  loading,
  onClose,
  onConfirm,
}: ConfirmDeleteModalProps) {
  return (
    <Modal title={title} onClose={onClose}>
      <div className="flex flex-col items-center gap-4 py-2">


        {/* Content Area */}
        <div className="self-stretch text-center space-y-2 px-2">
          <h3 className="text-white text-lg font-normal leading-6">
            Haqiqatan ham <span className="font-bold underline decoration-red-500/30">“{itemName}”</span> o‘chirmoqchimisiz?
          </h3>
          <p className="text-gray-300 text-sm font-normal leading-6">
            “{itemName}” o‘chirishni tasdiqlaysizmi? Amal qaytarib bo‘lmaydi.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="self-stretch inline-flex justify-center items-center gap-3 mt-2">
          <button
            onClick={onClose}
            className="flex-1 h-10 px-4 bg-white/5 rounded-[10px] outline outline-1 outline-offset-[-1px] outline-white/10 flex justify-center items-center gap-2 text-white text-sm font-normal leading-5 hover:bg-white/10 transition-all active:scale-95"
          >
            Bekor qilish
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 h-10 px-4 bg-red-500 rounded-[10px] flex justify-center items-center gap-2 text-white text-sm font-bold leading-5 hover:bg-red-600 transition-all active:scale-95 disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              "O‘chirish"
            )}
          </button>
        </div>
      </div>
    </Modal>
  )
}
