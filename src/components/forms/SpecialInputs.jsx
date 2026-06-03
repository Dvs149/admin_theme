import { useState, useRef, useCallback } from 'react'
import { Star, Upload, X, Image, File, Plus, Minus } from 'lucide-react'
import { FormField } from '../ui/Input'
import { cn } from '../../utils/cn'

// ─── OTP Input ────────────────────────────────────────────────────────────────
export function OTPInput({ length = 6, value = '', onChange, label, error, helper }) {
  const inputs = useRef([])
  const digits = value.split('').concat(Array(length).fill('')).slice(0, length)

  const update = (i, v) => {
    const next = [...digits]
    next[i] = v.slice(-1)
    onChange?.(next.join(''))
    if (v && i < length - 1) inputs.current[i + 1]?.focus()
  }

  const handleKey = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) inputs.current[i - 1]?.focus()
    if (e.key === 'ArrowLeft' && i > 0) inputs.current[i - 1]?.focus()
    if (e.key === 'ArrowRight' && i < length - 1) inputs.current[i + 1]?.focus()
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length)
    onChange?.(text.padEnd(length, '').slice(0, length))
    inputs.current[Math.min(text.length, length - 1)]?.focus()
  }

  return (
    <FormField label={label} error={error} helper={helper}>
      <div className="flex items-center gap-2">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={el => inputs.current[i] = el}
            type="text" inputMode="numeric" maxLength={1}
            value={d}
            onChange={e => update(i, e.target.value)}
            onKeyDown={e => handleKey(i, e)}
            onPaste={handlePaste}
            className={cn(
              'w-11 h-12 text-center text-lg font-bold rounded-xl border transition-all duration-200',
              'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100',
              'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
              error ? 'border-red-400' : d ? 'border-primary-400 bg-primary-50 dark:bg-primary-950/20' : 'border-gray-300 dark:border-gray-600'
            )}
          />
        ))}
      </div>
    </FormField>
  )
}

// ─── Rating Input ─────────────────────────────────────────────────────────────
export function RatingInput({ value = 0, onChange, max = 5, label, size = 'md', readonly }) {
  const [hover, setHover] = useState(null)
  const sizes = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8', xl: 'w-10 h-10' }

  return (
    <FormField label={label}>
      <div className="flex items-center gap-1">
        {Array.from({ length: max }, (_, i) => i + 1).map(star => (
          <button key={star} type="button" disabled={readonly}
            onClick={() => onChange?.(star)}
            onMouseEnter={() => !readonly && setHover(star)}
            onMouseLeave={() => !readonly && setHover(null)}
            className={cn('transition-all duration-100', readonly ? 'cursor-default' : 'hover:scale-110')}>
            <Star
              className={cn(sizes[size], 'transition-colors',
                star <= (hover ?? value) ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 dark:fill-gray-700 text-gray-300 dark:text-gray-600'
              )}
            />
          </button>
        ))}
        {value > 0 && <span className="ml-2 text-sm font-medium text-gray-600 dark:text-gray-400">{value}/{max}</span>}
      </div>
    </FormField>
  )
}

// ─── Range Slider ─────────────────────────────────────────────────────────────
export function RangeSlider({ value = 50, onChange, min = 0, max = 100, step = 1, label, showValue, color = 'primary' }) {
  const colors = { primary: 'accent-primary-600', success: 'accent-green-500', warning: 'accent-yellow-500', danger: 'accent-red-500' }
  const pct = ((value - min) / (max - min)) * 100

  return (
    <FormField label={label}>
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <input
            type="range" min={min} max={max} step={step} value={value}
            onChange={e => onChange?.(+e.target.value)}
            className={cn('w-full h-2 rounded-full appearance-none cursor-pointer bg-gray-200 dark:bg-gray-700', colors[color])}
            style={{ background: `linear-gradient(to right, #6366f1 ${pct}%, rgb(229,231,235) ${pct}%)` }}
          />
        </div>
        {showValue && (
          <span className="w-12 text-right text-sm font-semibold text-gray-700 dark:text-gray-200">{value}{max <= 100 && '%'}</span>
        )}
      </div>
    </FormField>
  )
}

// ─── Tags Input ───────────────────────────────────────────────────────────────
export function TagsInput({ value = [], onChange, label, placeholder = 'Add tag…', error, helper, suggestions = [] }) {
  const [input, setInput] = useState('')
  const [focused, setFocused] = useState(false)

  const addTag = (tag) => {
    const t = tag.trim()
    if (t && !value.includes(t)) onChange?.([...value, t])
    setInput('')
  }

  const removeTag = (tag) => onChange?.(value.filter(t => t !== tag))

  const handleKey = (e) => {
    if ((e.key === 'Enter' || e.key === ',') && input.trim()) {
      e.preventDefault()
      addTag(input)
    } else if (e.key === 'Backspace' && !input && value.length > 0) {
      removeTag(value[value.length - 1])
    }
  }

  const filteredSuggestions = suggestions.filter(s => s.toLowerCase().includes(input.toLowerCase()) && !value.includes(s))

  return (
    <FormField label={label} error={error} helper={helper}>
      <div className={cn(
        'min-h-10 w-full px-2 py-1.5 rounded-lg border bg-white dark:bg-gray-800 flex flex-wrap gap-1.5 items-center transition-all',
        focused ? 'ring-2 ring-primary-500 border-transparent' : 'border-gray-300 dark:border-gray-600'
      )}>
        {value.map(tag => (
          <span key={tag} className="inline-flex items-center gap-1 bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 text-xs rounded-md px-2 py-1">
            {tag}
            <button type="button" onClick={() => removeTag(tag)} className="hover:text-primary-900 dark:hover:text-primary-100"><X size={10} /></button>
          </span>
        ))}
        <input
          value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKey}
          onFocus={() => setFocused(true)} onBlur={() => { setFocused(false); if (input.trim()) addTag(input) }}
          placeholder={value.length === 0 ? placeholder : ''}
          className="flex-1 min-w-[80px] bg-transparent text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none"
        />
      </div>
      {focused && filteredSuggestions.length > 0 && (
        <div className="mt-1 flex flex-wrap gap-1">
          {filteredSuggestions.slice(0, 8).map(s => (
            <button key={s} type="button" onMouseDown={() => addTag(s)}
              className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-md hover:bg-primary-100 dark:hover:bg-primary-900/40 hover:text-primary-700 transition-colors">
              {s}
            </button>
          ))}
        </div>
      )}
    </FormField>
  )
}

// ─── File Upload ──────────────────────────────────────────────────────────────
export function FileUpload({ label, accept, multiple, onChange, helper, error, maxSizeMB = 10 }) {
  const [files, setFiles] = useState([])
  const [dragOver, setDragOver] = useState(false)
  const inputRef = useRef(null)

  const handleFiles = useCallback((newFiles) => {
    const arr = Array.from(newFiles).filter(f => f.size <= maxSizeMB * 1024 * 1024)
    const merged = multiple ? [...files, ...arr] : arr
    setFiles(merged)
    onChange?.(merged)
  }, [files, multiple, maxSizeMB, onChange])

  const removeFile = (i) => {
    const next = files.filter((_, idx) => idx !== i)
    setFiles(next)
    onChange?.(next)
  }

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  return (
    <FormField label={label} error={error} helper={helper}>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFiles(e.dataTransfer.files) }}
        onClick={() => inputRef.current?.click()}
        className={cn(
          'relative flex flex-col items-center justify-center gap-2 p-8 rounded-xl border-2 border-dashed cursor-pointer transition-all duration-200',
          dragOver ? 'border-primary-400 bg-primary-50 dark:bg-primary-950/20' : 'border-gray-300 dark:border-gray-600 hover:border-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800'
        )}>
        <div className={cn('w-12 h-12 rounded-full flex items-center justify-center', dragOver ? 'bg-primary-100 dark:bg-primary-900/40' : 'bg-gray-100 dark:bg-gray-700')}>
          <Upload size={22} className={cn(dragOver ? 'text-primary-600' : 'text-gray-400')} />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
            <span className="text-primary-600 dark:text-primary-400">Click to upload</span> or drag & drop
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            {accept || 'PNG, JPG, PDF, DOC'} up to {maxSizeMB}MB {multiple && '(multiple)'}
          </p>
        </div>
        <input ref={inputRef} type="file" accept={accept} multiple={multiple} className="hidden"
          onChange={e => handleFiles(e.target.files)} />
      </div>
      {files.length > 0 && (
        <div className="mt-3 space-y-2">
          {files.map((file, i) => (
            <div key={i} className="flex items-center gap-3 p-2.5 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center">
                {file.type.startsWith('image/') ? <Image size={14} className="text-primary-600" /> : <File size={14} className="text-primary-600" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-800 dark:text-gray-200 truncate">{file.name}</p>
                <p className="text-xs text-gray-400">{formatSize(file.size)}</p>
              </div>
              <button type="button" onClick={(e) => { e.stopPropagation(); removeFile(i) }} className="text-gray-400 hover:text-red-500 transition-colors">
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </FormField>
  )
}

// ─── Color Picker ─────────────────────────────────────────────────────────────
export function ColorPicker({ value = '#6366f1', onChange, label, presets }) {
  const defaultPresets = ['#6366f1','#8b5cf6','#ec4899','#ef4444','#f59e0b','#22c55e','#3b82f6','#14b8a6','#f97316','#06b6d4','#0ea5e9','#64748b']
  const colors = presets || defaultPresets

  return (
    <FormField label={label}>
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl border-2 border-gray-200 dark:border-gray-700 shadow-sm" style={{ backgroundColor: value }} />
          <input type="color" value={value} onChange={e => onChange?.(e.target.value)}
            className="w-10 h-10 rounded-lg border border-gray-300 dark:border-gray-600 cursor-pointer p-0.5 bg-transparent" />
          <input
            type="text" value={value} onChange={e => onChange?.(e.target.value)}
            className="w-28 h-10 px-3 text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-mono focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {colors.map(c => (
            <button key={c} type="button" onClick={() => onChange?.(c)}
              className={cn('w-7 h-7 rounded-lg transition-all hover:scale-110 shadow-sm', value === c && 'ring-2 ring-offset-2 ring-gray-800 dark:ring-white scale-110')}
              style={{ backgroundColor: c }} />
          ))}
        </div>
      </div>
    </FormField>
  )
}

// ─── Number Stepper ───────────────────────────────────────────────────────────
export function NumberStepper({ value = 0, onChange, min, max, step = 1, label }) {
  const dec = () => onChange?.(min !== undefined ? Math.max(min, value - step) : value - step)
  const inc = () => onChange?.(max !== undefined ? Math.min(max, value + step) : value + step)

  return (
    <FormField label={label}>
      <div className="flex items-center">
        <button type="button" onClick={dec} disabled={min !== undefined && value <= min}
          className="h-10 w-10 rounded-l-lg border border-r-0 border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center">
          <Minus size={14} />
        </button>
        <input type="number" value={value} onChange={e => onChange?.(+e.target.value)} min={min} max={max}
          className="h-10 w-20 text-center border-y border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm font-semibold text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:z-10" />
        <button type="button" onClick={inc} disabled={max !== undefined && value >= max}
          className="h-10 w-10 rounded-r-lg border border-l-0 border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center">
          <Plus size={14} />
        </button>
      </div>
    </FormField>
  )
}
