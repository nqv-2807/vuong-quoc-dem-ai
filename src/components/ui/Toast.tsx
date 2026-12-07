import { useStore } from '../../store/useStore'
import { cn } from '../../lib/utils'
import { CheckCircle, XCircle, Info, X } from 'lucide-react'

const icons = {
  success: <CheckCircle className="w-4 h-4 text-green-600" />,
  error:   <XCircle    className="w-4 h-4 text-red-500" />,
  info:    <Info       className="w-4 h-4 text-blue-500" />,
}

const bg = {
  success: 'border-green-200 bg-green-50',
  error:   'border-red-200   bg-red-50',
  info:    'border-blue-200  bg-blue-50',
}

export function ToastContainer() {
  const { toasts, removeToast } = useStore()

  return (
    <div className="fixed top-4 right-4 z-[200] flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            'flex items-center gap-3 px-4 py-3 rounded-xl border shadow-card',
            'pointer-events-auto animate-in slide-in-from-right-4 duration-200',
            'min-w-[260px] max-w-[360px]',
            bg[t.type],
          )}
        >
          {icons[t.type]}
          <span className="flex-1 text-sm text-brand-800">{t.message}</span>
          <button
            onClick={() => removeToast(t.id)}
            className="text-brand-400 hover:text-brand-700 transition-colors"
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  )
}
