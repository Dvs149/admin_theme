import { cn } from '../../utils/cn'

export default function Card({ children, className, padding = true, hover = false, ...props }) {
  return (
    <div
      className={cn(
        'card',
        padding && 'p-5',
        hover && 'transition-shadow hover:shadow-elevated cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ title, description, action, className }) {
  return (
    <div className={cn('flex items-center justify-between mb-4', className)}>
      <div>
        {title && <h3 className="font-semibold text-gray-900 dark:text-gray-100">{title}</h3>}
        {description && <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{description}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}

export function StatCard({ title, value, change, changeType = 'up', icon: Icon, iconColor = 'primary', suffix, prefix }) {
  const iconBg = {
    primary: 'bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400',
    success: 'bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400',
    warning: 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-600 dark:text-yellow-400',
    danger:  'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400',
    info:    'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400',
    purple:  'bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400',
  }
  const isPositive = changeType === 'up'

  return (
    <div className="card p-5 hover:shadow-elevated transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-bold mt-1 text-gray-900 dark:text-gray-100">
            {prefix}{value}{suffix}
          </p>
          {change !== undefined && (
            <div className={cn('flex items-center gap-1 mt-2 text-xs font-medium',
              isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            )}>
              <span>{isPositive ? '↑' : '↓'} {Math.abs(change)}%</span>
              <span className="text-gray-400 font-normal">vs last month</span>
            </div>
          )}
        </div>
        {Icon && (
          <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', iconBg[iconColor])}>
            <Icon size={22} />
          </div>
        )}
      </div>
    </div>
  )
}
