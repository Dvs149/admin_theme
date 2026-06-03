import { forwardRef, useState, useRef, useEffect } from 'react'
import { ChevronDown, Check, X, Search } from 'lucide-react'
import { FormField } from './Input'
import { cn } from '../../utils/cn'

export const Select = forwardRef(({ label, id, required, error, success, warning, helper, options = [], placeholder = 'Select…', className, ...props }, ref) => {
  const state = error ? 'error' : success ? 'success' : warning ? 'warning' : 'default'
  const borders = {
    default: 'border-gray-300 dark:border-gray-600 focus:ring-primary-500',
    error:   'border-red-400 dark:border-red-500 focus:ring-red-400',
    success: 'border-green-400 dark:border-green-500 focus:ring-green-400',
    warning: 'border-yellow-400 dark:border-yellow-500 focus:ring-yellow-400',
  }
  return (
    <FormField label={label} id={id} required={required} error={error} success={success} warning={warning} helper={helper}>
      <div className="relative">
        <select
          ref={ref} id={id}
          className={cn(
            'w-full h-10 pl-3.5 pr-9 rounded-lg border text-sm appearance-none',
            'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100',
            'focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200',
            'disabled:opacity-60 disabled:cursor-not-allowed',
            borders[state], className
          )}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map(o => (
            <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>
          ))}
        </select>
        <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>
    </FormField>
  )
})
Select.displayName = 'Select'

export function MultiSelect({ label, id, required, error, helper, options = [], value = [], onChange, placeholder = 'Select options…' }) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const filtered = options.filter(o => (o.label ?? o).toLowerCase().includes(search.toLowerCase()))
  const toggle = (v) => onChange(value.includes(v) ? value.filter(x => x !== v) : [...value, v])
  const remove = (v, e) => { e.stopPropagation(); toggle(v) }
  const getLabel = (v) => (options.find(o => (o.value ?? o) === v)?.label ?? v)

  return (
    <FormField label={label} id={id} required={required} error={error} helper={helper}>
      <div ref={ref} className="relative">
        <div
          onClick={() => setOpen(o => !o)}
          className={cn(
            'min-h-10 w-full px-3 py-1.5 rounded-lg border text-sm cursor-pointer',
            'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600',
            'flex flex-wrap gap-1 items-center',
            open && 'ring-2 ring-primary-500 border-transparent'
          )}
        >
          {value.length === 0 && <span className="text-gray-400">{placeholder}</span>}
          {value.map(v => (
            <span key={v} className="inline-flex items-center gap-1 bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 text-xs rounded-md px-2 py-0.5">
              {getLabel(v)}
              <X size={10} onClick={(e) => remove(v, e)} className="cursor-pointer hover:text-primary-900" />
            </span>
          ))}
          <ChevronDown size={14} className={cn('ml-auto text-gray-400 transition-transform', open && 'rotate-180')} />
        </div>
        {open && (
          <div className="absolute z-50 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-elevated overflow-hidden">
            <div className="p-2 border-b border-gray-100 dark:border-gray-700">
              <div className="relative">
                <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search…"
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-md border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-1 focus:ring-primary-500"
                />
              </div>
            </div>
            <div className="max-h-48 overflow-y-auto scrollbar-thin">
              {filtered.length === 0 && <p className="text-sm text-gray-500 text-center py-4">No options found</p>}
              {filtered.map(o => {
                const v = o.value ?? o
                const selected = value.includes(v)
                return (
                  <div key={v} onClick={() => toggle(v)}
                    className={cn('flex items-center gap-2 px-3 py-2 text-sm cursor-pointer',
                      selected ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                               : 'hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                    )}>
                    <div className={cn('w-4 h-4 rounded border-2 flex items-center justify-center transition-colors',
                      selected ? 'bg-primary-600 border-primary-600' : 'border-gray-300 dark:border-gray-600')}>
                      {selected && <Check size={10} className="text-white" />}
                    </div>
                    {o.label ?? o}
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </FormField>
  )
}
