import { useState } from 'react'
import {
  TrendingUp, TrendingDown, Users, ShoppingCart, DollarSign,
  Eye, MousePointer, Clock, Globe, Smartphone, Monitor, Tablet,
  ArrowUpRight, ArrowDownRight, RefreshCw, BarChart2, Activity,
  Zap, Filter, Download
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { cn } from '../../utils/cn'

// ── Data ─────────────────────────────────────────────────────────────────────
const REVENUE_DATA = [
  { month: 'Jan', revenue: 42000, expenses: 28000, profit: 14000 },
  { month: 'Feb', revenue: 38500, expenses: 25000, profit: 13500 },
  { month: 'Mar', revenue: 51000, expenses: 31000, profit: 20000 },
  { month: 'Apr', revenue: 47800, expenses: 29500, profit: 18300 },
  { month: 'May', revenue: 63200, expenses: 35000, profit: 28200 },
  { month: 'Jun', revenue: 58400, expenses: 33000, profit: 25400 },
  { month: 'Jul', revenue: 71000, expenses: 38000, profit: 33000 },
  { month: 'Aug', revenue: 68500, expenses: 36500, profit: 32000 },
  { month: 'Sep', revenue: 79200, expenses: 41000, profit: 38200 },
  { month: 'Oct', revenue: 84600, expenses: 43000, profit: 41600 },
  { month: 'Nov', revenue: 91000, expenses: 46000, profit: 45000 },
  { month: 'Dec', revenue: 98400, expenses: 49000, profit: 49400 },
]

const USER_DATA = [
  { week: 'W1', newUsers: 420,  activeUsers: 2800, churned: 85 },
  { week: 'W2', newUsers: 380,  activeUsers: 3100, churned: 72 },
  { week: 'W3', newUsers: 510,  activeUsers: 3400, churned: 91 },
  { week: 'W4', newUsers: 470,  activeUsers: 3200, churned: 68 },
  { week: 'W5', newUsers: 620,  activeUsers: 3750, churned: 104 },
  { week: 'W6', newUsers: 580,  activeUsers: 4100, churned: 89 },
  { week: 'W7', newUsers: 710,  activeUsers: 4400, churned: 76 },
  { week: 'W8', newUsers: 680,  activeUsers: 4650, churned: 98 },
]

const TRAFFIC_DATA = [
  { name: 'Organic Search', value: 38, color: '#00c8ff' },
  { name: 'Direct',         value: 24, color: '#8b5cf6' },
  { name: 'Social Media',   value: 18, color: '#00e5b0' },
  { name: 'Referral',       value: 12, color: '#f59e0b' },
  { name: 'Email',          value:  8, color: '#e879f9' },
]

const DEVICE_DATA = [
  { name: 'Desktop', value: 54, icon: Monitor,    color: '#00c8ff' },
  { name: 'Mobile',  value: 36, icon: Smartphone, color: '#8b5cf6' },
  { name: 'Tablet',  value: 10, icon: Tablet,     color: '#00e5b0' },
]

const TOP_PAGES = [
  { page: '/dashboard',  views: 48320, bounce: '24%', avgTime: '4m 12s', trend: 'up' },
  { page: '/pricing',    views: 31870, bounce: '38%', avgTime: '2m 45s', trend: 'up' },
  { page: '/features',   views: 19650, bounce: '41%', avgTime: '3m 08s', trend: 'down' },
  { page: '/docs',       views: 22300, bounce: '29%', avgTime: '6m 21s', trend: 'up' },
  { page: '/users',      views: 14200, bounce: '18%', avgTime: '5m 44s', trend: 'up' },
  { page: '/blog',       views: 12480, bounce: '52%', avgTime: '1m 58s', trend: 'down' },
  { page: '/auth/login', views: 10940, bounce: '45%', avgTime: '1m 12s', trend: 'down' },
  { page: '/about',      views:  8760, bounce: '61%', avgTime: '1m 34s', trend: 'up' },
]

const FUNNEL = [
  { label: 'Visitors',  value: 48320, pct: 100,  color: '#00c8ff' },
  { label: 'Sign-ups',  value: 12840, pct: 26.6, color: '#0090ee' },
  { label: 'Activated', value:  7210, pct: 14.9, color: '#8b5cf6' },
  { label: 'Paid',      value:  2890, pct:  6.0, color: '#00e5b0' },
  { label: 'Retained',  value:  2340, pct:  4.8, color: '#00e896' },
]

const COUNTRIES = [
  { country: 'United States', flag: '🇺🇸', users: 14280, pct: 34, color: '#00c8ff' },
  { country: 'India',         flag: '🇮🇳', users:  8920, pct: 21, color: '#8b5cf6' },
  { country: 'United Kingdom',flag: '🇬🇧', users:  5340, pct: 13, color: '#00e5b0' },
  { country: 'Germany',       flag: '🇩🇪', users:  3890, pct:  9, color: '#f59e0b' },
  { country: 'Canada',        flag: '🇨🇦', users:  2960, pct:  7, color: '#e879f9' },
  { country: 'Australia',     flag: '🇦🇺', users:  2140, pct:  5, color: '#00c8ff' },
]

const METRICS = [
  { title: 'Total Revenue',   value: '$98,400', sub: 'This month',       change: '+18.2%', up: true,  icon: DollarSign,   color: '#00c8ff' },
  { title: 'Total Users',     value: '48,320',  sub: 'Registered users', change: '+12.4%', up: true,  icon: Users,        color: '#8b5cf6' },
  { title: 'Page Views',      value: '1.24M',   sub: 'Across all pages', change: '+8.7%',  up: true,  icon: Eye,          color: '#00e5b0' },
  { title: 'Bounce Rate',     value: '34.2%',   sub: 'vs 38.1% last mo', change: '-3.9%',  up: true,  icon: MousePointer, color: '#f59e0b' },
  { title: 'Avg Session',     value: '4m 38s',  sub: 'Per user',         change: '+0:24',  up: true,  icon: Clock,        color: '#e879f9' },
  { title: 'Conversions',     value: '2,890',   sub: 'Paid users',       change: '+6.1%',  up: true,  icon: ShoppingCart, color: '#00c8ff' },
  { title: 'Conversion Rate', value: '6.0%',    sub: 'Visitors → Paid',  change: '+0.4%',  up: true,  icon: TrendingUp,   color: '#00e5b0' },
  { title: 'Churn Rate',      value: '2.3%',    sub: 'Monthly churn',    change: '+0.2%',  up: false, icon: TrendingDown, color: '#ff2d55' },
]

const TOOLTIP = {
  contentStyle: {
    background: '#081528', border: '1px solid rgba(0,180,255,.2)',
    borderRadius: 10, color: '#cde8f8', fontSize: 11,
    boxShadow: '0 8px 32px rgba(0,0,0,.55)',
  },
  itemStyle: { color: '#cde8f8' },
  labelStyle: { color: '#4a7a9b' },
  cursor: { fill: 'rgba(0,180,255,.04)' },
}

const PERIODS = ['7D', '30D', '90D', '1Y']

// ── Sub-components ────────────────────────────────────────────────────────────
function SectionLabel({ children }) {
  return <div className="text-[9px] font-black tracking-[.25em] mb-3" style={{ color: '#2c5472' }}>{children}</div>
}

function MetricCard({ m }) {
  return (
    <div className="v2-card p-4 group cursor-pointer"
      style={{ borderColor: `${m.color}22` }}>
      <div className="flex items-start justify-between mb-3">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: `${m.color}18`, border: `1px solid ${m.color}30` }}>
          <m.icon size={16} style={{ color: m.color, filter: `drop-shadow(0 0 5px ${m.color})` }} />
        </div>
        <span className={cn('flex items-center gap-0.5 text-[11px] font-bold px-2 py-0.5 rounded-full',
          m.up ? 'text-[#00e896]' : 'text-[#ff2d55]')}
          style={{ background: m.up ? 'rgba(0,232,150,.1)' : 'rgba(255,45,85,.1)' }}>
          {m.up ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
          {m.change}
        </span>
      </div>
      <div className="text-xl font-black font-mono text-white" style={{ textShadow: `0 0 18px ${m.color}45` }}>
        {m.value}
      </div>
      <div className="text-xs font-semibold mt-0.5" style={{ color: '#cde8f8' }}>{m.title}</div>
      <div className="text-[10px] mt-0.5" style={{ color: '#2c5472' }}>{m.sub}</div>
    </div>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function AnalyticsV2() {
  const [period, setPeriod] = useState('30D')

  return (
    <div className="p-5 space-y-4 v2-fade-in">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[9px] font-black tracking-[.2em] mb-1" style={{ color: '#2c5472' }}>
            ANALYTICS INTELLIGENCE
          </div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            Analytics
            <span className="text-xs font-bold px-2 py-0.5 rounded-full"
              style={{ background: 'rgba(0,200,255,.1)', color: '#00c8ff', border: '1px solid rgba(0,200,255,.25)' }}>
              LIVE
            </span>
          </h1>
          <p className="text-sm mt-0.5" style={{ color: '#4a7a9b' }}>
            Performance overview · Last updated just now
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* Period selector */}
          <div className="flex items-center gap-0.5 p-1 rounded-xl"
            style={{ background: 'rgba(0,30,70,.6)', border: '1px solid rgba(0,140,220,.12)' }}>
            {PERIODS.map(p => (
              <button key={p} onClick={() => setPeriod(p)}
                className="px-3 py-1.5 text-xs font-bold rounded-lg transition-all"
                style={period === p
                  ? { background: 'rgba(0,200,255,.15)', color: '#00c8ff', border: '1px solid rgba(0,200,255,.3)' }
                  : { color: '#4a7a9b' }}>
                {p}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold v2-btn-ghost">
            <Filter size={13} /> Filter
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold v2-btn-ghost">
            <Download size={13} /> Export
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold v2-btn">
            <RefreshCw size={13} /> Refresh
          </button>
        </div>
      </div>

      {/* KPI grid */}
      <div className="grid grid-cols-4 gap-3">
        {METRICS.slice(0, 4).map(m => <MetricCard key={m.title} m={m} />)}
      </div>
      <div className="grid grid-cols-4 gap-3">
        {METRICS.slice(4).map(m => <MetricCard key={m.title} m={m} />)}
      </div>

      {/* Revenue chart */}
      <div className="v2-card v2-card-cyan p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <SectionLabel>REVENUE INTELLIGENCE</SectionLabel>
            <div className="text-base font-black text-white">Revenue &amp; Expenses</div>
            <div className="text-xs mt-0.5" style={{ color: '#4a7a9b' }}>Monthly breakdown for 2026</div>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            {[['#00c8ff','Revenue'],['#00e896','Profit'],['#f59e0b','Expenses']].map(([c,l]) => (
              <div key={l} className="flex items-center gap-1.5">
                <span className="w-4 h-0.5 inline-block rounded" style={{ background: c, boxShadow: `0 0 4px ${c}` }} />
                <span style={{ color: '#4a7a9b' }}>{l}</span>
              </div>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={REVENUE_DATA} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
            <defs>
              {[['revG','#00c8ff'],['profG','#00e896'],['expG','#f59e0b']].map(([id, c]) => (
                <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={c} stopOpacity={0.22} />
                  <stop offset="95%" stopColor={c} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,100,180,.1)" />
            <XAxis dataKey="month" tick={{ fill: '#2c5472', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#2c5472', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip {...TOOLTIP} formatter={v => [`$${v.toLocaleString()}`, '']} />
            <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#f59e0b" fill="url(#expG)" strokeWidth={1.5} strokeDasharray="5 3" dot={false} />
            <Area type="monotone" dataKey="profit"   name="Profit"   stroke="#00e896" fill="url(#profG)" strokeWidth={2} dot={false} style={{ filter: 'drop-shadow(0 0 4px rgba(0,232,150,.5))' }} />
            <Area type="monotone" dataKey="revenue"  name="Revenue"  stroke="#00c8ff" fill="url(#revG)"  strokeWidth={2.5} dot={false} style={{ filter: 'drop-shadow(0 0 6px rgba(0,200,255,.6))' }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* User growth + Traffic */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 v2-card p-4">
          <SectionLabel>USER GROWTH MATRIX</SectionLabel>
          <div className="text-sm font-bold text-white mb-1">New vs Active Users</div>
          <div className="text-xs mb-3" style={{ color: '#4a7a9b' }}>Weekly user acquisition & retention</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={USER_DATA} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
              <defs>
                {[['barNew','#00c8ff'],['barAct','#8b5cf6']].map(([id,c]) => (
                  <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor={c} stopOpacity={0.9} />
                    <stop offset="95%" stopColor={c} stopOpacity={0.5} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,100,180,.1)" />
              <XAxis dataKey="week" tick={{ fill: '#2c5472', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#2c5472', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip {...TOOLTIP} />
              <Bar dataKey="newUsers"    name="New Users"    fill="url(#barNew)" radius={[4,4,0,0]}
                style={{ filter: 'drop-shadow(0 0 4px rgba(0,200,255,.4))' }} />
              <Bar dataKey="activeUsers" name="Active Users" fill="url(#barAct)" radius={[4,4,0,0]}
                style={{ filter: 'drop-shadow(0 0 4px rgba(139,92,246,.4))' }} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 mt-2">
            {[['#00c8ff','New Users'],['#8b5cf6','Active Users']].map(([c,l]) => (
              <div key={l} className="flex items-center gap-1.5 text-[11px]">
                <span className="w-3 h-3 rounded-sm inline-block" style={{ background: c, boxShadow: `0 0 4px ${c}` }} />
                <span style={{ color: '#4a7a9b' }}>{l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic sources */}
        <div className="v2-card v2-card-purple p-4">
          <SectionLabel>TRAFFIC SOURCES</SectionLabel>
          <div className="text-sm font-bold text-white mb-3">Where visitors come from</div>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <defs>
                {TRAFFIC_DATA.map(t => (
                  <filter key={t.name} id={`gf-${t.name.replace(/\s/g,'')}`}>
                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                  </filter>
                ))}
              </defs>
              <Pie data={TRAFFIC_DATA} cx="50%" cy="50%" outerRadius={60} innerRadius={36}
                dataKey="value" paddingAngle={3}>
                {TRAFFIC_DATA.map((t, i) => (
                  <Cell key={i} fill={t.color}
                    style={{ filter: `drop-shadow(0 0 6px ${t.color})` }} />
                ))}
              </Pie>
              <Tooltip {...TOOLTIP} formatter={v => [`${v}%`, '']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-1">
            {TRAFFIC_DATA.map(s => (
              <div key={s.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full shrink-0"
                    style={{ background: s.color, boxShadow: `0 0 5px ${s.color}` }} />
                  <span className="text-xs" style={{ color: '#cde8f8' }}>{s.name}</span>
                </div>
                <span className="text-xs font-black font-mono" style={{ color: s.color }}>{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top pages + Devices + Countries */}
      <div className="grid grid-cols-3 gap-4">
        {/* Top pages */}
        <div className="col-span-2 v2-card overflow-hidden p-0">
          <div className="p-4 pb-2">
            <SectionLabel>TOP PAGES ANALYSIS</SectionLabel>
            <div className="text-sm font-bold text-white">Most Visited Pages</div>
            <div className="text-xs mt-0.5" style={{ color: '#4a7a9b' }}>This period</div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(0,140,220,.1)', background: 'rgba(0,30,70,.4)' }}>
                  {['Page', 'Views', 'Bounce', 'Avg Time'].map(h => (
                    <th key={h} className="px-4 py-2.5 text-left text-[9px] font-black tracking-[.15em]"
                      style={{ color: '#2c5472' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TOP_PAGES.map((row, i) => (
                  <tr key={row.page}
                    className="transition-colors group"
                    style={{
                      borderBottom: '1px solid rgba(0,80,150,.08)',
                      background: i % 2 === 0 ? 'transparent' : 'rgba(0,20,50,.2)',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,80,180,.07)'}
                    onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? 'transparent' : 'rgba(0,20,50,.2)'}
                  >
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        {row.trend === 'up'
                          ? <ArrowUpRight size={12} style={{ color: '#00e896' }} />
                          : <ArrowDownRight size={12} style={{ color: '#ff2d55' }} />}
                        <span className="text-xs font-mono font-semibold" style={{ color: '#00c8ff' }}>{row.page}</span>
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-xs font-black font-mono text-white">{row.views.toLocaleString()}</td>
                    <td className="px-4 py-2.5 text-xs" style={{ color: '#4a7a9b' }}>{row.bounce}</td>
                    <td className="px-4 py-2.5 text-xs" style={{ color: '#4a7a9b' }}>{row.avgTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Devices + Countries */}
        <div className="space-y-4">
          {/* Devices */}
          <div className="v2-card p-4">
            <SectionLabel>DEVICE BREAKDOWN</SectionLabel>
            <div className="space-y-3">
              {DEVICE_DATA.map(d => (
                <div key={d.name}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <div className="flex items-center gap-2">
                      <d.icon size={13} style={{ color: d.color }} />
                      <span style={{ color: '#cde8f8' }}>{d.name}</span>
                    </div>
                    <span className="font-black font-mono" style={{ color: d.color }}>{d.value}%</span>
                  </div>
                  <div className="v2-track h-1.5">
                    <div className="h-1.5 transition-all duration-1000 rounded"
                      style={{
                        width: `${d.value}%`,
                        background: `linear-gradient(90deg,${d.color}80,${d.color})`,
                        boxShadow: `0 0 8px ${d.color}60`,
                      }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Countries */}
          <div className="v2-card p-4">
            <SectionLabel>TOP COUNTRIES</SectionLabel>
            <div className="space-y-2.5">
              {COUNTRIES.map(c => (
                <div key={c.country} className="flex items-center gap-2">
                  <span className="text-base shrink-0">{c.flag}</span>
                  <span className="flex-1 text-xs truncate" style={{ color: '#cde8f8' }}>{c.country}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="w-14 v2-track h-1">
                      <div className="h-1 rounded" style={{
                        width: `${c.pct}%`,
                        background: `linear-gradient(90deg,${c.color}70,${c.color})`,
                        boxShadow: `0 0 6px ${c.color}50`,
                      }} />
                    </div>
                    <span className="text-[10px] font-black font-mono w-7 text-right" style={{ color: c.color }}>{c.pct}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Conversion funnel */}
      <div className="v2-card p-4">
        <SectionLabel>CONVERSION INTELLIGENCE</SectionLabel>
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm font-bold text-white">Conversion Funnel</div>
          <div className="text-xs" style={{ color: '#4a7a9b' }}>Visitor → Paid customer journey</div>
        </div>
        <div className="flex items-stretch gap-1">
          {FUNNEL.map((step, i) => (
            <div key={step.label} className="flex-1 flex flex-col items-center gap-2 relative group">
              {/* Bar */}
              <div className="w-full rounded-xl flex items-center justify-center text-white text-sm font-black"
                style={{
                  height: `${Math.max(36, step.pct * 0.8)}px`,
                  background: `linear-gradient(180deg,${step.color}40,${step.color}18)`,
                  border: `1px solid ${step.color}35`,
                  boxShadow: `0 0 20px ${step.color}18, inset 0 1px 0 ${step.color}30`,
                  transition: 'all .3s',
                }}>
                <span style={{ color: step.color, textShadow: `0 0 12px ${step.color}` }}>
                  {step.pct.toFixed(1)}%
                </span>
              </div>
              {/* Arrow connector */}
              {i < FUNNEL.length - 1 && (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full z-10 text-[10px]"
                  style={{ color: '#2c5472' }}>›</div>
              )}
              <div className="text-center">
                <p className="text-xs font-bold" style={{ color: '#cde8f8' }}>{step.label}</p>
                <p className="text-[10px] font-mono" style={{ color: '#2c5472' }}>
                  {step.value.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
