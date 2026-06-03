import { cn } from '../../utils/cn'

export default function Toggle({ checked, onChange, label, description, size = 'md', disabled, className }) {
  const sizes = {
    sm: { track: 'w-8 h-4',  thumb: 'w-3 h-3', offset: 16 },
    md: { track: 'w-11 h-6', thumb: 'w-5 h-5', offset: 20 },
    lg: { track: 'w-14 h-7', thumb: 'w-6 h-6', offset: 28 },
  }
  const s = sizes[size]

  const handleClick = () => {
    if (!disabled) onChange?.(!checked)
  }

  return (
    <div className={cn('flex items-center gap-3 select-none', disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer', className)}
      onClick={!disabled ? handleClick : undefined}>
      {/* Switch track + thumb */}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={e => { e.stopPropagation(); handleClick() }}
        className={cn(
          'relative shrink-0 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
          s.track,
          'transition-colors duration-250'
        )}
        style={{
          backgroundColor: checked ? '#4f46e5' : '#d1d5db',
          transition: 'background-color 0.25s ease-in-out',
        }}
      >
        <span
          className={cn(
            'absolute top-0.5 left-0.5 bg-white rounded-full shadow-sm block',
            s.thumb
          )}
          style={{
            transform: `translateX(${checked ? s.offset : 0}px)`,
            transition: 'transform 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
            willChange: 'transform',
          }}
        />
      </button>

      {/* Label + description */}
      {(label || description) && (
        <div>
          {label      && <p className="text-sm font-medium text-gray-700 dark:text-gray-200 leading-snug">{label}</p>}
          {description && <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{description}</p>}
        </div>
      )}
    </div>
  )
}
