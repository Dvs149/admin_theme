import { cn } from '../../utils/cn'

const colors = {
  primary: 'bg-primary-600',
  success: 'bg-green-500',
  warning: 'bg-yellow-500',
  danger:  'bg-red-500',
  info:    'bg-blue-500',
  purple:  'bg-purple-500',
}

export default function Progress({ value = 0, max = 100, color = 'primary', size = 'md', label, showValue, striped, animated, className }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  const heights = { xs: 'h-1', sm: 'h-1.5', md: 'h-2', lg: 'h-3', xl: 'h-4' }

  return (
    <div className={cn('space-y-1', className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-sm">
          {label && <span className="text-gray-600 dark:text-gray-400">{label}</span>}
          {showValue && <span className="font-semibold text-gray-900 dark:text-gray-100">{Math.round(pct)}%</span>}
        </div>
      )}
      <div className={cn('w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden', heights[size])}>
        <div
          role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}
          className={cn(
            'h-full rounded-full transition-all duration-500',
            colors[color],
            striped && 'bg-stripes',
            animated && 'animate-pulse-slow'
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

export function CircularProgress({ value = 0, size = 80, strokeWidth = 8, color = 'primary', children }) {
  const r = (size - strokeWidth) / 2
  const circ = 2 * Math.PI * r
  const offset = circ - (value / 100) * circ
  const colorMap = { primary: '#6366f1', success: '#22c55e', warning: '#eab308', danger: '#ef4444', info: '#3b82f6' }

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size/2} cy={size/2} r={r} fill="none" strokeWidth={strokeWidth} className="stroke-gray-200 dark:stroke-gray-700" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" strokeWidth={strokeWidth}
          stroke={colorMap[color]} strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={offset}
          className="transition-all duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-gray-900 dark:text-gray-100">
        {children ?? `${Math.round(value)}%`}
      </div>
    </div>
  )
}
