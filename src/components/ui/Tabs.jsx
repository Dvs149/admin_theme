import { useState } from 'react'
import { cn } from '../../utils/cn'

export default function Tabs({ tabs = [], defaultTab, onChange, variant = 'line', className }) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.key)

  const handleChange = (key) => { setActive(key); onChange?.(key) }

  const variantStyles = {
    line: {
      list: 'border-b border-gray-200 dark:border-gray-700 flex gap-1',
      tab:  (active) => cn('px-4 py-2.5 text-sm font-medium -mb-px border-b-2 transition-colors',
        active ? 'border-primary-600 text-primary-600 dark:text-primary-400 dark:border-primary-400'
               : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'),
    },
    pill: {
      list: 'flex gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl w-fit',
      tab:  (active) => cn('px-4 py-1.5 text-sm font-medium rounded-lg transition-all',
        active ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
               : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'),
    },
    card: {
      list: 'flex gap-2',
      tab:  (active) => cn('px-4 py-2 text-sm font-medium rounded-t-lg border border-b-0 transition-colors',
        active ? 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 -mb-px'
               : 'bg-gray-50 dark:bg-gray-900 border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'),
    },
  }

  const styles = variantStyles[variant] || variantStyles.line
  const activeTab = tabs.find(t => t.key === active)

  return (
    <div className={className}>
      <div role="tablist" className={styles.list}>
        {tabs.map(tab => (
          <button
            key={tab.key}
            role="tab"
            aria-selected={active === tab.key}
            onClick={() => handleChange(tab.key)}
            disabled={tab.disabled}
            className={cn(styles.tab(active === tab.key), tab.disabled && 'opacity-40 cursor-not-allowed')}
          >
            <span className="flex items-center gap-2">
              {tab.icon && <tab.icon size={15} />}
              {tab.label}
              {tab.count !== undefined && (
                <span className={cn('text-xs rounded-full px-1.5 py-0.5',
                  active === tab.key ? 'bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400'
                                     : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400')}>
                  {tab.count}
                </span>
              )}
            </span>
          </button>
        ))}
      </div>
      {activeTab?.content && (
        <div role="tabpanel" className="mt-4 animate-fade-in">{activeTab.content}</div>
      )}
    </div>
  )
}
