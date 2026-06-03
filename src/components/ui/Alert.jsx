import { AlertCircle, AlertTriangle, CheckCircle, Info, X } from 'lucide-react'
import { cn } from '../../utils/cn'

const variants = {
  info:    { icon: Info,          bg: 'bg-blue-50 dark:bg-blue-950/30',   border: 'border-blue-200 dark:border-blue-800',   text: 'text-blue-800 dark:text-blue-200',   icon_: 'text-blue-500' },
  success: { icon: CheckCircle,   bg: 'bg-green-50 dark:bg-green-950/30', border: 'border-green-200 dark:border-green-800', text: 'text-green-800 dark:text-green-200', icon_: 'text-green-500' },
  warning: { icon: AlertTriangle, bg: 'bg-yellow-50 dark:bg-yellow-950/30',border: 'border-yellow-200 dark:border-yellow-800',text: 'text-yellow-800 dark:text-yellow-200',icon_: 'text-yellow-500' },
  error:   { icon: AlertCircle,   bg: 'bg-red-50 dark:bg-red-950/30',     border: 'border-red-200 dark:border-red-800',     text: 'text-red-800 dark:text-red-200',     icon_: 'text-red-500' },
}

export default function Alert({ variant = 'info', title, children, onClose, className }) {
  const { icon: Icon, bg, border, text, icon_ } = variants[variant]
  return (
    <div className={cn('flex gap-3 p-4 rounded-xl border', bg, border, text, className)}>
      <Icon size={18} className={cn('shrink-0 mt-0.5', icon_)} />
      <div className="flex-1 min-w-0">
        {title && <p className="font-semibold text-sm mb-0.5">{title}</p>}
        <div className="text-sm opacity-90">{children}</div>
      </div>
      {onClose && (
        <button onClick={onClose} className="shrink-0 opacity-60 hover:opacity-100 transition-opacity">
          <X size={14} />
        </button>
      )}
    </div>
  )
}
