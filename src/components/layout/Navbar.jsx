import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Menu, Search, Bell, Settings, Sun, Moon, ChevronDown,
  User, LogOut, CreditCard, HelpCircle, X, Check, Zap
} from 'lucide-react'
import { useSidebar } from '../../context/SidebarContext'
import { useTheme } from '../../context/ThemeContext'
import Avatar from '../ui/Avatar'
import Badge from '../ui/Badge'
import VersionSwitcher from './VersionSwitcher'
import { cn } from '../../utils/cn'

const NOTIFICATIONS = [
  { id: 1, type: 'success', title: 'Payment received', body: 'You received $1,200 from John Doe', time: '2m ago', read: false },
  { id: 2, type: 'info',    title: 'New user registered', body: 'Alex Turner joined the platform', time: '15m ago', read: false },
  { id: 3, type: 'warning', title: 'Server usage high', body: 'CPU usage reached 85% threshold', time: '1h ago', read: true },
  { id: 4, type: 'error',   title: 'Payment failed', body: 'Transaction #4829 could not be processed', time: '3h ago', read: true },
  { id: 5, type: 'info',    title: 'Backup completed', body: 'Daily backup completed successfully', time: '5h ago', read: true },
]

const notifDot = { success: 'bg-green-500', info: 'bg-blue-500', warning: 'bg-yellow-500', error: 'bg-red-500' }

function NotificationPanel({ onClose, basePath = '' }) {
  const [notifs, setNotifs] = useState(NOTIFICATIONS)
  const unread = notifs.filter(n => !n.read).length

  return (
    <div className="absolute right-0 top-full mt-2 w-96 bg-white dark:bg-gray-800 rounded-2xl shadow-elevated border border-gray-200 dark:border-gray-700 z-50 animate-slide-up overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100">Notifications</h3>
          {unread > 0 && <span className="text-xs bg-red-500 text-white rounded-full px-1.5 py-0.5">{unread}</span>}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setNotifs(n => n.map(x => ({ ...x, read: true })))} className="text-xs text-primary-600 dark:text-primary-400 hover:underline">
            Mark all read
          </button>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400">
            <X size={14} />
          </button>
        </div>
      </div>
      <div className="max-h-80 overflow-y-auto scrollbar-thin">
        {notifs.map(n => (
          <div key={n.id} onClick={() => setNotifs(prev => prev.map(x => x.id === n.id ? { ...x, read: true } : x))}
            className={cn('flex gap-3 px-4 py-3.5 cursor-pointer transition-colors border-b border-gray-50 dark:border-gray-700/50 last:border-0',
              n.read ? 'hover:bg-gray-50 dark:hover:bg-gray-750' : 'bg-primary-50/50 dark:bg-primary-950/20 hover:bg-primary-50 dark:hover:bg-primary-950/30'
            )}>
            <div className={cn('w-2.5 h-2.5 rounded-full mt-1.5 shrink-0', notifDot[n.type], n.read && 'opacity-30')} />
            <div className="flex-1 min-w-0">
              <p className={cn('text-sm', n.read ? 'text-gray-600 dark:text-gray-400' : 'font-semibold text-gray-900 dark:text-gray-100')}>{n.title}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-1">{n.body}</p>
              <p className="text-xs text-gray-400 mt-1">{n.time}</p>
            </div>
            {!n.read && <div className="w-2 h-2 rounded-full bg-primary-500 mt-1.5 shrink-0" />}
          </div>
        ))}
      </div>
      <div className="px-4 py-2.5 border-t border-gray-100 dark:border-gray-700 text-center">
        <Link to={`${basePath}/notifications`} onClick={onClose} className="text-sm text-primary-600 dark:text-primary-400 hover:underline font-medium">
          View all notifications
        </Link>
      </div>
    </div>
  )
}

function ProfileMenu({ onClose, basePath = '' }) {
  const navigate = useNavigate()

  function handleSignOut() {
    onClose()
    navigate('/auth/login')
  }

  return (
    <div className="absolute right-0 top-full mt-2 w-60 bg-white dark:bg-gray-800 rounded-2xl shadow-elevated border border-gray-200 dark:border-gray-700 z-50 py-1.5 animate-slide-up">
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
        <p className="font-semibold text-sm text-gray-900 dark:text-gray-100">Divyesh Lunagariya</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">149dvs@gmail.com</p>
        <span className="mt-1 inline-flex items-center text-xs bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 px-1.5 py-0.5 rounded-full">Pro Plan</span>
      </div>
      {[
        { icon: User,       label: 'My Profile',    href: '/settings/profile' },
        { icon: Settings,   label: 'Settings',      href: '/settings/profile' },
        { icon: CreditCard, label: 'Billing',        href: '/settings/billing' },
        { icon: HelpCircle, label: 'Help & Support', href: '/help' },
      ].map(item => (
        <Link key={item.label} to={`${basePath}${item.href}`} onClick={onClose}
          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
          <item.icon size={15} className="text-gray-400" />
          {item.label}
        </Link>
      ))}
      <div className="border-t border-gray-100 dark:border-gray-700 mt-1 pt-1">
        <button onClick={handleSignOut} className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 w-full transition-colors">
          <LogOut size={15} /> Sign out
        </button>
      </div>
    </div>
  )
}

export default function Navbar({ basePath = '', switcherVariant = 'v1' }) {
  const { toggleMobile, collapsed } = useSidebar()
  const { theme, toggleTheme } = useTheme()
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const notifRef = useRef(null)
  const profileRef = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false)
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const unread = NOTIFICATIONS.filter(n => !n.read).length

  return (
    <header className={cn(
      'fixed top-0 right-0 h-16 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 z-[60] overflow-visible flex items-center px-4 gap-3 transition-all duration-300',
      collapsed ? 'left-[72px]' : 'left-[260px]',
      'max-md:left-0'
    )}>
      <button onClick={toggleMobile} className="md:hidden p-2 rounded-xl text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
        <Menu size={20} />
      </button>

      <div className="flex-1 flex items-center gap-3">
        <div className="navbar-search relative w-full max-w-xs md:max-w-sm">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 pointer-events-none" />
          <input
            type="text"
            placeholder="Search anything…"
            className="navbar-search-input w-full h-10 pl-10 pr-12 text-sm bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-colors"
          />
          <kbd className="hidden md:block absolute right-3 top-1/2 -translate-y-1/2 text-[10px] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded px-1.5 py-0.5 text-gray-400 dark:text-gray-500 pointer-events-none">⌘K</kbd>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <div className="hidden sm:block mr-1">
          <VersionSwitcher variant={switcherVariant} />
        </div>

        <button onClick={toggleTheme}
          className="p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <Link to={`${basePath}/settings/profile`} className="p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <Settings size={18} />
        </Link>

        <div ref={notifRef} className="relative">
          <button onClick={() => { setNotifOpen(o => !o); setProfileOpen(false) }}
            className="relative p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <Bell size={18} />
            {unread > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-900" />
            )}
          </button>
          {notifOpen && <NotificationPanel onClose={() => setNotifOpen(false)} basePath={basePath} />}
        </div>

        <div ref={profileRef} className="relative ml-1">
          <button onClick={() => { setProfileOpen(o => !o); setNotifOpen(false) }}
            className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <Avatar name="Divyesh Lunagariya" size="sm" status="online" />
            <span className="hidden md:block text-sm font-medium text-gray-700 dark:text-gray-200 max-w-[100px] truncate">Divyesh</span>
            <ChevronDown size={14} className="hidden md:block text-gray-400" />
          </button>
          {profileOpen && <ProfileMenu onClose={() => setProfileOpen(false)} basePath={basePath} />}
        </div>
      </div>
    </header>
  )
}
