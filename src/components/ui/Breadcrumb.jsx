import { Link, useLocation } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function Breadcrumb({ items = [], className }) {
  const { pathname } = useLocation()
  const homeHref = pathname.startsWith('/v4') ? '/v4'
    : pathname.startsWith('/v3') ? '/v3'
    : pathname.startsWith('/v2') ? '/v2'
    : '/'

  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center gap-1 text-sm', className)}>
      <Link to={homeHref} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
        <Home size={14} />
      </Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1">
          <ChevronRight size={14} className="text-gray-300 dark:text-gray-600" />
          {i === items.length - 1 || !item.href ? (
            <span className={cn(i === items.length - 1 ? 'text-gray-700 dark:text-gray-200 font-medium' : 'text-gray-400')}>
              {item.label}
            </span>
          ) : (
            <Link to={item.href} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
              {item.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  )
}
