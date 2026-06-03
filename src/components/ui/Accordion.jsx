import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../utils/cn'

export function AccordionItem({ title, children, icon: Icon, defaultOpen = false, badge }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-4 py-3.5 text-left bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
      >
        <span className="flex items-center gap-2.5 font-medium text-sm text-gray-800 dark:text-gray-200">
          {Icon && <Icon size={16} className="text-gray-500" />}
          {title}
          {badge && <span className="text-xs bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 px-2 py-0.5 rounded-full">{badge}</span>}
        </span>
        <ChevronDown size={16} className={cn('text-gray-400 transition-transform duration-200', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="px-4 py-3.5 border-t border-gray-100 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-400 animate-fade-in">
          {children}
        </div>
      )}
    </div>
  )
}

export default function Accordion({ items = [] }) {
  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <AccordionItem key={i} {...item} />
      ))}
    </div>
  )
}
