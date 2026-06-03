import { useState } from 'react'
import { Sun, Moon, Monitor, Check, Save, Type, Layout, Palette } from 'lucide-react'
import Card, { CardHeader } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Toggle from '../../components/ui/Toggle'
import { useTheme } from '../../context/ThemeContext'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../utils/cn'

const ACCENT_COLORS = [
  { name: 'Indigo',  value: 'indigo',  hex: '#6366f1' },
  { name: 'Blue',    value: 'blue',    hex: '#3b82f6' },
  { name: 'Violet',  value: 'violet',  hex: '#8b5cf6' },
  { name: 'Pink',    value: 'pink',    hex: '#ec4899' },
  { name: 'Rose',    value: 'rose',    hex: '#f43f5e' },
  { name: 'Orange',  value: 'orange',  hex: '#f97316' },
  { name: 'Green',   value: 'green',   hex: '#22c55e' },
  { name: 'Teal',    value: 'teal',    hex: '#14b8a6' },
]

const FONT_SIZES = [
  { label: 'Small',   value: 'sm',  size: '13px' },
  { label: 'Default', value: 'md',  size: '14px' },
  { label: 'Large',   value: 'lg',  size: '16px' },
]

const DENSITY = [
  { label: 'Compact', value: 'compact', desc: 'More content, less spacing' },
  { label: 'Default', value: 'default', desc: 'Balanced spacing' },
  { label: 'Relaxed', value: 'relaxed', desc: 'More breathing room' },
]

const RADIUS = [
  { label: 'None',   value: 'none',  cls: 'rounded-none' },
  { label: 'Small',  value: 'sm',    cls: 'rounded' },
  { label: 'Medium', value: 'md',    cls: 'rounded-lg' },
  { label: 'Large',  value: 'lg',    cls: 'rounded-xl' },
  { label: 'Full',   value: 'full',  cls: 'rounded-2xl' },
]

export default function ThemeSettings() {
  const toast = useToast()
  const { theme, setTheme, accentColor, setAccentColor } = useTheme()
  const [fontSize, setFontSize] = useState('md')
  const [density, setDensity] = useState('default')
  const [radius, setRadius] = useState('lg')
  const [animations, setAnimations] = useState(true)
  const [compactSidebar, setCompactSidebar] = useState(false)
  const [coloredIcons, setColoredIcons] = useState(true)
  const [stickyHeader, setStickyHeader] = useState(true)

  const handleSave = () => toast.success('Theme preferences saved!')

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Appearance mode */}
      <Card>
        <CardHeader title="Appearance" description="Choose how AdminPanel looks to you" />
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: 'light',  icon: Sun,     label: 'Light' },
            { value: 'dark',   icon: Moon,    label: 'Dark'  },
            { value: 'system', icon: Monitor, label: 'System' },
          ].map(opt => {
            const Icon = opt.icon
            const active = theme === opt.value
            return (
              <button key={opt.value} onClick={() => setTheme(opt.value)}
                className={cn(
                  'relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all',
                  active
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/30'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                )}>
                {active && <span className="absolute top-2 right-2 w-4 h-4 bg-primary-600 rounded-full flex items-center justify-center"><Check size={9} className="text-white" /></span>}
                {/* Mini preview */}
                <div className={cn('w-full h-16 rounded-lg overflow-hidden border', opt.value === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200')}>
                  <div className={cn('h-3 flex items-center gap-1 px-2', opt.value === 'dark' ? 'bg-gray-800' : 'bg-gray-50')}>
                    {[1,2,3].map(i => <span key={i} className={cn('w-1.5 h-1.5 rounded-full', opt.value === 'dark' ? 'bg-gray-600' : 'bg-gray-300')} />)}
                  </div>
                  <div className="flex h-[calc(100%-12px)]">
                    <div className={cn('w-8', opt.value === 'dark' ? 'bg-gray-800' : 'bg-gray-100')} />
                    <div className="flex-1 p-1.5 space-y-1">
                      <div className={cn('h-1.5 w-3/4 rounded', opt.value === 'dark' ? 'bg-gray-700' : 'bg-gray-200')} />
                      <div className={cn('h-1.5 w-1/2 rounded', opt.value === 'dark' ? 'bg-gray-700' : 'bg-gray-200')} />
                      <div className={cn('h-4 rounded', opt.value === 'dark' ? 'bg-primary-900/60' : 'bg-primary-100')} />
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <Icon size={13} className={active ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400'} />
                  <span className={cn('text-xs font-medium', active ? 'text-primary-700 dark:text-primary-300' : 'text-gray-600 dark:text-gray-400')}>{opt.label}</span>
                </div>
              </button>
            )
          })}
        </div>
      </Card>

      {/* Accent color */}
      <Card>
        <CardHeader title="Accent Color" description="Choose the primary color used throughout the UI" />
        <div className="flex flex-wrap gap-3">
          {ACCENT_COLORS.map(color => {
            const active = (accentColor || 'indigo') === color.value
            return (
              <button key={color.value} onClick={() => setAccentColor(color.value)} title={color.name}
                className={cn('group flex flex-col items-center gap-1.5 transition-transform hover:scale-105')}>
                <div className={cn('w-9 h-9 rounded-full flex items-center justify-center border-4 transition-all',
                  active ? 'border-gray-900 dark:border-white scale-110 shadow-lg' : 'border-transparent')}
                  style={{ backgroundColor: color.hex }}>
                  {active && <Check size={14} className="text-white" strokeWidth={3} />}
                </div>
                <span className={cn('text-[10px] font-medium', active ? 'text-gray-900 dark:text-gray-100' : 'text-gray-400')}>{color.name}</span>
              </button>
            )
          })}
        </div>
      </Card>

      {/* Typography */}
      <Card>
        <CardHeader title="Typography" description="Adjust font size" />
        <div className="grid grid-cols-3 gap-3">
          {FONT_SIZES.map(f => {
            const active = fontSize === f.value
            return (
              <button key={f.value} onClick={() => setFontSize(f.value)}
                className={cn('p-3 rounded-xl border-2 text-center transition-all',
                  active ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/30' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                )}>
                <p style={{ fontSize: f.size }} className={cn('font-semibold leading-none mb-1', active ? 'text-primary-700 dark:text-primary-300' : 'text-gray-800 dark:text-gray-200')}>Aa</p>
                <p className={cn('text-[10px] font-medium', active ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400')}>{f.label}</p>
              </button>
            )
          })}
        </div>
      </Card>

      {/* Layout density */}
      <Card>
        <CardHeader title="Layout Density" description="Control spacing and content density" />
        <div className="grid grid-cols-3 gap-3">
          {DENSITY.map(d => {
            const active = density === d.value
            const rows = d.value === 'compact' ? [6,6,6,6] : d.value === 'default' ? [8,8,8] : [10,10]
            return (
              <button key={d.value} onClick={() => setDensity(d.value)}
                className={cn('p-3 rounded-xl border-2 text-left transition-all',
                  active ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/30' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                )}>
                <div className="space-y-1 mb-2">
                  {rows.map((h, i) => (
                    <div key={i} className={cn('rounded w-full', active ? 'bg-primary-200 dark:bg-primary-800' : 'bg-gray-200 dark:bg-gray-600')} style={{ height: h }} />
                  ))}
                </div>
                <p className={cn('text-xs font-semibold', active ? 'text-primary-700 dark:text-primary-300' : 'text-gray-700 dark:text-gray-300')}>{d.label}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{d.desc}</p>
              </button>
            )
          })}
        </div>
      </Card>

      {/* Border radius */}
      <Card>
        <CardHeader title="Border Radius" description="Control the roundness of UI elements" />
        <div className="flex flex-wrap gap-3">
          {RADIUS.map(r => {
            const active = radius === r.value
            return (
              <button key={r.value} onClick={() => setRadius(r.value)}
                className={cn('flex flex-col items-center gap-2 transition-transform hover:scale-105')}>
                <div className={cn('w-12 h-12 border-2 transition-all', r.cls,
                  active ? 'border-primary-500 bg-primary-100 dark:bg-primary-900/40' : 'border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700'
                )} />
                <span className={cn('text-[10px] font-medium', active ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400')}>{r.label}</span>
              </button>
            )
          })}
        </div>
      </Card>

      {/* Display toggles */}
      <Card>
        <CardHeader title="Display Options" description="Fine-tune UI behavior" />
        <div className="space-y-4">
          {[
            { label: 'Enable animations',     desc: 'Page transitions and micro-animations', value: animations,     setter: setAnimations },
            { label: 'Sticky header',          desc: 'Keep the top navbar visible while scrolling', value: stickyHeader, setter: setStickyHeader },
            { label: 'Colored sidebar icons',  desc: 'Show colorful icons in the navigation',  value: coloredIcons,   setter: setColoredIcons },
            { label: 'Compact sidebar',        desc: 'Collapse sidebar labels by default',      value: compactSidebar, setter: setCompactSidebar },
          ].map(opt => (
            <div key={opt.label} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{opt.label}</p>
                <p className="text-xs text-gray-400">{opt.desc}</p>
              </div>
              <Toggle checked={opt.value} onChange={opt.setter} size="sm" />
            </div>
          ))}
        </div>
      </Card>

      {/* Reset + save */}
      <div className="flex items-center justify-between">
        <button onClick={() => { setFontSize('md'); setDensity('default'); setRadius('lg'); setAnimations(true); setColoredIcons(true); setStickyHeader(true); setCompactSidebar(false); toast.info('Reset to defaults') }}
          className="text-sm text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
          Reset to defaults
        </button>
        <Button leftIcon={Save} onClick={handleSave}>Save preferences</Button>
      </div>
    </div>
  )
}
