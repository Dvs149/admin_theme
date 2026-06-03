import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X, AlertTriangle, CheckCircle, XCircle, Info } from 'lucide-react'
import Button from './Button'
import { cn } from '../../utils/cn'

const SIZES = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
  full: 'max-w-[95vw]',
}

export default function Modal({ open, onClose, title, children, footer, size = 'md', className, closeOnOverlay = true }) {
  const contentRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handler = (e) => e.key === 'Escape' && onClose?.()
    document.addEventListener('keydown', handler)
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', handler) }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm animate-fade-in"
        onClick={closeOnOverlay ? onClose : undefined}
      />
      <div ref={contentRef}
        className={cn('relative w-full bg-white dark:bg-gray-800 rounded-2xl shadow-2xl animate-slide-up overflow-hidden', SIZES[size], className)}>
        {title !== undefined && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-700">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-lg">{title}</h3>
            <button onClick={onClose} className="p-1 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <X size={18} />
            </button>
          </div>
        )}
        <div className={cn('overflow-y-auto max-h-[calc(85vh-130px)] scrollbar-thin', !title && 'pt-6', 'px-6 py-5')}>
          {children}
        </div>
        {footer && (
          <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-end gap-3">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  )
}

export function ConfirmModal({ open, onClose, onConfirm, title = 'Are you sure?', message, type = 'danger', confirmText = 'Confirm', cancelText = 'Cancel', loading }) {
  const icons = { danger: XCircle, warning: AlertTriangle, success: CheckCircle, info: Info }
  const colors = {
    danger:  'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30',
    warning: 'text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/30',
    success: 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30',
    info:    'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30',
  }
  const btnVariants = { danger: 'danger', warning: 'warning', success: 'success', info: 'primary' }
  const Icon = icons[type]

  return (
    <Modal open={open} onClose={onClose} size="sm">
      <div className="text-center space-y-4 py-2">
        <div className={cn('w-16 h-16 rounded-full flex items-center justify-center mx-auto', colors[type])}>
          <Icon size={32} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
          {message && <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{message}</p>}
        </div>
        <div className="flex gap-3 justify-center">
          <Button variant="outline" onClick={onClose} disabled={loading}>{cancelText}</Button>
          <Button variant={btnVariants[type]} onClick={onConfirm} loading={loading}>{confirmText}</Button>
        </div>
      </div>
    </Modal>
  )
}

export function Drawer({ open, onClose, title, children, position = 'right', size = 'md' }) {
  const widths = { sm: 'w-72', md: 'w-96', lg: 'w-[32rem]' }
  const transforms = {
    right:  { closed: 'translate-x-full', open: 'translate-x-0' },
    left:   { closed: '-translate-x-full', open: 'translate-x-0' },
    bottom: { closed: 'translate-y-full', open: 'translate-y-0' },
  }

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const handler = (e) => e.key === 'Escape' && onClose?.()
    document.addEventListener('keydown', handler)
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', handler) }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[1000] flex">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className={cn(
        'absolute bg-white dark:bg-gray-800 shadow-2xl flex flex-col transition-transform duration-300',
        position === 'right'  && `right-0 top-0 bottom-0 ${widths[size]}`,
        position === 'left'   && `left-0 top-0 bottom-0 ${widths[size]}`,
        position === 'bottom' && 'bottom-0 left-0 right-0 rounded-t-2xl max-h-[80vh]',
      )}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
          <button onClick={onClose} className="p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <X size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-thin p-5">{children}</div>
      </div>
    </div>,
    document.body
  )
}
