import { cn } from '../../utils/cn'
import { getInitials, getAvatarColor } from '../../utils/helpers'

const sizes = { xs: 'w-6 h-6 text-xs', sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-12 h-12 text-base', xl: 'w-16 h-16 text-xl', '2xl': 'w-20 h-20 text-2xl' }
const statusDot = { xs: 'w-1.5 h-1.5 bottom-0 right-0', sm: 'w-2 h-2 bottom-0 right-0', md: 'w-2.5 h-2.5 bottom-0.5 right-0.5', lg: 'w-3 h-3 bottom-0.5 right-0.5', xl: 'w-3.5 h-3.5 bottom-1 right-1' }
const statusColors = { online: 'bg-green-500', offline: 'bg-gray-400', busy: 'bg-red-500', away: 'bg-yellow-500' }

export default function Avatar({ src, name, size = 'md', status, shape = 'circle', className }) {
  const sizeClass = sizes[size]
  const shapeClass = shape === 'circle' ? 'rounded-full' : 'rounded-xl'

  return (
    <div className={cn('relative inline-flex shrink-0', sizeClass, className)}>
      {src ? (
        <img src={src} alt={name} className={cn('w-full h-full object-cover', shapeClass)} />
      ) : (
        <div className={cn('w-full h-full flex items-center justify-center font-semibold text-white', shapeClass, getAvatarColor(name))}>
          {getInitials(name)}
        </div>
      )}
      {status && (
        <span className={cn('absolute border-2 border-white dark:border-gray-800 rounded-full', statusDot[size] || statusDot.md, statusColors[status])} />
      )}
    </div>
  )
}

export function AvatarGroup({ users = [], max = 4, size = 'md' }) {
  const visible = users.slice(0, max)
  const remaining = users.length - max
  const sizeClass = sizes[size]
  const ml = { xs: '-ml-1.5', sm: '-ml-2', md: '-ml-2.5', lg: '-ml-3' }

  return (
    <div className="flex items-center">
      {visible.map((u, i) => (
        <div key={i} className={cn('relative border-2 border-white dark:border-gray-800 rounded-full', i > 0 && (ml[size] || '-ml-2.5'))}>
          <Avatar src={u.avatar} name={u.name} size={size} />
        </div>
      ))}
      {remaining > 0 && (
        <div className={cn('relative flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-semibold border-2 border-white dark:border-gray-800 text-xs', sizeClass, ml[size] || '-ml-2.5')}>
          +{remaining}
        </div>
      )}
    </div>
  )
}
