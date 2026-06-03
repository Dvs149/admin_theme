import { useState, useEffect } from 'react'
import {
  TrendingUp, Users, ShoppingCart, Brain, Percent,
  Server, Database, Layers, Wifi, Shield, Cpu, HardDrive,
  UserPlus, CheckCircle, AlertTriangle, Zap, Package,
  CalendarDays, Terminal, FileText, Settings, BarChart2,
  ArrowUpRight, Star, RefreshCw, Eye, Maximize2, Activity
} from 'lucide-react'
import {
  AreaChart, Area, LineChart, Line, ResponsiveContainer,
  XAxis, YAxis, Tooltip, CartesianGrid,
} from 'recharts'
import { cn } from '../utils/cn'

/* ── Data ─────────────────────────────────────── */

const genSparkline = (base, amp, pts = 18) =>
  Array.from({ length: pts }, (_, i) => ({
    i, v: Math.max(0, base + Math.sin(i * 0.7 + Math.random()) * amp + Math.random() * amp * 0.4)
  }))

const KPIS = [
  { label: 'Total Revenue',   value: '$24.8M', raw: '24,782,123', change: 12.5, color: '#00c8ff', icon: TrendingUp,   spark: genSparkline(60, 25) },
  { label: 'Active Users',    value: '18,942', raw: '18,942',     change: 8.2,  color: '#8b5cf6', icon: Users,        spark: genSparkline(50, 20) },
  { label: 'Total Orders',    value: '45,324', raw: '45,324',     change: 15.7, color: '#00e5b0', icon: ShoppingCart, spark: genSparkline(55, 18) },
  { label: 'AI Requests',     value: '2.45M',  raw: '2,450,000', change: 23.1, color: '#f59e0b', icon: Brain,        spark: genSparkline(45, 30) },
  { label: 'Conversion Rate', value: '6.24%',  raw: '6.24',      change: 4.3,  color: '#e879f9', icon: Percent,      spark: genSparkline(40, 15) },
]

const REVENUE_DATA = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  revenue: Math.round(14000 + Math.sin(i * 0.55) * 9000 + i * 420 + Math.random() * 4000),
  projected: Math.round(15000 + Math.sin(i * 0.55) * 7000 + i * 500),
}))

const ACTIVITY = [
  { icon: UserPlus,       label: 'New user registered',         sub: 'John Doe',           time: '2m',  color: '#00c8ff' },
  { icon: Brain,          label: 'AI model training completed', sub: 'GPT-5 Turbo',         time: '5m',  color: '#8b5cf6' },
  { icon: ShoppingCart,   label: 'New order received',          sub: 'Order #ORD-7845',     time: '8m',  color: '#00e5b0' },
  { icon: Database,       label: 'System backup completed',     sub: 'Database • 2.4 GB',   time: '15m', color: '#f59e0b' },
  { icon: CheckCircle,    label: 'Security scan completed',     sub: 'No threats found',    time: '20m', color: '#00e896' },
  { icon: AlertTriangle,  label: 'High traffic alert',          sub: '+75% above normal',   time: '35m', color: '#ff2d55' },
  { icon: Zap,            label: 'Cache warmed up',             sub: '99.8% hit rate',      time: '1h',  color: '#00c8ff' },
]

const HEALTH = [
  { label: 'Server Clusters', value: 98.7, color: '#00e896' },
  { label: 'Database',        value: 99.9, color: '#00e896' },
  { label: 'API Gateway',     value: 99.6, color: '#00c8ff' },
  { label: 'AI Services',     value: 97.3, color: '#8b5cf6' },
  { label: 'Storage',         value: 98.1, color: '#00e5b0' },
  { label: 'CDN',             value: 99.4, color: '#00e896' },
]

const INFRA = [
  { label: 'Servers',    value: '1,248', status: 'Healthy',  icon: Server,   color: '#00e896' },
  { label: 'Databases',  value: '156',   status: 'Active',   icon: Database, color: '#00c8ff' },
  { label: 'Containers', value: '2,584', status: 'Running',  icon: Package,  color: '#8b5cf6' },
  { label: 'Networks',   value: '87',    status: 'Healthy',  icon: Wifi,     color: '#f59e0b' },
]

const AI_MODELS = [
  { name: 'GPT-5 Turbo',  perf: 98.7, reqs: '1.2M', color: '#00c8ff' },
  { name: 'DALL-E 3',     perf: 96.4, reqs: '340K', color: '#8b5cf6' },
  { name: 'Whisper AI',   perf: 97.8, reqs: '180K', color: '#00e5b0' },
  { name: 'Claude 3.5',   perf: 95.2, reqs: '520K', color: '#f59e0b' },
  { name: 'Gemini Pro',   perf: 96.1, reqs: '210K', color: '#e879f9' },
]

const REGIONS = [
  { label: 'North America', users: 8492,  change: '+12.5', color: '#00c8ff' },
  { label: 'Europe',        users: 6124,  change: '+9.2',  color: '#8b5cf6' },
  { label: 'Asia Pacific',  users: 4325,  change: '+15.7', color: '#00e5b0' },
  { label: 'South America', users: 1245,  change: '+6.1',  color: '#f59e0b' },
  { label: 'Africa',        users: 756,   change: '+3.4',  color: '#e879f9' },
]

const PERF_DATA = Array.from({ length: 20 }, (_, i) => ({
  t: i,
  cpu: Math.round(35 + Math.sin(i * 0.6) * 15 + Math.random() * 8),
  mem: Math.round(60 + Math.sin(i * 0.4) * 12 + Math.random() * 6),
  net: Math.round(70 + Math.sin(i * 0.8) * 14 + Math.random() * 7),
}))

const NOTIFICATIONS = [
  { level: 'error',   title: 'High Traffic Alert',       sub: 'Traffic is 75% higher than usual',  time: '5m' },
  { level: 'warn',    title: 'Memory Usage High',         sub: 'Server-03 at 88% memory usage',     time: '18m' },
  { level: 'success', title: 'Deploy Successful',         sub: 'v2.4.1 deployed to production',     time: '32m' },
  { level: 'info',    title: 'Scheduled Maintenance',     sub: 'Tonight 2:00 AM – 4:00 AM UTC',     time: '1h' },
]

const TERMINAL_CMDS = [
  { icon: Brain,      label: 'AI Console',       color: '#00c8ff' },
  { icon: Users,      label: 'User Management',  color: '#8b5cf6' },
  { icon: Database,   label: 'Data Explorer',    color: '#00e5b0' },
  { icon: FileText,   label: 'System Logs',      color: '#f59e0b' },
  { icon: BarChart2,  label: 'API Docs',         color: '#e879f9' },
  { icon: Settings,   label: 'Settings',         color: '#4a7a9b' },
]

/* ── Helper components ────────────────────────── */

function V2Card({ children, className, accent }) {
  const accClass = accent ? `v2-card-${accent}` : ''
  return (
    <div className={cn('v2-card p-4', accClass, className)}>
      {children}
    </div>
  )
}

function SectionLabel({ children }) {
  return (
    <div className="text-[9px] font-black tracking-[.25em] mb-3" style={{ color: '#2c5472' }}>{children}</div>
  )
}

function CircularGauge({ value, color, label, size = 88 }) {
  const r = 34, circ = 2 * Math.PI * r
  const offset = circ - (value / 100) * circ
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox="0 0 80 80" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="40" cy="40" r={r} fill="none" stroke="rgba(0,60,120,.4)" strokeWidth="5" />
          <circle cx="40" cy="40" r={r} fill="none" stroke={color} strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circ} strokeDashoffset={offset}
            style={{ filter: `drop-shadow(0 0 7px ${color})`, transition: 'stroke-dashoffset 1.5s ease' }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-base font-black font-mono" style={{ color }}>{value}%</span>
        </div>
      </div>
      <span className="text-[10px] font-semibold tracking-widest" style={{ color: '#2c5472' }}>{label}</span>
    </div>
  )
}

function AIProcViz() {
  return (
    <div className="relative w-44 h-44 mx-auto flex items-center justify-center">
      {/* outer ring */}
      <div className="absolute inset-0 rounded-full v2-orbit-cw"
        style={{ border: '1px dashed rgba(0,200,255,.18)' }} />
      {/* ring 2 */}
      <div className="absolute inset-5 rounded-full v2-orbit-ccw"
        style={{ border: '1px solid rgba(139,92,246,.28)', boxShadow: '0 0 20px rgba(139,92,246,.1)' }} />
      {/* ring 3 */}
      <div className="absolute inset-10 rounded-full v2-orbit-fast"
        style={{ border: '1px solid rgba(0,229,176,.35)', boxShadow: '0 0 16px rgba(0,229,176,.12)' }} />
      {/* center */}
      <div className="w-16 h-16 rounded-full flex items-center justify-center z-10 v2-breathe"
        style={{
          background: 'radial-gradient(circle,rgba(0,100,255,.35) 0%,transparent 70%)',
          border: '1.5px solid rgba(0,200,255,.5)',
          boxShadow: '0 0 28px rgba(0,200,255,.3)',
        }}>
        <Brain size={22} style={{ color: '#00c8ff', filter: 'drop-shadow(0 0 8px rgba(0,200,255,.8))' }} />
      </div>
      {/* orbiting dots */}
      {[0, 72, 144, 216, 288].map((deg, i) => (
        <div key={i} className="absolute w-2 h-2 rounded-full"
          style={{
            top: '50%', left: '50%',
            transform: `rotate(${deg}deg) translateX(58px) translateY(-4px)`,
            background: i % 2 === 0 ? '#00c8ff' : '#8b5cf6',
            boxShadow: i % 2 === 0 ? '0 0 8px rgba(0,200,255,.9)' : '0 0 8px rgba(139,92,246,.9)',
          }} />
      ))}
      {/* scanning line */}
      <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
        <div className="w-full h-0.5 v2-scan"
          style={{ background: 'linear-gradient(90deg,transparent,rgba(0,200,255,.5),transparent)' }} />
      </div>
    </div>
  )
}

const tooltipStyle = {
  contentStyle: {
    background: '#081528', border: '1px solid rgba(0,180,255,.2)',
    borderRadius: 10, color: '#cde8f8', fontSize: 11,
    boxShadow: '0 8px 32px rgba(0,0,0,.5)',
  },
  itemStyle: { color: '#cde8f8' },
  labelStyle: { color: '#4a7a9b' },
}

/* ── Main page ──────────────────────────────────── */

export default function DashboardV2() {
  const [tick, setTick] = useState(0)
  const [cpu, setCpu] = useState(42)
  const [mem, setMem] = useState(68)
  const [netIO, setNetIO] = useState(78)

  useEffect(() => {
    const id = setInterval(() => {
      setTick(t => t + 1)
      setCpu(v => Math.min(95, Math.max(20, v + (Math.random() - 0.48) * 5)))
      setMem(v => Math.min(95, Math.max(40, v + (Math.random() - 0.48) * 3)))
      setNetIO(v => Math.min(99, Math.max(30, v + (Math.random() - 0.48) * 6)))
    }, 2000)
    return () => clearInterval(id)
  }, [])

  const greet = (() => {
    const h = new Date().getHours()
    return h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening'
  })()

  return (
    <div className="p-5 space-y-4 min-w-0 v2-fade-in">

      {/* ── Greeting ──────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[11px] font-black tracking-[.2em] mb-1" style={{ color: '#2c5472' }}>
            COMMAND CENTER v2.0
          </div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            {greet}, Tony Stark
            <span style={{ color: '#00c8ff', filter: 'drop-shadow(0 0 8px rgba(0,200,255,.8))' }}>⚡</span>
          </h1>
          <p className="text-sm mt-0.5" style={{ color: '#4a7a9b' }}>
            Here's what's happening with your systems today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold v2-btn-ghost">
            <RefreshCw size={14} /> Sync
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold v2-btn">
            <Maximize2 size={14} /> Customize Dashboard
          </button>
        </div>
      </div>

      {/* ── KPI Cards ─────────────────────────────── */}
      <div className="grid grid-cols-5 gap-3">
        {KPIS.map((k, i) => (
          <div key={k.label} className={cn('v2-card p-4 group cursor-pointer v2-slide-up')}
            style={{ animationDelay: `${i * 60}ms`, borderColor: `${k.color}22` }}>
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: `${k.color}18`, border: `1px solid ${k.color}30` }}>
                <k.icon size={16} style={{ color: k.color, filter: `drop-shadow(0 0 6px ${k.color})` }} />
              </div>
              <div className="flex items-center gap-0.5 text-xs font-bold" style={{ color: '#00e896' }}>
                <ArrowUpRight size={12} />
                +{k.change}%
              </div>
            </div>
            <div className="text-xl font-black font-mono text-white mb-0.5"
              style={{ textShadow: `0 0 20px ${k.color}50` }}>
              {k.value}
            </div>
            <div className="text-[10px] font-semibold tracking-wide mb-3" style={{ color: '#4a7a9b' }}>
              {k.label}
            </div>
            <ResponsiveContainer width="100%" height={32}>
              <LineChart data={k.spark}>
                <Line type="monotone" dataKey="v" stroke={k.color} strokeWidth={1.5} dot={false}
                  style={{ filter: `drop-shadow(0 0 4px ${k.color})` }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ))}
      </div>

      {/* ── Revenue + Activity ────────────────────── */}
      <div className="grid grid-cols-5 gap-4">
        {/* Revenue chart */}
        <div className="col-span-3 v2-card v2-card-cyan p-4">
          <div className="flex items-center justify-between mb-1">
            <div>
              <SectionLabel>REVENUE ANALYTICS</SectionLabel>
              <div className="text-2xl font-black font-mono text-white v2-tglow-cyan" style={{ color: '#00c8ff' }}>
                $24,782,123
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <ArrowUpRight size={13} style={{ color: '#00e896' }} />
                <span className="text-xs font-bold" style={{ color: '#00e896' }}>+12.5%</span>
                <span className="text-xs" style={{ color: '#2c5472' }}>vs last month</span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {['Day','Week','Month','Year'].map(l => (
                <button key={l}
                  className={cn('px-2.5 py-1 rounded-lg text-xs font-semibold transition-all',
                    l === 'Month'
                      ? 'text-white' : 'v2-btn-ghost')}
                  style={l === 'Month' ? { background: 'rgba(0,200,255,.15)', color: '#00c8ff', border: '1px solid rgba(0,200,255,.3)' } : {}}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={REVENUE_DATA} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#00c8ff" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#00c8ff" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="projGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#8b5cf6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
                <filter id="glowLine">
                  <feGaussianBlur stdDeviation="2" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,100,180,.1)" />
              <XAxis dataKey="day" tick={{ fill: '#2c5472', fontSize: 10 }} axisLine={false} tickLine={false} interval={4} />
              <YAxis tick={{ fill: '#2c5472', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip {...tooltipStyle} formatter={v => [`$${v.toLocaleString()}`, '']} />
              <Area type="monotone" dataKey="projected" stroke="#8b5cf6" strokeWidth={1} strokeDasharray="4 3" fill="url(#projGrad)" name="Projected" />
              <Area type="monotone" dataKey="revenue" stroke="#00c8ff" strokeWidth={2.5} fill="url(#revGrad)" name="Revenue"
                style={{ filter: 'drop-shadow(0 0 6px rgba(0,200,255,.6))' }} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 mt-1">
            <div className="flex items-center gap-1.5"><span className="w-5 h-0.5" style={{ background: '#00c8ff', display: 'inline-block', boxShadow: '0 0 4px rgba(0,200,255,.6)' }} /><span className="text-[10px]" style={{ color: '#4a7a9b' }}>Revenue</span></div>
            <div className="flex items-center gap-1.5"><span className="w-5 h-0.5" style={{ background: '#8b5cf6', display: 'inline-block', borderTop: '1px dashed #8b5cf6' }} /><span className="text-[10px]" style={{ color: '#4a7a9b' }}>Projected</span></div>
          </div>
        </div>

        {/* Live activity feed */}
        <div className="col-span-2 v2-card p-4 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <SectionLabel>LIVE ACTIVITY FEED</SectionLabel>
            <span className="flex items-center gap-1 text-[10px] font-bold" style={{ color: '#00e896' }}>
              <span className="w-1.5 h-1.5 rounded-full v2-pulse-dot" style={{ background: '#00e896', display: 'inline-block' }} />
              LIVE
            </span>
          </div>
          <div className="space-y-1 flex-1 overflow-hidden">
            {ACTIVITY.map((a, i) => (
              <div key={i} className="flex items-start gap-3 py-2 rounded-xl px-2.5 transition-all hover:bg-[rgba(0,80,180,.08)]">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: `${a.color}18`, border: `1px solid ${a.color}28` }}>
                  <a.icon size={12} style={{ color: a.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white leading-tight truncate">{a.label}</p>
                  <p className="text-[10px] truncate mt-0.5" style={{ color: '#4a7a9b' }}>{a.sub}</p>
                </div>
                <span className="text-[10px] shrink-0 mt-0.5" style={{ color: '#2c5472' }}>{a.time} ago</span>
              </div>
            ))}
          </div>
          <button className="mt-2 text-xs font-semibold text-center py-2 rounded-xl v2-btn-ghost w-full" style={{ color: '#00c8ff' }}>
            View All Events →
          </button>
        </div>
      </div>

      {/* ── AI Processing + Regions + Health ──────── */}
      <div className="grid grid-cols-3 gap-4">
        {/* AI Processing */}
        <V2Card accent="purple">
          <SectionLabel>AI PROCESSING OVERVIEW</SectionLabel>
          <div className="grid grid-cols-2 gap-3 mb-3 text-center">
            {[
              { label: 'Total Models', v: '128' },
              { label: 'Total Requests', v: '2.45M' },
              { label: 'Active', v: '98', sub: '+12.5%', subColor: '#00e896' },
              { label: 'Success Rate', v: '99.91%', sub: '+0.21%', subColor: '#00e896' },
            ].map(s => (
              <div key={s.label} className="px-2 py-2 rounded-xl" style={{ background: 'rgba(0,30,70,.5)', border: '1px solid rgba(0,100,180,.12)' }}>
                <div className="text-[9px] tracking-widest mb-0.5" style={{ color: '#2c5472' }}>{s.label}</div>
                <div className="text-lg font-black font-mono text-white leading-tight">{s.v}</div>
                {s.sub && <div className="text-[10px] font-bold mt-0.5" style={{ color: s.subColor }}>{s.sub}</div>}
              </div>
            ))}
          </div>
          <AIProcViz />
          <div className="mt-3">
            <div className="flex justify-between text-[10px] mb-1">
              <span style={{ color: '#4a7a9b' }}>Processing Power</span>
              <span style={{ color: '#00c8ff' }}>82.4%</span>
            </div>
            <div className="v2-track h-1.5">
              <div className="v2-bar-cyan h-1.5" style={{ width: '82.4%' }} />
            </div>
          </div>
        </V2Card>

        {/* User Activity */}
        <V2Card>
          <div className="flex items-center justify-between mb-3">
            <SectionLabel>USER ACTIVITY</SectionLabel>
            <select className="text-[10px] px-2 py-1 rounded-lg v2-btn-ghost" style={{ color: '#4a7a9b', fontSize: 10 }}>
              <option>All Regions</option>
            </select>
          </div>
          {/* Globe visualization */}
          <div className="relative h-24 mb-3 rounded-xl overflow-hidden flex items-center justify-center"
            style={{ background: 'radial-gradient(ellipse at 50% 50%,rgba(0,80,180,.2) 0%,rgba(0,20,50,.4) 100%)' }}>
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle, rgba(0,200,255,.08) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }} />
            {REGIONS.map((r, i) => {
              const positions = [
                { top: '30%', left: '22%' }, { top: '35%', left: '52%' },
                { top: '42%', left: '74%' }, { top: '58%', left: '38%' },
                { top: '55%', left: '55%' },
              ]
              return (
                <div key={r.label} className="absolute" style={positions[i]}>
                  <div className="w-2 h-2 rounded-full v2-ring-expand" style={{ background: r.color, boxShadow: `0 0 8px ${r.color}` }} />
                </div>
              )
            })}
            <div className="text-[10px] font-bold absolute top-2 left-3" style={{ color: '#2c5472' }}>GLOBAL</div>
          </div>
          <div className="space-y-2">
            {REGIONS.map(r => (
              <div key={r.label} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: r.color, boxShadow: `0 0 6px ${r.color}` }} />
                <span className="flex-1 text-xs text-white truncate">{r.label}</span>
                <span className="text-xs font-mono font-bold text-white">{r.users.toLocaleString()}</span>
                <span className="text-[10px] font-bold" style={{ color: '#00e896' }}>{r.change}%</span>
              </div>
            ))}
          </div>
        </V2Card>

        {/* System Health */}
        <V2Card accent="green">
          <div className="flex items-center justify-between mb-3">
            <SectionLabel>SYSTEM HEALTH</SectionLabel>
            <button className="text-[10px] font-bold" style={{ color: '#00c8ff' }}>View All</button>
          </div>
          <div className="space-y-3">
            {HEALTH.map(h => (
              <div key={h.label}>
                <div className="flex justify-between text-[11px] mb-1">
                  <span style={{ color: '#cde8f8' }}>{h.label}</span>
                  <span className="font-black font-mono" style={{ color: h.color }}>{h.value}%</span>
                </div>
                <div className="v2-track h-1.5">
                  <div className="h-1.5 transition-all duration-1000"
                    style={{
                      width: `${h.value}%`,
                      background: `linear-gradient(90deg, ${h.color}90, ${h.color})`,
                      borderRadius: 4,
                      boxShadow: `0 0 8px ${h.color}60`,
                    }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-2.5 rounded-xl text-center"
            style={{ background: 'rgba(0,232,150,.08)', border: '1px solid rgba(0,232,150,.18)' }}>
            <div className="text-[9px] tracking-widest font-black mb-0.5" style={{ color: '#2c5472' }}>OVERALL STATUS</div>
            <div className="text-sm font-black v2-tglow-green" style={{ color: '#00e896' }}>● SECURE</div>
          </div>
        </V2Card>
      </div>

      {/* ── Infrastructure + Performance + AI Models + Security ── */}
      <div className="grid grid-cols-4 gap-4">
        {/* Infrastructure */}
        <V2Card>
          <SectionLabel>INFRASTRUCTURE</SectionLabel>
          <div className="grid grid-cols-2 gap-2 mb-3">
            {INFRA.map(it => (
              <div key={it.label} className="p-2.5 rounded-xl text-center"
                style={{ background: 'rgba(0,30,70,.55)', border: `1px solid ${it.color}22` }}>
                <div className="w-8 h-8 rounded-xl flex items-center justify-center mx-auto mb-1.5"
                  style={{ background: `${it.color}15`, border: `1px solid ${it.color}28` }}>
                  <it.icon size={14} style={{ color: it.color }} />
                </div>
                <div className="text-lg font-black font-mono text-white leading-tight">{it.value}</div>
                <div className="text-[9px] font-semibold tracking-wider mt-0.5" style={{ color: it.color }}>{it.status}</div>
                <div className="text-[9px] mt-0.5" style={{ color: '#2c5472' }}>{it.label}</div>
              </div>
            ))}
          </div>
          {/* Mini 3D server icon decoration */}
          <div className="h-16 rounded-xl flex items-center justify-center"
            style={{ background: 'radial-gradient(ellipse at 50% 80%,rgba(0,80,200,.15) 0%,transparent 70%)' }}>
            <Server size={32} style={{ color: 'rgba(0,200,255,.3)', filter: 'drop-shadow(0 0 12px rgba(0,200,255,.4))' }} />
          </div>
        </V2Card>

        {/* System Performance */}
        <V2Card accent="cyan">
          <div className="flex items-center justify-between mb-3">
            <SectionLabel>SYSTEM PERFORMANCE</SectionLabel>
            <span className="text-[9px] font-black" style={{ color: '#00c8ff' }}>REAL TIME</span>
          </div>
          <div className="flex justify-around mb-3">
            <CircularGauge value={Math.round(cpu)}  color="#00c8ff" label="CPU"     size={78} />
            <CircularGauge value={Math.round(mem)}  color="#8b5cf6" label="MEMORY"  size={78} />
            <CircularGauge value={Math.round(netIO)} color="#f59e0b" label="NET I/O" size={78} />
          </div>
          <ResponsiveContainer width="100%" height={60}>
            <AreaChart data={PERF_DATA} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="cpuG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00c8ff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00c8ff" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="memG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="cpu" stroke="#00c8ff" strokeWidth={1.5} fill="url(#cpuG)" dot={false} />
              <Area type="monotone" dataKey="mem" stroke="#8b5cf6" strokeWidth={1.5} fill="url(#memG)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center gap-3 mt-1">
            {[['#00c8ff','CPU'],['#8b5cf6','Memory'],['#f59e0b','Network']].map(([c,l]) => (
              <div key={l} className="flex items-center gap-1">
                <span className="w-3 h-0.5 inline-block rounded" style={{ background: c, boxShadow: `0 0 4px ${c}` }} />
                <span className="text-[9px]" style={{ color: '#2c5472' }}>{l}</span>
              </div>
            ))}
          </div>
        </V2Card>

        {/* AI Model Performance */}
        <V2Card accent="purple">
          <div className="flex items-center justify-between mb-3">
            <SectionLabel>AI MODEL PERFORMANCE</SectionLabel>
            <button className="text-[10px] font-bold" style={{ color: '#00c8ff' }}>View All</button>
          </div>
          <div className="space-y-3">
            {AI_MODELS.map(m => (
              <div key={m.name}>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded flex items-center justify-center"
                      style={{ background: `${m.color}20`, border: `1px solid ${m.color}40` }}>
                      <Brain size={9} style={{ color: m.color }} />
                    </div>
                    <span style={{ color: '#cde8f8' }}>{m.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px]" style={{ color: '#2c5472' }}>{m.reqs}</span>
                    <span className="font-black font-mono" style={{ color: m.color }}>{m.perf}%</span>
                  </div>
                </div>
                <div className="v2-track h-1">
                  <div className="h-1 transition-all duration-1000"
                    style={{ width: `${m.perf}%`, background: `linear-gradient(90deg,${m.color}80,${m.color})`, borderRadius: 4, boxShadow: `0 0 6px ${m.color}60` }} />
                </div>
              </div>
            ))}
          </div>
        </V2Card>

        {/* Security Monitor */}
        <V2Card>
          <SectionLabel>SECURITY MONITOR</SectionLabel>
          <div className="flex flex-col items-center">
            {/* Security gauge */}
            <div className="relative w-28 h-28 mb-2">
              <svg width="112" height="112" viewBox="0 0 112 112" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="56" cy="56" r="44" fill="none" stroke="rgba(0,60,120,.4)" strokeWidth="6" />
                <circle cx="56" cy="56" r="44" fill="none" stroke="#00e896" strokeWidth="6"
                  strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 44 * 0.88} ${2 * Math.PI * 44 * 0.12}`}
                  style={{ filter: 'drop-shadow(0 0 8px rgba(0,232,150,.7))' }} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Shield size={20} style={{ color: '#00e896', filter: 'drop-shadow(0 0 6px rgba(0,232,150,.8))' }} />
                <div className="text-[9px] font-black tracking-widest mt-0.5" style={{ color: '#2c5472' }}>SECURE</div>
              </div>
            </div>
            <div className="text-xs font-bold mb-0.5" style={{ color: '#cde8f8' }}>Overall Security</div>
            <div className="text-base font-black v2-tglow-green" style={{ color: '#00e896' }}>SECURE</div>
            <div className="mt-1 text-xs" style={{ color: '#4a7a9b' }}>Threat Level: <span className="font-bold" style={{ color: '#00e896' }}>LOW</span></div>
          </div>
          {/* Mini chart */}
          <div className="mt-3 h-12">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={PERF_DATA.slice(-12).map((d, i) => ({ i, v: 85 + Math.sin(i) * 8 + Math.random() * 4 }))}>
                <defs>
                  <linearGradient id="secG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#00e896" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#00e896" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="v" stroke="#00e896" strokeWidth={1.5} fill="url(#secG)" dot={false}
                  style={{ filter: 'drop-shadow(0 0 4px rgba(0,232,150,.6))' }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </V2Card>
      </div>

      {/* ── Events + Terminal + Notifications ─────── */}
      <div className="grid grid-cols-3 gap-4">
        {/* Events */}
        <V2Card>
          <div className="flex items-center justify-between mb-3">
            <SectionLabel>UPCOMING EVENTS</SectionLabel>
            <button className="text-[10px] font-bold" style={{ color: '#00c8ff' }}>View Calendar</button>
          </div>
          <div className="space-y-2">
            {[
              { month: 'JUN', day: '02', title: 'System Maintenance', sub: '02:00 AM – 04:00 AM UTC', color: '#f59e0b' },
              { month: 'JUN', day: '05', title: 'AI Model v3 Deploy',  sub: '10:00 AM UTC',           color: '#8b5cf6' },
              { month: 'JUN', day: '08', title: 'Security Audit',      sub: '09:00 AM – 05:00 PM',    color: '#00c8ff' },
              { month: 'JUN', day: '15', title: 'Q2 Board Review',     sub: '02:00 PM UTC',           color: '#00e5b0' },
            ].map(e => (
              <div key={e.title} className="flex items-center gap-3 p-2.5 rounded-xl transition-all hover:bg-[rgba(0,80,180,.08)]">
                <div className="w-10 h-10 rounded-xl flex flex-col items-center justify-center shrink-0"
                  style={{ background: `${e.color}15`, border: `1px solid ${e.color}28` }}>
                  <div className="text-[9px] font-bold tracking-wider" style={{ color: e.color }}>{e.month}</div>
                  <div className="text-base font-black leading-tight text-white">{e.day}</div>
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">{e.title}</div>
                  <div className="text-[10px] truncate mt-0.5" style={{ color: '#4a7a9b' }}>{e.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </V2Card>

        {/* Quick Terminal */}
        <V2Card accent="cyan">
          <SectionLabel>QUICK ACCESS TERMINAL</SectionLabel>
          <div className="grid grid-cols-3 gap-2">
            {TERMINAL_CMDS.map(c => (
              <button key={c.label}
                className="flex flex-col items-center gap-2 p-3 rounded-xl transition-all hover:-translate-y-0.5 hover:opacity-90"
                style={{ background: 'rgba(0,30,70,.55)', border: `1px solid ${c.color}22` }}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: `${c.color}18`, border: `1px solid ${c.color}30` }}>
                  <c.icon size={16} style={{ color: c.color, filter: `drop-shadow(0 0 5px ${c.color})` }} />
                </div>
                <span className="text-[10px] font-semibold text-center leading-tight" style={{ color: '#cde8f8' }}>{c.label}</span>
              </button>
            ))}
          </div>
          {/* Terminal prompt */}
          <div className="mt-3 p-2.5 rounded-xl" style={{ background: 'rgba(0,10,25,.7)', border: '1px solid rgba(0,140,220,.12)' }}>
            <div className="font-mono text-[10px] flex items-center gap-2">
              <span style={{ color: '#00e896' }}>stark@ai-core</span>
              <span style={{ color: '#2c5472' }}>:</span>
              <span style={{ color: '#00c8ff' }}>~</span>
              <span style={{ color: '#2c5472' }}>$</span>
              <span className="text-white"> system status --all</span>
              <span className="animate-pulse" style={{ color: '#00c8ff' }}>▋</span>
            </div>
            <div className="font-mono text-[10px] mt-1" style={{ color: '#00e896' }}>
              ✓ All 12 services operational
            </div>
          </div>
        </V2Card>

        {/* Notifications */}
        <V2Card>
          <div className="flex items-center justify-between mb-3">
            <SectionLabel>SYSTEM NOTIFICATIONS</SectionLabel>
            <button className="text-[10px] font-bold" style={{ color: '#00c8ff' }}>View All</button>
          </div>
          <div className="space-y-2">
            {NOTIFICATIONS.map((n, i) => {
              const cfg = {
                error:   { color: '#ff2d55', bg: 'rgba(255,45,85,.08)',   border: 'rgba(255,45,85,.2)',   icon: AlertTriangle },
                warn:    { color: '#f59e0b', bg: 'rgba(245,158,11,.08)',  border: 'rgba(245,158,11,.2)',  icon: AlertTriangle },
                success: { color: '#00e896', bg: 'rgba(0,232,150,.08)',   border: 'rgba(0,232,150,.2)',   icon: CheckCircle },
                info:    { color: '#00c8ff', bg: 'rgba(0,200,255,.08)',   border: 'rgba(0,200,255,.2)',   icon: Activity },
              }[n.level]
              return (
                <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-xl"
                  style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
                  <cfg.icon size={13} className="shrink-0 mt-0.5" style={{ color: cfg.color }} />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold truncate" style={{ color: '#cde8f8' }}>{n.title}</div>
                    <div className="text-[10px] truncate mt-0.5" style={{ color: '#4a7a9b' }}>{n.sub}</div>
                  </div>
                  <span className="text-[10px] shrink-0" style={{ color: '#2c5472' }}>{n.time}</span>
                </div>
              )
            })}
          </div>
        </V2Card>
      </div>
    </div>
  )
}
