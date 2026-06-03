import { useState } from 'react'
import {
  TrendingUp, TrendingDown, Users, ShoppingCart, DollarSign,
  Eye, MousePointer, Clock, Globe, Smartphone, Monitor, Tablet,
  ArrowUpRight, ArrowDownRight, BarChart2, RefreshCw
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import Breadcrumb from '../../components/ui/Breadcrumb'
import Card, { CardHeader } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { cn } from '../../utils/cn'

// ─── Data ──────────────────────────────────────────────────────────────────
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
  { week: 'W1', newUsers: 420, activeUsers: 2800, churned: 85 },
  { week: 'W2', newUsers: 380, activeUsers: 3100, churned: 72 },
  { week: 'W3', newUsers: 510, activeUsers: 3400, churned: 91 },
  { week: 'W4', newUsers: 470, activeUsers: 3200, churned: 68 },
  { week: 'W5', newUsers: 620, activeUsers: 3750, churned: 104 },
  { week: 'W6', newUsers: 580, activeUsers: 4100, churned: 89 },
  { week: 'W7', newUsers: 710, activeUsers: 4400, churned: 76 },
  { week: 'W8', newUsers: 680, activeUsers: 4650, churned: 98 },
]

const TRAFFIC_DATA = [
  { name: 'Organic Search', value: 38, color: '#6366f1' },
  { name: 'Direct',         value: 24, color: '#8b5cf6' },
  { name: 'Social Media',   value: 18, color: '#06b6d4' },
  { name: 'Referral',       value: 12, color: '#10b981' },
  { name: 'Email',          value:  8, color: '#f59e0b' },
]

const DEVICE_DATA = [
  { name: 'Desktop', value: 54, icon: Monitor,    color: '#6366f1' },
  { name: 'Mobile',  value: 36, icon: Smartphone, color: '#8b5cf6' },
  { name: 'Tablet',  value: 10, icon: Tablet,     color: '#06b6d4' },
]

const TOP_PAGES = [
  { page: '/dashboard',        views: 48320, bounce: '24%', avgTime: '4m 12s', trend: 'up' },
  { page: '/pricing',          views: 31870, bounce: '38%', avgTime: '2m 45s', trend: 'up' },
  { page: '/features',         views: 19650, bounce: '41%', avgTime: '3m 08s', trend: 'down' },
  { page: '/docs',             views: 22300, bounce: '29%', avgTime: '6m 21s', trend: 'up' },
  { page: '/users',            views: 14200, bounce: '18%', avgTime: '5m 44s', trend: 'up' },
  { page: '/blog',             views: 12480, bounce: '52%', avgTime: '1m 58s', trend: 'down' },
  { page: '/auth/login',       views: 10940, bounce: '45%', avgTime: '1m 12s', trend: 'down' },
  { page: '/about',            views:  8760, bounce: '61%', avgTime: '1m 34s', trend: 'up' },
]

const CONVERSION_FUNNEL = [
  { label: 'Visitors',      value: 48320, pct: 100 },
  { label: 'Sign-ups',      value: 12840, pct:  26.6 },
  { label: 'Activated',     value:  7210, pct:  14.9 },
  { label: 'Paid',          value:  2890, pct:   6.0 },
  { label: 'Retained',      value:  2340, pct:   4.8 },
]

const COUNTRY_DATA = [
  { country: 'United States', flag: '🇺🇸', users: 14280, pct: 34 },
  { country: 'India',         flag: '🇮🇳', users:  8920, pct: 21 },
  { country: 'United Kingdom',flag: '🇬🇧', users:  5340, pct: 13 },
  { country: 'Germany',       flag: '🇩🇪', users:  3890, pct:  9 },
  { country: 'Canada',        flag: '🇨🇦', users:  2960, pct:  7 },
  { country: 'Australia',     flag: '🇦🇺', users:  2140, pct:  5 },
]

const TOOLTIP_STYLE = {
  contentStyle: { background: '#1f2937', border: '1px solid #374151', borderRadius: 12, fontSize: 12, color: '#f3f4f6' },
  itemStyle: { color: '#d1d5db' },
  cursor: { fill: 'rgba(99,102,241,0.08)' },
}

function MetricCard({ title, value, sub, change, changeType, icon: Icon, color }) {
  const up = changeType === 'up'
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between mb-3">
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', color)}>
          <Icon size={18} className="text-white" />
        </div>
        <div className={cn('flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full',
          up ? 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400'
             : 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-400'
        )}>
          {up ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
          {change}
        </div>
      </div>
      <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{value}</p>
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-0.5">{title}</p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </div>
  )
}

const PERIODS = [
  { label: '7D',  key: '7d' },
  { label: '30D', key: '30d' },
  { label: '90D', key: '90d' },
  { label: '1Y',  key: '1y' },
]

export default function AnalyticsPage() {
  const [period, setPeriod] = useState('30d')

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Breadcrumb items={[{ label: 'Analytics' }]} />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">Analytics</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Performance overview · Last updated just now</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5 bg-gray-100 dark:bg-gray-700 rounded-xl p-1">
            {PERIODS.map(p => (
              <button key={p.key} onClick={() => setPeriod(p.key)}
                className={cn('px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors',
                  period === p.key
                    ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-sm'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                )}>
                {p.label}
              </button>
            ))}
          </div>
          <Button size="sm" variant="outline" leftIcon={RefreshCw}>Refresh</Button>
        </div>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Total Revenue"     value="$98,400"  sub="This month"       change="+18.2%" changeType="up"   icon={DollarSign}   color="bg-gradient-to-br from-primary-500 to-primary-700" />
        <MetricCard title="Total Users"       value="48,320"   sub="Registered users" change="+12.4%" changeType="up"   icon={Users}        color="bg-gradient-to-br from-green-500 to-green-700" />
        <MetricCard title="Page Views"        value="1.24M"    sub="Across all pages" change="+8.7%"  changeType="up"   icon={Eye}          color="bg-gradient-to-br from-cyan-500 to-cyan-700" />
        <MetricCard title="Bounce Rate"       value="34.2%"    sub="vs 38.1% last mo" change="-3.9%"  changeType="up"   icon={MousePointer} color="bg-gradient-to-br from-violet-500 to-violet-700" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Avg Session"       value="4m 38s"   sub="Per user"         change="+0:24"  changeType="up"   icon={Clock}        color="bg-gradient-to-br from-amber-500 to-amber-700" />
        <MetricCard title="Conversions"       value="2,890"    sub="Paid users"       change="+6.1%"  changeType="up"   icon={ShoppingCart} color="bg-gradient-to-br from-pink-500 to-pink-700" />
        <MetricCard title="Conversion Rate"   value="6.0%"     sub="Visitors→Paid"    change="+0.4%"  changeType="up"   icon={TrendingUp}   color="bg-gradient-to-br from-teal-500 to-teal-700" />
        <MetricCard title="Churn Rate"        value="2.3%"     sub="Monthly churn"    change="+0.2%"  changeType="down" icon={TrendingDown} color="bg-gradient-to-br from-red-500 to-red-700" />
      </div>

      {/* Revenue chart */}
      <Card>
        <CardHeader title="Revenue & Expenses" description="Monthly breakdown for 2026" />
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={REVENUE_DATA} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" strokeOpacity={0.5} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip {...TOOLTIP_STYLE} formatter={v => [`$${v.toLocaleString()}`, '']} />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
            <Area type="monotone" dataKey="revenue"  name="Revenue"  stroke="#6366f1" fill="url(#revGrad)"  strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="profit"   name="Profit"   stroke="#10b981" fill="url(#profGrad)" strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#f59e0b" fill="none" strokeWidth={2} strokeDasharray="5 3" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* User growth */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader title="User Growth" description="New vs active users by week" />
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={USER_DATA} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" strokeOpacity={0.5} />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <Tooltip {...TOOLTIP_STYLE} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="newUsers"    name="New Users"    fill="#6366f1" radius={[4,4,0,0]} />
                <Bar dataKey="activeUsers" name="Active Users" fill="#8b5cf6" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Traffic sources */}
        <Card>
          <CardHeader title="Traffic Sources" description="Where visitors come from" />
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={TRAFFIC_DATA} cx="50%" cy="50%" outerRadius={65} innerRadius={38} dataKey="value" paddingAngle={3}>
                {TRAFFIC_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip {...TOOLTIP_STYLE} formatter={v => [`${v}%`, '']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {TRAFFIC_DATA.map(src => (
              <div key={src.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: src.color }} />
                  <span className="text-gray-600 dark:text-gray-400">{src.name}</span>
                </div>
                <span className="font-semibold text-gray-700 dark:text-gray-300">{src.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Top pages */}
        <div className="lg:col-span-2">
          <Card padding={false}>
            <div className="p-5 pb-3">
              <CardHeader title="Top Pages" description="Most visited pages this period" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
                    {['Page', 'Views', 'Bounce Rate', 'Avg Time'].map(h => (
                      <th key={h} className="px-5 py-2.5 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                  {TOP_PAGES.map(row => (
                    <tr key={row.page} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          {row.trend === 'up'
                            ? <ArrowUpRight size={13} className="text-green-500 shrink-0" />
                            : <ArrowDownRight size={13} className="text-red-400 shrink-0" />}
                          <span className="text-sm font-mono text-primary-600 dark:text-primary-400">{row.page}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300">{row.views.toLocaleString()}</td>
                      <td className="px-5 py-3 text-sm text-gray-500 dark:text-gray-400">{row.bounce}</td>
                      <td className="px-5 py-3 text-sm text-gray-500 dark:text-gray-400">{row.avgTime}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Right column: Devices + Countries */}
        <div className="space-y-4">
          {/* Devices */}
          <Card>
            <CardHeader title="Devices" description="Session breakdown" />
            <div className="space-y-3">
              {DEVICE_DATA.map(d => {
                const Icon = d.icon
                return (
                  <div key={d.name}>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <div className="flex items-center gap-2">
                        <Icon size={13} className="text-gray-400" />
                        <span className="font-medium text-gray-600 dark:text-gray-400">{d.name}</span>
                      </div>
                      <span className="font-semibold text-gray-700 dark:text-gray-300">{d.value}%</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${d.value}%`, backgroundColor: d.color }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>

          {/* Countries */}
          <Card>
            <CardHeader title="Top Countries" description="By active users" />
            <div className="space-y-2.5">
              {COUNTRY_DATA.map(c => (
                <div key={c.country} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-base shrink-0">{c.flag}</span>
                    <span className="text-xs text-gray-600 dark:text-gray-400 truncate">{c.country}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="w-16 h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-primary-400 rounded-full" style={{ width: `${c.pct}%` }} />
                    </div>
                    <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 w-8 text-right">{c.pct}%</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Conversion funnel */}
      <Card>
        <CardHeader title="Conversion Funnel" description="Visitor to paid customer journey" />
        <div className="flex flex-col sm:flex-row items-stretch gap-0 mt-2">
          {CONVERSION_FUNNEL.map((step, i) => {
            const colors = ['bg-primary-600','bg-primary-500','bg-violet-500','bg-purple-500','bg-indigo-500']
            return (
              <div key={step.label} className="flex-1 flex flex-col items-center gap-2 relative group">
                <div className={cn('w-full h-14 flex items-center justify-center text-white text-sm font-bold rounded-xl mx-0.5', colors[i])}
                  style={{ opacity: 0.3 + (step.pct / 100) * 0.7 }}>
                  {step.pct.toFixed(1)}%
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">{step.label}</p>
                  <p className="text-xs text-gray-400">{step.value.toLocaleString()}</p>
                </div>
                {i < CONVERSION_FUNNEL.length - 1 && (
                  <div className="hidden sm:block absolute right-0 top-5 w-0 h-0 border-y-[16px] border-y-transparent border-l-[10px] border-l-gray-200 dark:border-l-gray-700 z-10 translate-x-full" />
                )}
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
