import {
  BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis
} from 'recharts'
import Card, { CardHeader } from '../ui/Card'

const COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6', '#ec4899']
const GRID_COLOR = 'rgba(156,163,175,0.2)'

const tooltipStyle = {
  contentStyle: {
    backgroundColor: '#1f2937',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '12px',
    color: '#f9fafb',
    fontSize: '12px',
    boxShadow: '0 10px 25px -5px rgba(0,0,0,0.3)',
  },
  labelStyle: { color: '#d1d5db', marginBottom: '4px', fontWeight: 500 },
  itemStyle: { color: '#f9fafb' },
  cursor: { fill: 'rgba(255,255,255,0.05)' },
}

export function RevenueBarChart({ data, title = 'Revenue Overview' }) {
  return (
    <Card>
      <CardHeader title={title} description="Monthly revenue breakdown" />
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -15 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={GRID_COLOR} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
          <Tooltip {...tooltipStyle} formatter={(v) => [`$${v.toLocaleString()}`, 'Revenue']} />
          <Bar dataKey="revenue" fill="#6366f1" radius={[6, 6, 0, 0]} maxBarSize={48} />
          <Bar dataKey="expenses" fill="#e0e7ff" radius={[6, 6, 0, 0]} maxBarSize={48} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}

export function UserGrowthLineChart({ data, title = 'User Growth' }) {
  return (
    <Card>
      <CardHeader title={title} description="Active users over time" />
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -15 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={GRID_COLOR} />
          <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <Tooltip {...tooltipStyle} />
          <Legend iconType="circle" iconSize={8} />
          <Line type="monotone" dataKey="users" stroke="#6366f1" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: '#6366f1' }} name="Total Users" />
          <Line type="monotone" dataKey="active" stroke="#22c55e" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: '#22c55e' }} name="Active" />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}

export function SalesAreaChart({ data, title = 'Sales Trend' }) {
  return (
    <Card>
      <CardHeader title={title} description="Weekly sales performance" />
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -15 }}>
          <defs>
            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#22c55e" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={GRID_COLOR} />
          <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <Tooltip {...tooltipStyle} />
          <Legend iconType="circle" iconSize={8} />
          <Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={2.5} fill="url(#colorSales)" name="Sales" />
          <Area type="monotone" dataKey="orders" stroke="#22c55e" strokeWidth={2.5} fill="url(#colorOrders)" name="Orders" />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  )
}

export function TrafficPieChart({ data, title = 'Traffic Sources' }) {
  const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    if (percent < 0.05) return null
    const RADIAN = Math.PI / 180
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5
    const x = cx + radius * Math.cos(-midAngle * RADIAN)
    const y = cy + radius * Math.sin(-midAngle * RADIAN)
    return <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>{`${(percent*100).toFixed(0)}%`}</text>
  }

  return (
    <Card>
      <CardHeader title={title} description="By channel" />
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={renderLabel} labelLine={false}>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip
            {...tooltipStyle}
            formatter={(value, name) => [
              <span style={{ color: '#f9fafb', fontWeight: 600 }}>{value}%</span>,
              <span style={{ color: '#d1d5db' }}>{name}</span>,
            ]}
          />
          <Legend iconType="circle" iconSize={8} formatter={(v) => <span style={{ color: '#9ca3af', fontSize: 12 }}>{v}</span>} />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  )
}

export function DonutChart({ data, title, centerValue, centerLabel }) {
  return (
    <Card>
      {title && <CardHeader title={title} />}
      <div className="relative">
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
              {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
            <Tooltip {...tooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
        {centerValue && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{centerValue}</p>
            {centerLabel && <p className="text-xs text-gray-500 dark:text-gray-400">{centerLabel}</p>}
          </div>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2 mt-2">
        {data.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
            <span className="text-xs text-gray-600 dark:text-gray-400 truncate">{item.name}</span>
            <span className="text-xs font-semibold text-gray-900 dark:text-gray-100 ml-auto">{item.value}%</span>
          </div>
        ))}
      </div>
    </Card>
  )
}
