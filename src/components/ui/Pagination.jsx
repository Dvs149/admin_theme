import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function Pagination({ page, total, perPage = 10, onChange, className }) {
  const totalPages = Math.ceil(total / perPage)
  if (totalPages <= 1) return null

  const start = (page - 1) * perPage + 1
  const end = Math.min(page * perPage, total)

  const getPages = () => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1)
    if (page <= 4) return [1, 2, 3, 4, 5, '...', totalPages]
    if (page >= totalPages - 3) return [1, '...', totalPages-4, totalPages-3, totalPages-2, totalPages-1, totalPages]
    return [1, '...', page-1, page, page+1, '...', totalPages]
  }

  const btn = 'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed'

  return (
    <div className={cn('flex flex-col sm:flex-row items-center justify-between gap-3', className)}>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Showing <span className="font-semibold text-gray-700 dark:text-gray-200">{start}–{end}</span> of <span className="font-semibold text-gray-700 dark:text-gray-200">{total}</span>
      </p>
      <div className="flex items-center gap-1">
        <button onClick={() => onChange(1)} disabled={page === 1} className={cn(btn, 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700')}>
          <ChevronsLeft size={15} />
        </button>
        <button onClick={() => onChange(page - 1)} disabled={page === 1} className={cn(btn, 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700')}>
          <ChevronLeft size={15} />
        </button>
        {getPages().map((p, i) =>
          p === '...' ? (
            <span key={i} className="w-8 h-8 flex items-center justify-center text-gray-400">…</span>
          ) : (
            <button key={i} onClick={() => onChange(p)}
              className={cn(btn, p === page
                ? 'bg-primary-600 text-white shadow-sm'
                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700')}>
              {p}
            </button>
          )
        )}
        <button onClick={() => onChange(page + 1)} disabled={page === totalPages} className={cn(btn, 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700')}>
          <ChevronRight size={15} />
        </button>
        <button onClick={() => onChange(totalPages)} disabled={page === totalPages} className={cn(btn, 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700')}>
          <ChevronsRight size={15} />
        </button>
      </div>
    </div>
  )
}
