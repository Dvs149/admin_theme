import { useState, useEffect } from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Brain, BarChart3, Users, Server, ShoppingCart,
  DollarSign, FileText, Shield, Plug, Settings, Search, Bell, Mail,
  ChevronRight, Zap, Plus, UserPlus, ScanLine, FileBarChart, LogOut,
  Activity, Database, Layers, Globe, Package, Calendar, MessageSquare,
  Cpu, LayoutTemplate, FormInput, Table2, HelpCircle
} from 'lucide-react'
import { cn } from '../../utils/cn'
import VersionSwitcher from './VersionSwitcher'

function LiveClock() {
  const [t, setT] = useState(new Date())
  useEffect(() => { const id = setInterval(() => setT(new Date()), 1000); return () => clearInterval(id) }, [])
  return (
    <div className="hidden md:flex items-center gap-2.5 px-3 h-10 rounded-xl"
      style={{ background: 'rgba(0,80,180,.08)', border: '1px solid rgba(0,140,220,.12)' }}>
      <span className="flex items-center gap-1.5 text-[9px] font-black tracking-[.15em]" style={{ color: '#2c5472' }}>
        <span className="w-1.5 h-1.5 rounded-full v2-pulse-dot" style={{ background: '#00c8ff', boxShadow: '0 0 5px rgba(0,200,255,.8)' }} />
        LIVE
      </span>
      <div className="leading-none">
        <div className="font-mono text-sm font-bold tracking-wider" style={{ color: '#00c8ff' }}>
          {t.toLocaleTimeString('en-US', { hour12: false })}
        </div>
        <div className="text-[9px] tracking-wider mt-0.5" style={{ color: '#2c5472' }}>UTC +05:30</div>
      </div>
    </div>
  )
}

const NAV = [
  {
    label: 'COMMAND CENTER',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard',      href: '/v2' },
      { icon: Brain,           label: 'AI Command',     href: '/v2/ai',       badge: 'NEW',  badgeColor: '#8b5cf6' },
      { icon: BarChart3,       label: 'Analytics',      href: '/v2/analytics' },
      { icon: Activity,        label: 'Live Monitor',   href: '/v2/monitor',  badge: 'LIVE', badgeColor: '#00e896' },
    ],
  },
  {
    label: 'MANAGEMENT',
    items: [
      { icon: Users,        label: 'Users',          href: '/v2/users' },
      { icon: Package,      label: 'Products',       href: '/v2/products' },
      { icon: ShoppingCart, label: 'Orders',         href: '/v2/orders' },
      { icon: FileText,     label: 'Content',        href: '/v2/content' },
      { icon: Calendar,     label: 'Calendar',       href: '/v2/calendar' },
      { icon: MessageSquare,label: 'Messages',       href: '/v2/messages',   badge: '3', badgeColor: '#ff2d55' },
    ],
  },
  {
    label: 'SYSTEM',
    items: [
      { icon: Layers,      label: 'Projects',       href: '/v2/projects' },
      { icon: Server,      label: 'Infrastructure', href: '/v2/infra' },
      { icon: DollarSign,  label: 'Finance',        href: '/v2/finance' },
      { icon: FileText,    label: 'Reports',        href: '/v2/reports' },
      { icon: Shield,      label: 'Security',       href: '/v2/security' },
      { icon: Plug,        label: 'Integrations',   href: '/v2/integrations' },
      { icon: Settings,    label: 'Settings',       href: '/v2/settings' },
    ],
  },
  {
    label: 'DEVELOPER',
    items: [
      { icon: LayoutTemplate, label: 'Components',  href: '/v2/components' },
      { icon: FormInput,      label: 'Forms',       href: '/v2/forms' },
      { icon: Table2,         label: 'Tables',      href: '/v2/tables' },
      { icon: HelpCircle,     label: 'Help & Support', href: '/v2/help' },
    ],
  },
]

const QUICK = [
  { icon: Plus,         label: 'New Project',     color: '#00c8ff' },
  { icon: UserPlus,     label: 'Add User',        color: '#8b5cf6' },
  { icon: ScanLine,     label: 'System Scan',     color: '#00e5b0' },
  { icon: FileBarChart, label: 'Report',          color: '#f59e0b' },
]

export default function AdminLayoutV2() {
  const loc = useLocation()
  const nav = useNavigate()
  const [search, setSearch] = useState('')

  return (
    <div className="flex h-screen overflow-hidden v2-bg v2-bg-glow">

      {/* ── Sidebar ─────────────────────────────── */}
      <aside
        className="w-[256px] shrink-0 flex flex-col h-full relative z-10"
        style={{
          background: 'linear-gradient(180deg,#050e1e 0%,#030810 100%)',
          borderRight: '1px solid rgba(0,140,220,.1)',
        }}
      >
        {/* Logo */}
        <div className="px-5 py-4 flex items-center gap-3" style={{ borderBottom: '1px solid rgba(0,140,220,.1)' }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg,#0050ff,#00c8ff)', boxShadow: '0 0 24px rgba(0,200,255,.45)' }}>
            <Zap size={18} className="text-white" />
          </div>
          <div className="flex-1">
            <div className="font-black text-sm tracking-[.22em] text-white uppercase">STARK</div>
            <div className="text-[9px] tracking-[.32em] font-semibold" style={{ color: '#00c8ff' }}>INDUSTRIES</div>
          </div>
          <span className="text-[8px] px-1.5 py-0.5 rounded font-black tracking-[.15em]"
            style={{ background: 'rgba(0,200,255,.1)', color: '#00c8ff', border: '1px solid rgba(0,200,255,.2)' }}>
            V2
          </span>
        </div>

        {/* Uptime widget */}
        <div className="mx-3 mt-3 px-3 py-2.5 rounded-xl flex items-center justify-between"
          style={{ background: 'rgba(0,200,80,.06)', border: '1px solid rgba(0,200,80,.14)' }}>
          <div>
            <div className="text-[9px] tracking-[.2em] font-bold mb-0.5" style={{ color: '#2c5472' }}>SYSTEM UPTIME</div>
            <div className="text-lg font-black font-mono v2-tglow-green" style={{ color: '#00e896' }}>99.99%</div>
          </div>
          <svg width="48" height="28" viewBox="0 0 48 28">
            <polyline points="0,20 6,16 10,22 16,8 22,14 28,6 34,12 40,4 48,10"
              fill="none" stroke="#00e896" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
              style={{ filter: 'drop-shadow(0 0 4px rgba(0,232,150,.8))' }} />
          </svg>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto v2-scroll py-3 px-2 space-y-4">
          {NAV.map(section => (
            <div key={section.label}>
              <div className="px-3 mb-1 text-[9px] font-black tracking-[.22em]" style={{ color: '#1e4560' }}>
                {section.label}
              </div>
              {section.items.map(item => {
                const active = loc.pathname === item.href
                return (
                  <Link key={item.href} to={item.href}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium mb-0.5 transition-all duration-200',
                      active ? 'v2-nav-active' : 'text-[#4a7a9b] hover:text-[#cde8f8] hover:bg-[rgba(0,80,180,.07)]'
                    )}
                  >
                    <item.icon size={14} style={{ color: active ? '#00c8ff' : 'currentColor', flexShrink: 0 }} />
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="text-[9px] font-black px-1.5 py-0.5 rounded tracking-wider"
                        style={{ background: `${item.badgeColor}1a`, color: item.badgeColor, border: `1px solid ${item.badgeColor}40` }}>
                        {item.badge}
                      </span>
                    )}
                    {active && <ChevronRight size={11} style={{ color: '#00c8ff' }} />}
                  </Link>
                )
              })}
            </div>
          ))}

          {/* Quick actions */}
          <div>
            <div className="px-3 mb-1.5 text-[9px] font-black tracking-[.22em]" style={{ color: '#1e4560' }}>QUICK ACTIONS</div>
            <div className="grid grid-cols-2 gap-1.5 px-1">
              {QUICK.map(a => (
                <button key={a.label}
                  className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-[11px] font-semibold transition-all hover:-translate-y-0.5 hover:opacity-90 text-left"
                  style={{ background: 'rgba(0,30,70,.55)', border: '1px solid rgba(0,100,180,.14)', color: '#4a7a9b' }}
                >
                  <a.icon size={11} style={{ color: a.color, flexShrink: 0 }} />
                  <span className="truncate">{a.label}</span>
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* AI assistant */}
        <div className="mx-3 mb-3 p-3 rounded-xl"
          style={{ background: 'rgba(0,40,100,.28)', border: '1px solid rgba(0,120,220,.18)' }}>
          <div className="flex items-center gap-2.5 mb-2.5">
            <div className="w-8 h-8 rounded-full flex items-center justify-center relative shrink-0"
              style={{ background: 'linear-gradient(135deg,#0050ff,#8b5cf6)', boxShadow: '0 0 16px rgba(80,0,255,.4)' }}>
              <Brain size={13} className="text-white" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full v2-pulse-dot"
                style={{ background: '#00e896', border: '2px solid #050e1e' }} />
            </div>
            <div>
              <div className="text-[11px] font-black text-white tracking-wider">AI ASSISTANT</div>
              <div className="text-[10px] font-semibold" style={{ color: '#00e896' }}>● Online</div>
            </div>
          </div>
          <div className="flex gap-2">
            <input placeholder="Ask AI…" className="flex-1 text-xs px-3 py-1.5 rounded-lg v2-input min-w-0" />
            <button className="w-7 h-7 rounded-lg flex items-center justify-center v2-btn shrink-0">
              <ChevronRight size={12} />
            </button>
          </div>
        </div>

        {/* User */}
        <div className="px-4 py-3 flex items-center gap-3" style={{ borderTop: '1px solid rgba(0,140,220,.1)' }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black text-white shrink-0"
            style={{ background: 'linear-gradient(135deg,#0060ff,#00c0ff)', boxShadow: '0 0 14px rgba(0,180,255,.35)' }}>
            DL
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-white truncate">Divyesh Lunagariya</div>
            <div className="text-[10px] truncate" style={{ color: '#2c5472' }}>System Administrator</div>
          </div>
          <button onClick={() => nav('/auth/login')} className="w-7 h-7 rounded-lg flex items-center justify-center v2-btn-ghost">
            <LogOut size={13} style={{ color: '#2c5472' }} />
          </button>
        </div>
      </aside>

      {/* ── Main ──────────────────────────────────── */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">

        {/* Topbar */}
        <header className="h-16 shrink-0 flex items-center px-5 gap-3 z-10"
          style={{
            background: 'rgba(5,13,28,.94)',
            backdropFilter: 'blur(24px)',
            borderBottom: '1px solid rgba(0,140,220,.1)',
          }}
        >
          {/* Search */}
          <div className="relative w-full max-w-md">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: '#2c5472' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search anything…"
              className="w-full pl-10 pr-12 h-10 text-sm v2-input" />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] px-1.5 py-0.5 rounded font-mono"
              style={{ background: 'rgba(0,60,120,.3)', color: '#2c5472', border: '1px solid rgba(0,80,150,.2)' }}>
              ⌘K
            </kbd>
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Right cluster */}
          <div className="flex items-center gap-2.5">
            {/* Version switcher */}
            <div className="hidden lg:block">
              <VersionSwitcher variant="v2" />
            </div>

            {/* System status */}
            <div className="hidden xl:flex items-center gap-2 px-3 h-10 rounded-xl"
              style={{ background: 'rgba(0,200,80,.07)', border: '1px solid rgba(0,200,80,.15)' }}>
              <span className="w-2 h-2 rounded-full v2-pulse-dot shrink-0" style={{ background: '#00e896', boxShadow: '0 0 6px rgba(0,232,150,.8)' }} />
              <div className="leading-none">
                <div className="text-[8px] font-black tracking-[.18em] mb-1" style={{ color: '#2c5472' }}>SYSTEM STATUS</div>
                <div className="text-xs font-bold v2-tglow-green" style={{ color: '#00e896' }}>All Systems Operational</div>
              </div>
            </div>

            {/* Live clock */}
            <LiveClock />

            {/* Divider */}
            <div className="hidden sm:block w-px h-7" style={{ background: 'rgba(0,140,220,.15)' }} />

            {/* Icon buttons */}
            <div className="flex items-center gap-1">
              {[
                { Icon: Bell,  badge: true },
                { Icon: Mail,  badge: false },
                { Icon: Globe, badge: false },
              ].map(({ Icon, badge }, i) => (
                <button key={i} className="relative w-10 h-10 rounded-xl flex items-center justify-center v2-btn-ghost">
                  <Icon size={16} style={{ color: '#4a7a9b' }} />
                  {badge && (
                    <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full"
                      style={{ background: '#ff2d55', boxShadow: '0 0 6px rgba(255,45,85,.9)' }} />
                  )}
                </button>
              ))}
            </div>

            {/* Divider */}
            <div className="w-px h-7" style={{ background: 'rgba(0,140,220,.15)' }} />

            {/* User chip */}
            <button className="flex items-center gap-2.5 pl-1 pr-3 h-10 rounded-xl v2-btn-ghost">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-black text-white shrink-0"
                style={{ background: 'linear-gradient(135deg,#0060ff,#00b8ff)', boxShadow: '0 0 12px rgba(0,180,255,.35)' }}>
                DL
              </div>
              <div className="text-left hidden lg:block leading-none">
                <div className="text-xs font-bold text-white mb-1">Tony Stark</div>
                <div className="text-[10px]" style={{ color: '#2c5472' }}>Administrator</div>
              </div>
              <ChevronRight size={13} className="rotate-90 hidden lg:block" style={{ color: '#2c5472' }} />
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto v2-scroll">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
