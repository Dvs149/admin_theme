import { useState, useRef, useEffect } from 'react'
import { Check, ChevronRight } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function Dropdown({ trigger, items = [], align = 'left', width = 'w-48' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative inline-block">
      <div onClick={() => setOpen(o => !o)}>{trigger}</div>
      {open && (
        <div className={cn(
          'absolute z-50 mt-1.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-elevated py-1 animate-fade-in',
          width,
          align === 'right' ? 'right-0' : align === 'center' ? 'left-1/2 -translate-x-1/2' : 'left-0'
        )}>
          {items.map((item, i) => {
            if (item.type === 'divider') return <div key={i} className="my-1 border-t border-gray-100 dark:border-gray-700" />
            if (item.type === 'header') return <p key={i} className="px-3 py-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wide">{item.label}</p>
            const Icon = item.icon
            return (
              <button
                key={i}
                onClick={() => { item.onClick?.(); setOpen(false) }}
                disabled={item.disabled}
                className={cn(
                  'w-full flex items-center gap-2.5 px-3 py-2 text-sm transition-colors rounded-lg mx-1',
                  item.danger ? 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30'
                              : 'text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700',
                  item.disabled && 'opacity-50 cursor-not-allowed',
                  'w-[calc(100%-8px)]'
                )}
              >
                {Icon && <Icon size={15} className={item.danger ? 'text-red-500' : 'text-gray-400'} />}
                <span className="flex-1 text-left">{item.label}</span>
                {item.checked && <Check size={14} className="text-primary-600" />}
                {item.shortcut && <kbd className="text-xs text-gray-400 font-mono">{item.shortcut}</kbd>}
                {item.submenu && <ChevronRight size={14} className="text-gray-400" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
