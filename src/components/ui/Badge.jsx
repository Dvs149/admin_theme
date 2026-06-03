import { cn } from '../../utils/cn'

const variants = {
  default:   'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300',
  primary:   'bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300',
  success:   'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300',
  danger:    'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300',
  warning:   'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300',
  info:      'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
  outline:   'border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 bg-transparent',
  purple:    'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300',
  pink:      'bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-300',
}
const sizes = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-xs px-2.5 py-1',
  lg: 'text-sm px-3 py-1',
}

export default function Badge({ variant = 'default', size = 'md', dot, children, className }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 font-medium rounded-full', variants[variant], sizes[size], className)}>
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full', {
        'bg-gray-500':    variant === 'default',
        'bg-primary-500': variant === 'primary',
        'bg-green-500':   variant === 'success',
        'bg-red-500':     variant === 'danger',
        'bg-yellow-500':  variant === 'warning',
        'bg-blue-500':    variant === 'info',
        'bg-purple-500':  variant === 'purple',
        'bg-pink-500':    variant === 'pink',
      })} />}
      {children}
    </span>
  )
}

export function StatusBadge({ status }) {
  const map = {
    active:   { variant: 'success', label: 'Active' },
    inactive: { variant: 'default', label: 'Inactive' },
    pending:  { variant: 'warning', label: 'Pending' },
    banned:   { variant: 'danger',  label: 'Banned' },
    verified: { variant: 'primary', label: 'Verified' },
    draft:    { variant: 'default', label: 'Draft' },
    published:{ variant: 'success', label: 'Published' },
    cancelled:{ variant: 'danger',  label: 'Cancelled' },
    completed:{ variant: 'success', label: 'Completed' },
    processing:{ variant: 'info',   label: 'Processing' },
    shipped:  { variant: 'purple',  label: 'Shipped' },
  }
  const cfg = map[status] || { variant: 'default', label: status }
  return <Badge variant={cfg.variant} dot>{cfg.label}</Badge>
}
