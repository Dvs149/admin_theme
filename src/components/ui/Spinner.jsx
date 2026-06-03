import { cn } from '../../utils/cn'

export default function Spinner({ size = 'md', color = 'primary', className }) {
  const sizes = { xs: 'w-3 h-3 border', sm: 'w-4 h-4 border-2', md: 'w-6 h-6 border-2', lg: 'w-8 h-8 border-[3px]', xl: 'w-12 h-12 border-4' }
  const colors = {
    primary: 'border-primary-200 dark:border-primary-800 border-t-primary-600 dark:border-t-primary-400',
    white:   'border-white/30 border-t-white',
    gray:    'border-gray-200 dark:border-gray-700 border-t-gray-600 dark:border-t-gray-300',
  }
  return (
    <div className={cn('rounded-full animate-spin', sizes[size], colors[color], className)} role="status" aria-label="Loading" />
  )
}

export function PageLoader({ message = 'Loading…' }) {
  return (
    <div className="fixed inset-0 z-[9998] flex flex-col items-center justify-center bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm">
      <div className="text-center space-y-4">
        <Spinner size="xl" />
        <p className="text-sm font-medium text-gray-600 dark:text-gray-400 animate-pulse">{message}</p>
      </div>
    </div>
  )
}

export function ButtonLoader() {
  return <Spinner size="sm" color="white" />
}
