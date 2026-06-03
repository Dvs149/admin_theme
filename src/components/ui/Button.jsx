import { forwardRef } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '../../utils/cn'

const base = 'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500 disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer'

const variants = {
  primary:   'bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800 shadow-sm',
  secondary: 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600',
  success:   'bg-green-600 text-white hover:bg-green-700 active:bg-green-800 shadow-sm',
  danger:    'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 shadow-sm',
  warning:   'bg-yellow-500 text-white hover:bg-yellow-600 active:bg-yellow-700 shadow-sm',
  outline:   'border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 bg-transparent',
  ghost:     'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 bg-transparent',
  link:      'text-primary-600 dark:text-primary-400 hover:underline bg-transparent p-0 h-auto',
  white:     'bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 shadow-sm',
}

const sizes = {
  xs: 'text-xs px-2.5 py-1.5 h-7',
  sm: 'text-sm px-3 py-1.5 h-8',
  md: 'text-sm px-4 py-2 h-9',
  lg: 'text-base px-5 py-2.5 h-11',
  xl: 'text-base px-6 py-3 h-12',
}

const Button = forwardRef(({
  variant = 'primary',
  size = 'md',
  loading = false,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  children,
  className,
  disabled,
  ...props
}, ref) => (
  <button
    ref={ref}
    disabled={disabled || loading}
    className={cn(base, variants[variant], sizes[size], className)}
    {...props}
  >
    {loading ? <Loader2 size={16} className="animate-spin" /> : LeftIcon ? <LeftIcon size={16} /> : null}
    {children}
    {!loading && RightIcon ? <RightIcon size={16} /> : null}
  </button>
))

Button.displayName = 'Button'
export default Button

export function IconButton({ icon: Icon, size = 'md', variant = 'ghost', className, ...props }) {
  const iconSizes = { xs: 14, sm: 15, md: 16, lg: 18, xl: 20 }
  const btnSizes  = { xs: 'h-7 w-7', sm: 'h-8 w-8', md: 'h-9 w-9', lg: 'h-10 w-10', xl: 'h-11 w-11' }
  return (
    <button className={cn(base, variants[variant], btnSizes[size], 'rounded-lg', className)} {...props}>
      <Icon size={iconSizes[size]} />
    </button>
  )
}
