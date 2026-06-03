import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Users, DollarSign, ShoppingCart, TrendingUp, ArrowUpRight, ArrowDownRight,
  MoreHorizontal, Download, RefreshCw, Eye, Edit2, Trash2, Plus, Activity,
  Clock, CheckCircle, AlertTriangle, Package, UserPlus, CreditCard, Zap
} from 'lucide-react'
import Card, { StatCard, CardHeader } from '../components/ui/Card'
import Badge, { StatusBadge } from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Avatar, { AvatarGroup } from '../components/ui/Avatar'
import Progress from '../components/ui/Progress'
import Breadcrumb from '../components/ui/Breadcrumb'
import { RevenueBarChart, SalesAreaChart, TrafficPieChart, DonutChart } from '../components/charts/Charts'
import { formatCurrency } from '../utils/helpers'

const REVENUE_DATA = [
  { month: 'Jan', revenue: 42000, expenses: 28000 },
  { month: 'Feb', revenue: 51000, expenses: 31000 },
  { month: 'Mar', revenue: 47000, expenses: 29000 },
  { month: 'Apr', revenue: 63000, expenses: 35000 },
  { month: 'May', revenue: 58000, expenses: 32000 },
  { month: 'Jun', revenue: 72000, expenses: 38000 },
  { month: 'Jul', revenue: 68000, expenses: 37000 },
  { month: 'Aug', revenue: 85000, expenses: 42000 },
]

const AREA_DATA = [
  { day: 'Mon', sales: 4200, orders: 120 },
  { day: 'Tue', sales: 5800, orders: 145 },
  { day: 'Wed', sales: 4900, orders: 132 },
  { day: 'Thu', sales: 7200, orders: 178 },
  { day: 'Fri', sales: 8100, orders: 201 },
  { day: 'Sat', sales: 6500, orders: 165 },
  { day: 'Sun', sales: 5200, orders: 138 },
]

const TRAFFIC_DATA = [
  { name: 'Organic Search', value: 38 },
  { name: 'Direct', value: 24 },
  { name: 'Social Media', value: 19 },
  { name: 'Email', value: 12 },
  { name: 'Other', value: 7 },
]

const DEVICE_DATA = [
  { name: 'Desktop', value: 52 },
  { name: 'Mobile', value: 36 },
  { name: 'Tablet', value: 12 },
]

const RECENT_ORDERS = [
  { id: '#ORD-8201', customer: 'Emma Wilson', avatar: null, email: 'emma@example.com', amount: 1240, status: 'completed', date: 'Aug 14, 2025', items: 3 },
  { id: '#ORD-8200', customer: 'James Liu', avatar: null, email: 'james@example.com', amount: 890, status: 'processing', date: 'Aug 14, 2025', items: 2 },
  { id: '#ORD-8199', customer: 'Sofia Chen', avatar: null, email: 'sofia@example.com', amount: 2100, status: 'shipped', date: 'Aug 13, 2025', items: 5 },
  { id: '#ORD-8198', customer: 'Noah Davis', avatar: null, email: 'noah@example.com', amount: 450, status: 'pending', date: 'Aug 13, 2025', items: 1 },
  { id: '#ORD-8197', customer: 'Lily Zhang', avatar: null, email: 'lily@example.com', amount: 3200, status: 'cancelled', date: 'Aug 12, 2025', items: 8 },
]

const RECENT_USERS = [
  { name: 'Alex Turner', email: 'alex@example.com', role: 'Admin', status: 'active', joined: '2 min ago' },
  { name: 'Maria Santos', email: 'maria@example.com', role: 'Editor', status: 'active', joined: '1h ago' },
  { name: 'Ryan Park', email: 'ryan@example.com', role: 'Viewer', status: 'pending', joined: '3h ago' },
  { name: 'Julia Kim', email: 'julia@example.com', role: 'Editor', status: 'inactive', joined: '1d ago' },
]

const ACTIVITY = [
  { icon: UserPlus, color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/30', action: 'New user registered', detail: 'Alex Turner joined', time: '2 min ago' },
  { icon: CreditCard, color: 'text-green-500 bg-green-50 dark:bg-green-950/30', action: 'Payment received', detail: '$1,240 from Emma Wilson', time: '15 min ago' },
  { icon: Package, color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/30', action: 'Order shipped', detail: 'Order #ORD-8199 dispatched', time: '45 min ago' },
  { icon: AlertTriangle, color: 'text-yellow-500 bg-yellow-50 dark:bg-yellow-950/30', action: 'Server warning', detail: 'CPU usage at 82%', time: '1h ago' },
  { icon: CheckCircle, color: 'text-green-500 bg-green-50 dark:bg-green-950/30', action: 'Backup completed', detail: 'Daily backup finished', time: '2h ago' },
  { icon: Zap, color: 'text-orange-500 bg-orange-50 dark:bg-orange-950/30', action: 'New feature deployed', detail: 'v2.4.0 released', time: '4h ago' },
]

const QUICK_ACTIONS = [
  { icon: UserPlus,  label: 'Add User',      color: 'bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400',   href: '/users/create' },
  { icon: Plus,      label: 'New Order',     color: 'bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400', href: '/orders' },
  { icon: Package,   label: 'Add Product',   color: 'bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400', href: '/products' },
  { icon: Download,  label: 'Export Data',   color: 'bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400', href: '#' },
  { icon: Activity,  label: 'Analytics',     color: 'bg-pink-50 dark:bg-pink-950/30 text-pink-600 dark:text-pink-400',   href: '/analytics' },
  { icon: CreditCard,label: 'Billing',       color: 'bg-yellow-50 dark:bg-yellow-950/30 text-yellow-600 dark:text-yellow-400', href: '/settings/billing' },
]

const TOP_PRODUCTS = [
  { name: 'Pro Dashboard', sales: 1240, revenue: 62000, progress: 85, trend: 'up' },
  { name: 'Analytics Suite', sales: 980, revenue: 49000, progress: 70, trend: 'up' },
  { name: 'Data Connector', sales: 760, revenue: 38000, progress: 55, trend: 'down' },
  { name: 'API Gateway', sales: 540, revenue: 27000, progress: 40, trend: 'up' },
]

export default function Dashboard() {
  const [period, setPeriod] = useState('month')

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <Breadcrumb items={[{ label: 'Dashboard' }]} />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">Dashboard</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Welcome back, Sarah! Here's what's happening.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl">
            {['day','week','month','year'].map(p => (
              <button key={p} onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all capitalize ${period === p ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}>
                {p}
              </button>
            ))}
          </div>
          <Button size="sm" variant="outline" leftIcon={RefreshCw}>Refresh</Button>
          <Button size="sm" leftIcon={Download}>Export</Button>
          <Link to="/v2">
            <Button size="sm" className="gap-1.5 font-bold"
              style={{ background: 'linear-gradient(135deg,#0060ee,#00aaff)', border: '1px solid rgba(0,170,255,.4)', boxShadow: '0 0 16px rgba(0,140,255,.35)' }}>
              <Zap size={13} /> Try V2 ✦
            </Button>
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total Revenue" value="$142.5K" change={12.5} changeType="up" icon={DollarSign} iconColor="success" />
        <StatCard title="Total Users" value="48,320" change={8.2} changeType="up" icon={Users} iconColor="primary" />
        <StatCard title="New Orders" value="3,247" change={-2.1} changeType="down" icon={ShoppingCart} iconColor="warning" />
        <StatCard title="Growth Rate" value="24.8%" change={4.3} changeType="up" icon={TrendingUp} iconColor="purple" />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueBarChart data={REVENUE_DATA} />
        </div>
        <TrafficPieChart data={TRAFFIC_DATA} />
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader title="Quick Actions" description="Common admin tasks" />
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {QUICK_ACTIONS.map(a => (
            <Link key={a.label} to={a.href}
              className="flex flex-col items-center gap-2 p-4 rounded-xl hover:shadow-card transition-all duration-200 hover:-translate-y-0.5 group">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${a.color} group-hover:scale-110 transition-transform`}>
                <a.icon size={20} />
              </div>
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400 text-center">{a.label}</span>
            </Link>
          ))}
        </div>
      </Card>

      {/* Sales Area + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SalesAreaChart data={AREA_DATA} />
        </div>
        <Card>
          <CardHeader title="Recent Activity" />
          <div className="space-y-4">
            {ACTIVITY.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                  <item.icon size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{item.action}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{item.detail}</p>
                </div>
                <span className="text-xs text-gray-400 shrink-0">{item.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card padding={false}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-700">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">Recent Orders</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Latest 5 transactions</p>
          </div>
          <div className="flex items-center gap-2">
            <Button size="xs" variant="outline" leftIcon={Download}>Export</Button>
            <Link to="/orders"><Button size="xs" variant="ghost">View all →</Button></Link>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-700">
                {['Order ID','Customer','Items','Amount','Status','Date','Actions'].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              {RECENT_ORDERS.map(order => (
                <tr key={order.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
                  <td className="px-5 py-3.5 text-sm font-mono font-medium text-primary-600 dark:text-primary-400">{order.id}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={order.customer} size="sm" />
                      <div>
                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{order.customer}</p>
                        <p className="text-xs text-gray-400">{order.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-gray-600 dark:text-gray-400">{order.items}</td>
                  <td className="px-5 py-3.5 text-sm font-semibold text-gray-800 dark:text-gray-200">{formatCurrency(order.amount)}</td>
                  <td className="px-5 py-3.5"><StatusBadge status={order.status} /></td>
                  <td className="px-5 py-3.5 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">{order.date}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-colors"><Eye size={14} /></button>
                      <button className="p-1.5 rounded-lg text-gray-400 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-950/30 transition-colors"><Edit2 size={14} /></button>
                      <button className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Bottom Row: Top Products + Recent Users + Device Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader title="Top Products" description="By revenue" />
          <div className="space-y-4">
            {TOP_PRODUCTS.map((p, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-gray-400 w-5">#{i + 1}</span>
                    <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{p.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-semibold flex items-center gap-0.5 ${p.trend === 'up' ? 'text-green-600' : 'text-red-500'}`}>
                      {p.trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                    </span>
                    <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{formatCurrency(p.revenue, 'USD')}</span>
                  </div>
                </div>
                <Progress value={p.progress} size="sm" color={i === 0 ? 'primary' : i === 1 ? 'success' : i === 2 ? 'warning' : 'info'} />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Recent Users" action={<Link to="/users" className="text-xs text-primary-600 dark:text-primary-400 hover:underline">View all</Link>} />
          <div className="space-y-3.5">
            {RECENT_USERS.map((u, i) => (
              <div key={i} className="flex items-center gap-3">
                <Avatar name={u.name} size="sm" status={u.status === 'active' ? 'online' : 'offline'} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate">{u.name}</p>
                  <p className="text-xs text-gray-400 truncate">{u.email}</p>
                </div>
                <div className="text-right">
                  <Badge variant={u.role === 'Admin' ? 'primary' : 'default'} size="sm">{u.role}</Badge>
                  <p className="text-xs text-gray-400 mt-0.5">{u.joined}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <DonutChart data={DEVICE_DATA} title="Device Usage" centerValue="15.2K" centerLabel="visitors" />
      </div>
    </div>
  )
}
