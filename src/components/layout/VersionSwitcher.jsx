import { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ChevronDown, Check, Zap, LayoutDashboard, Sparkles, Rocket } from 'lucide-react'

// ── Central, config-driven version registry ───────────────────────────────
// This is the single source of truth. Admin config (name / url / visible /
// active / order) maps directly onto these fields, and the switcher renders
// only `visible` entries sorted by `order`. Supports internal routes, external
// URLs (set `external: true`), and env overrides (VITE_V*_URL).
const env = (typeof import.meta !== 'undefined' && import.meta.env) || {}

export const VERSIONS = [
  {
    id: 'v1',
    label: 'Version 1',
    sub: 'Classic',
    desc: 'Standard interface',
    base: env.VITE_V1_URL || '',
    icon: LayoutDashboard,
    accent: '#6366f1',
    mirrors: true,      // shares V1's route tree (paths line up)
    visible: true,
    order: 1,
    external: false,
    isActive: (p) => !p.startsWith('/v2') && !p.startsWith('/v3') && !p.startsWith('/v4'),
  },
  {
    id: 'v2',
    label: 'Version 2',
    sub: 'Command Center',
    desc: 'AI-powered dark UI',
    base: env.VITE_V2_URL || '/v2',
    icon: Zap,
    accent: '#22d3ee',
    mirrors: false,     // distinct route tree → fall back to its dashboard
    visible: true,
    order: 2,
    external: false,
    isActive: (p) => p.startsWith('/v2'),
  },
  {
    id: 'v3',
    label: 'Version 3',
    sub: 'Glass',
    desc: 'Premium glassmorphism',
    base: env.VITE_V3_URL || '/v3',
    icon: Sparkles,
    accent: '#a78bfa',
    mirrors: true,      // mirrors V1 1:1 → preserve sub-path
    visible: true,
    order: 3,
    external: false,
    isActive: (p) => p.startsWith('/v3'),
  },
  {
    id: 'v4',
    label: 'Version 4',
    sub: 'Space Command',
    desc: 'Starship command center UI',
    base: env.VITE_V4_URL || '/v4',
    icon: Rocket,
    accent: '#00e8ff',
    mirrors: true,      // mirrors V1 1:1 → preserve sub-path
    visible: true,
    order: 4,
    external: false,
    isActive: (p) => p.startsWith('/v4'),
  },
]

const MENU = [...VERSIONS].filter(v => v.visible).sort((a, b) => a.order - b.order)

// Strip a version's base prefix to get the shared sub-path (e.g. /users/create).
function subPathOf(pathname, ver) {
  if (!ver.base) return pathname || '/'
  return pathname.startsWith(ver.base) ? (pathname.slice(ver.base.length) || '/') : pathname
}

// Resolve the destination URL when switching from `from` → `to`, preserving the
// route when both versions mirror each other, else falling back to dashboard.
function resolveTarget(from, to, pathname) {
  if (to.external) return to.base
  if (from.mirrors && to.mirrors) {
    const sub = subPathOf(pathname, from)
    const clean = sub === '/' ? '' : sub
    return (to.base + clean) || '/'
  }
  return to.base || '/'
}

export default function VersionSwitcher({ variant = 'v1', className = '' }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const itemRefs = useRef([])

  useEffect(() => {
    const onClick = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const current = MENU.find(v => v.isActive(pathname)) || MENU[0]
  const CurIcon = current.icon

  const pick = useCallback((v) => {
    setOpen(false)
    if (v.id === current.id) return
    const dest = resolveTarget(current, v, pathname)
    if (v.external && /^https?:\/\//.test(dest)) { window.location.href = dest; return }
    navigate(dest || '/')
  }, [current, pathname, navigate])

  // Keyboard accessibility: Esc closes, Arrow keys move focus, Enter/Space select.
  const onKeyDown = (e) => {
    if (e.key === 'Escape') { setOpen(false); ref.current?.querySelector('button')?.focus(); return }
    if (!open && (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setOpen(true); requestAnimationFrame(() => itemRefs.current[0]?.focus()); return }
    if (!open) return
    const idx = itemRefs.current.findIndex(el => el === document.activeElement)
    if (e.key === 'ArrowDown') { e.preventDefault(); itemRefs.current[Math.min(idx + 1, MENU.length - 1)]?.focus() }
    if (e.key === 'ArrowUp') { e.preventDefault(); itemRefs.current[Math.max(idx - 1, 0)]?.focus() }
  }

  const dark  = variant === 'v2'
  const glass = variant === 'v3'
  const space = variant === 'v4'

  const triggerClass = space
    ? 'flex items-center gap-1.5 px-3 h-10 rounded-xl text-xs font-bold transition-colors v4-glass'
    : glass
      ? 'flex items-center gap-1.5 px-3 h-10 rounded-xl text-xs font-bold v3-glass text-[var(--v3-text)] hover:border-[var(--v3-border-hi)] transition-colors'
      : dark
        ? 'flex items-center gap-1.5 px-3 h-10 rounded-xl text-xs font-bold v2-btn-ghost'
        : 'flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors'

  return (
    <div className={`relative ${className}`} ref={ref} onKeyDown={onKeyDown}>
      <button
        onClick={() => setOpen(o => !o)}
        aria-haspopup="menu" aria-expanded={open}
        title="Switch interface version"
        className={triggerClass}>
        <CurIcon size={13} style={{ color: current.accent }} />
        <span style={
          space ? { color: 'var(--v4-text)' } :
          dark  ? { color: '#7ab3d0' } :
          glass ? { color: 'var(--v3-text)' } :
          undefined
        }>{current.label}</span>
        <ChevronDown size={13} className={`transition-transform ${open ? 'rotate-180' : ''}`} style={
          space ? { color: 'var(--v4-text-dim)' } :
          dark  ? { color: '#4a7a9b' } :
          glass ? { color: 'var(--v3-text-dim)' } :
          undefined
        } />
      </button>

      {open && (
        space ? (
          <div
            role="menu"
            className="absolute right-0 mt-2 w-68 v4-pop p-1.5 z-[70]"
            style={{
              width: 264,
              background: 'rgba(0,5,22,.92)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(0,180,255,.22)',
              borderRadius: 18,
              boxShadow: '0 20px 70px rgba(0,0,0,.90), 0 0 40px rgba(0,70,200,.10), inset 0 1px 0 rgba(0,200,255,.10)',
            }}
          >
            {/* Top glow line */}
            <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
              style={{ background: 'linear-gradient(90deg,transparent,rgba(0,210,255,.45),transparent)', borderRadius: '18px 18px 0 0' }} />

            <div
              className="text-[9px] font-black tracking-[.22em] px-2.5 pt-2 pb-1.5"
              style={{ color: 'var(--v4-text-mute)' }}
            >
              INTERFACE VERSION
            </div>

            {MENU.map((v, i) => {
              const Icon = v.icon, active = v.id === current.id
              return (
                <button
                  key={v.id}
                  role="menuitem"
                  ref={el => itemRefs.current[i] = el}
                  onClick={() => pick(v)}
                  className="w-full flex items-center gap-3 px-2.5 py-2.5 rounded-xl text-left transition-all focus:outline-none"
                  style={active
                    ? {
                        background: `linear-gradient(135deg, ${v.accent}22, ${v.accent}08)`,
                        boxShadow: `0 0 20px ${v.accent}33, inset 0 0 0 1px ${v.accent}44`,
                        border: `1px solid ${v.accent}44`,
                      }
                    : { border: '1px solid transparent' }
                  }
                  onMouseEnter={e => { if (!active) { e.currentTarget.style.background = 'rgba(0,120,255,.10)'; e.currentTarget.style.borderColor = 'rgba(0,180,255,.18)' } }}
                  onMouseLeave={e => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'transparent' } }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: `${v.accent}18`,
                      border: `1px solid ${v.accent}38`,
                      boxShadow: active ? `0 0 16px ${v.accent}44` : 'none',
                    }}
                  >
                    <Icon size={15} style={{ color: v.accent }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold" style={{ color: 'var(--v4-text)' }}>
                      {v.label}{' '}
                      <span className="font-medium" style={{ color: 'var(--v4-text-dim)' }}>· {v.sub}</span>
                    </div>
                    <div className="text-[10px]" style={{ color: 'var(--v4-text-mute)' }}>{v.desc}</div>
                  </div>
                  {active && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full v4-pulse-dot" style={{ background: v.accent, boxShadow: `0 0 8px ${v.accent}` }} />
                      <Check size={13} style={{ color: v.accent }} />
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        ) : glass ? (
          <div role="menu" className="absolute right-0 mt-2 v3-pop p-1.5 z-[70]" style={{
            borderRadius: 18, width: 284,
            background: 'rgba(28,18,60,.82)',
            border: '1px solid rgba(255,255,255,.22)',
            backdropFilter: 'blur(28px)',
            WebkitBackdropFilter: 'blur(28px)',
            boxShadow: '0 20px 60px rgba(20,10,50,.70), inset 0 1px 0 rgba(255,255,255,.18)',
          }}>
            <div className="text-[9px] font-black tracking-[.2em] px-2.5 pt-1.5 pb-1.5" style={{ color: 'rgba(200,185,255,.55)' }}>INTERFACE VERSION</div>
            {MENU.map((v, i) => {
              const Icon = v.icon, active = v.id === current.id
              return (
                <button key={v.id} role="menuitem" ref={el => itemRefs.current[i] = el} onClick={() => pick(v)}
                  className="w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-left transition-all focus:outline-none focus-visible:ring-2"
                  style={active
                    ? { background: `linear-gradient(135deg, ${v.accent}33, ${v.accent}11)`, boxShadow: `0 0 18px ${v.accent}44`, border: `1px solid ${v.accent}55` }
                    : { border: '1px solid transparent' }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'rgba(255,255,255,.08)' }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent' }}>
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${v.accent}22`, border: `1px solid ${v.accent}40`, boxShadow: `0 0 14px ${v.accent}33` }}>
                    <Icon size={15} style={{ color: v.accent }} />
                  </div>
                  <div className="flex-1 min-w-0 overflow-hidden">
                    <div className="text-sm font-bold truncate" style={{ color: '#f0ecff' }}>
                      {v.label} <span className="font-medium" style={{ color: 'rgba(210,200,255,.75)' }}>· {v.sub}</span>
                    </div>
                    <div className="text-[10px] truncate" style={{ color: 'rgba(180,165,240,.55)' }}>{v.desc}</div>
                  </div>
                  {active && <Check size={15} style={{ color: v.accent }} className="shrink-0" />}
                </button>
              )
            })}
          </div>
        ) : dark ? (
          <div role="menu" className="absolute right-0 mt-2 w-64 v2-card p-1 z-[70] v2-slide-up" style={{ borderColor: 'rgba(0,200,255,.25)' }}>
            <div className="text-[9px] font-black tracking-[.2em] px-2.5 pt-2 pb-1.5" style={{ color: '#2c5472' }}>INTERFACE VERSION</div>
            {MENU.map((v, i) => {
              const Icon = v.icon, active = v.id === current.id
              return (
                <button key={v.id} role="menuitem" ref={el => itemRefs.current[i] = el} onClick={() => pick(v)}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-all focus:outline-none"
                  style={active ? { background: `${v.accent}15`, border: `1px solid ${v.accent}30` } : { border: '1px solid transparent' }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'rgba(0,120,220,.1)' }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent' }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${v.accent}18`, border: `1px solid ${v.accent}30` }}>
                    <Icon size={14} style={{ color: v.accent }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-white">{v.label} · {v.sub}</div>
                    <div className="text-[10px]" style={{ color: '#4a7a9b' }}>{v.desc}</div>
                  </div>
                  {active && <Check size={14} style={{ color: v.accent }} className="shrink-0" />}
                </button>
              )
            })}
          </div>
        ) : (
          <div role="menu" className="absolute right-0 mt-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-elevated py-1 z-[70] animate-slide-up" style={{ width: 284 }}>
            <div className="text-[10px] font-bold uppercase tracking-wider px-3 pt-2 pb-1.5 text-gray-400 dark:text-gray-500">Interface Version</div>
            {MENU.map((v, i) => {
              const Icon = v.icon, active = v.id === current.id
              return (
                <button key={v.id} role="menuitem" ref={el => itemRefs.current[i] = el} onClick={() => pick(v)}
                  className="w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none focus-visible:bg-gray-100 dark:focus-visible:bg-gray-800">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${v.accent}1a`, color: v.accent }}>
                    <Icon size={15} />
                  </div>
                  <div className="flex-1 min-w-0 overflow-hidden">
                    <div className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">{v.label} · {v.sub}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 truncate">{v.desc}</div>
                  </div>
                  {active && <Check size={15} className="shrink-0 text-primary-500" />}
                </button>
              )
            })}
          </div>
        )
      )}
    </div>
  )
}
