import { useState } from 'react'
import {
  Bell, CheckCheck, Trash2, Filter,
  DollarSign, UserPlus, Server, XCircle, Database,
  ShieldAlert, Package, TrendingUp, MessageSquare, AlertTriangle
} from 'lucide-react'
import Breadcrumb from '../../components/ui/Breadcrumb'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { cn } from '../../utils/cn'

const ALL_NOTIFICATIONS = [
  {
    id: 1, type: 'success', category: 'Payments',
    title: 'Payment received',
    body: 'You received $1,200 from John Doe for order #ORD-4821.',
    time: '2 minutes ago', date: 'Today', read: false,
    icon: DollarSign,
  },
  {
    id: 2, type: 'info', category: 'Users',
    title: 'New user registered',
    body: 'Alex Turner just joined the platform and completed email verification.',
    time: '15 minutes ago', date: 'Today', read: false,
    icon: UserPlus,
  },
  {
    id: 3, type: 'warning', category: 'System',
    title: 'Server usage high',
    body: 'CPU usage reached 85% threshold on server US-EAST-1. Consider scaling.',
    time: '1 hour ago', date: 'Today', read: false,
    icon: Server,
  },
  {
    id: 4, type: 'error', category: 'Payments',
    title: 'Payment failed',
    body: 'Transaction #4829 from Maria Garcia could not be processed. Card declined.',
    time: '3 hours ago', date: 'Today', read: true,
    icon: XCircle,
  },
  {
    id: 5, type: 'success', category: 'System',
    title: 'Backup completed',
    body: 'Daily database backup completed successfully. 2.4 GB stored securely.',
    time: '5 hours ago', date: 'Today', read: true,
    icon: Database,
  },
  {
    id: 6, type: 'warning', category: 'Security',
    title: 'Unusual login detected',
    body: 'A login from a new device (Chrome / Windows) was detected in New York, USA.',
    time: 'Yesterday, 11:30 PM', date: 'Yesterday', read: true,
    icon: ShieldAlert,
  },
  {
    id: 7, type: 'info', category: 'Orders',
    title: 'New order placed',
    body: 'Order #ORD-4830 for $349.00 was placed by Emily Chen and is awaiting fulfilment.',
    time: 'Yesterday, 4:15 PM', date: 'Yesterday', read: true,
    icon: Package,
  },
  {
    id: 8, type: 'success', category: 'Analytics',
    title: 'Monthly goal reached',
    body: 'Revenue target of $140K for May has been achieved — 3 days early!',
    time: 'Yesterday, 1:00 PM', date: 'Yesterday', read: true,
    icon: TrendingUp,
  },
  {
    id: 9, type: 'info', category: 'Messages',
    title: 'New support ticket',
    body: 'Customer #2041 (James Lee) opened ticket #TKT-881: "Cannot export invoice PDF".',
    time: '2 days ago', date: 'Earlier', read: true,
    icon: MessageSquare,
  },
  {
    id: 10, type: 'error', category: 'System',
    title: 'Scheduled job failed',
    body: 'The nightly report generation job failed due to a database timeout. Manual retry required.',
    time: '2 days ago', date: 'Earlier', read: true,
    icon: AlertTriangle,
  },
]

const TYPE_STYLES = {
  success: {
    dot: 'bg-green-500',
    icon: 'bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400',
    badge: 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300',
  },
  info: {
    dot: 'bg-blue-500',
    icon: 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400',
    badge: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
  },
  warning: {
    dot: 'bg-yellow-500',
    icon: 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-600 dark:text-yellow-400',
    badge: 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300',
  },
  error: {
    dot: 'bg-red-500',
    icon: 'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400',
    badge: 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300',
  },
}

const FILTERS = ['All', 'Unread', 'Payments', 'Users', 'System', 'Security', 'Orders', 'Analytics', 'Messages']

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(ALL_NOTIFICATIONS)
  const [activeFilter, setActiveFilter] = useState('All')

  const unreadCount = notifications.filter(n => !n.read).length

  const filtered = notifications.filter(n => {
    if (activeFilter === 'All') return true
    if (activeFilter === 'Unread') return !n.read
    return n.category === activeFilter
  })

  const grouped = filtered.reduce((acc, n) => {
    acc[n.date] = acc[n.date] || []
    acc[n.date].push(n)
    return acc
  }, {})

  const groupOrder = ['Today', 'Yesterday', 'Earlier']

  function markRead(id) {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  }

  function markAllRead() {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  function dismiss(id) {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  function clearAll() {
    setNotifications([])
  }

  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ label: 'Notifications' }]} />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            Notifications
            {unreadCount > 0 && (
              <span className="text-sm font-semibold bg-red-500 text-white rounded-full px-2 py-0.5">
                {unreadCount}
              </span>
            )}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Stay on top of everything happening in your workspace.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" onClick={markAllRead} className="gap-1.5">
              <CheckCheck size={14} /> Mark all read
            </Button>
          )}
          {notifications.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clearAll} className="gap-1.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30">
              <Trash2 size={14} /> Clear all
            </Button>
          )}
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-1.5 flex-wrap">
        <Filter size={14} className="text-gray-400 shrink-0" />
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={cn(
              'px-3 py-1.5 text-xs font-medium rounded-full transition-colors',
              activeFilter === f
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            )}
          >
            {f}
            {f === 'Unread' && unreadCount > 0 && (
              <span className="ml-1.5 bg-red-500 text-white text-[10px] rounded-full px-1">{unreadCount}</span>
            )}
          </button>
        ))}
      </div>

      {/* Notification list */}
      {notifications.length === 0 || filtered.length === 0 ? (
        <Card className="py-20 text-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              <Bell size={28} className="text-gray-400" />
            </div>
            <p className="font-semibold text-gray-900 dark:text-gray-100">No notifications</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {activeFilter === 'All' ? "You're all caught up!" : `No notifications in "${activeFilter}".`}
            </p>
            {activeFilter !== 'All' && (
              <Button variant="outline" size="sm" onClick={() => setActiveFilter('All')}>View all</Button>
            )}
          </div>
        </Card>
      ) : (
        <div className="space-y-6">
          {groupOrder.filter(g => grouped[g]).map(group => (
            <div key={group}>
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 px-1">{group}</p>
              <Card className="divide-y divide-gray-100 dark:divide-gray-700/60 overflow-hidden p-0">
                {grouped[group].map(n => {
                  const Icon = n.icon
                  const styles = TYPE_STYLES[n.type]
                  return (
                    <div
                      key={n.id}
                      onClick={() => markRead(n.id)}
                      className={cn(
                        'flex items-start gap-4 px-5 py-4 cursor-pointer transition-colors group',
                        n.read
                          ? 'hover:bg-gray-50 dark:hover:bg-gray-800/50'
                          : 'bg-primary-50/40 dark:bg-primary-950/20 hover:bg-primary-50 dark:hover:bg-primary-950/30'
                      )}
                    >
                      {/* Icon */}
                      <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5', styles.icon)}>
                        <Icon size={18} />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className={cn('text-sm', n.read ? 'text-gray-700 dark:text-gray-300' : 'font-semibold text-gray-900 dark:text-gray-100')}>
                            {n.title}
                          </p>
                          <span className={cn('text-[10px] font-medium px-1.5 py-0.5 rounded-full', styles.badge)}>
                            {n.category}
                          </span>
                          {!n.read && (
                            <span className="w-2 h-2 rounded-full bg-primary-500 shrink-0" />
                          )}
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">{n.body}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{n.time}</p>
                      </div>

                      {/* Dismiss */}
                      <button
                        onClick={e => { e.stopPropagation(); dismiss(n.id) }}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-400 shrink-0"
                        title="Dismiss"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )
                })}
              </Card>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
