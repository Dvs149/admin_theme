import { forwardRef, useState } from 'react'
import { Eye, EyeOff, AlertCircle, CheckCircle, AlertTriangle, Loader2, X } from 'lucide-react'
import { cn } from '../../utils/cn'

const stateClasses = {
  default: 'border-gray-300 dark:border-gray-600 focus:ring-primary-500',
  error:   'border-red-400 dark:border-red-500 focus:ring-red-400 bg-red-50 dark:bg-red-950/20',
  success: 'border-green-400 dark:border-green-500 focus:ring-green-400 bg-green-50 dark:bg-green-950/20',
  warning: 'border-yellow-400 dark:border-yellow-500 focus:ring-yellow-400 bg-yellow-50 dark:bg-yellow-950/20',
}

export const FormField = ({ label, id, required, error, success, warning, helper, children, counter, maxLength, value }) => (
  <div className="space-y-1.5">
    {label && (
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
    )}
    {children}
    <div className="flex items-center justify-between">
      <div>
        {error   && <p className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1"><AlertCircle size={12} />{error}</p>}
        {warning && !error && <p className="text-xs text-yellow-600 dark:text-yellow-400 flex items-center gap-1"><AlertTriangle size={12} />{warning}</p>}
        {success && !error && !warning && <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1"><CheckCircle size={12} />{success}</p>}
        {helper && !error && !warning && !success && <p className="text-xs text-gray-500 dark:text-gray-400">{helper}</p>}
      </div>
      {counter && maxLength && (
        <span className={cn('text-xs', value?.length > maxLength * 0.9 ? 'text-red-500' : 'text-gray-400')}>
          {value?.length || 0}/{maxLength}
        </span>
      )}
    </div>
  </div>
)

const Input = forwardRef(({
  label, id, required, error, success, warning, helper,
  leftIcon: LeftIcon, rightIcon: RightIcon, type = 'text',
  loading, clearable, onClear, maxLength, counter,
  className, size = 'md', ...props
}, ref) => {
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'
  const inputType = isPassword ? (show ? 'text' : 'password') : type

  const state = error ? 'error' : success ? 'success' : warning ? 'warning' : 'default'
  const sizes = { sm: 'h-8 text-xs px-3', md: 'h-10 text-sm px-3.5', lg: 'h-12 text-base px-4' }

  return (
    <FormField label={label} id={id} required={required} error={error} success={success} warning={warning} helper={helper}
      counter={counter} maxLength={maxLength} value={props.value}>
      <div className="relative">
        {LeftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <LeftIcon size={16} />
          </div>
        )}
        <input
          ref={ref}
          id={id}
          type={inputType}
          maxLength={maxLength}
          disabled={props.disabled || loading}
          className={cn(
            'w-full rounded-lg border bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100',
            'placeholder-gray-400 dark:placeholder-gray-500',
            'focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200',
            'disabled:opacity-60 disabled:cursor-not-allowed disabled:bg-gray-50 dark:disabled:bg-gray-900',
            sizes[size],
            stateClasses[state],
            LeftIcon && 'pl-10',
            (RightIcon || isPassword || clearable || loading) && 'pr-10',
            className
          )}
          {...props}
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-gray-400">
          {loading && <Loader2 size={16} className="animate-spin" />}
          {clearable && props.value && !loading && (
            <button type="button" onClick={onClear} className="hover:text-gray-600 transition-colors">
              <X size={14} />
            </button>
          )}
          {isPassword && !loading && (
            <button type="button" onClick={() => setShow(s => !s)} className="hover:text-gray-600 transition-colors">
              {show ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          )}
          {RightIcon && !isPassword && !loading && !clearable && <RightIcon size={16} />}
          {state === 'error'   && !loading && <AlertCircle  size={16} className="text-red-500"    />}
          {state === 'success' && !loading && <CheckCircle  size={16} className="text-green-500"  />}
          {state === 'warning' && !loading && <AlertTriangle size={16} className="text-yellow-500" />}
        </div>
      </div>
    </FormField>
  )
})

Input.displayName = 'Input'
export default Input

export const Textarea = forwardRef(({ label, id, required, error, success, warning, helper, rows = 4, maxLength, counter, className, ...props }, ref) => {
  const state = error ? 'error' : success ? 'success' : warning ? 'warning' : 'default'
  return (
    <FormField label={label} id={id} required={required} error={error} success={success} warning={warning} helper={helper}
      counter={counter} maxLength={maxLength} value={props.value}>
      <textarea
        ref={ref} id={id} rows={rows} maxLength={maxLength}
        className={cn(
          'w-full rounded-lg border bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100',
          'text-sm px-3.5 py-2.5 placeholder-gray-400 dark:placeholder-gray-500 resize-y',
          'focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200',
          'disabled:opacity-60 disabled:cursor-not-allowed scrollbar-thin',
          stateClasses[state], className
        )}
        {...props}
      />
    </FormField>
  )
})
Textarea.displayName = 'Textarea'
