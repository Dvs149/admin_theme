import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Users, Settings, FileText, BarChart3, ShoppingCart,
  Bell, Shield, Package, Folder, MessageSquare, Calendar, HelpCircle,
  ChevronDown, ChevronRight, Zap, X, Database, Globe, CreditCard,
  Star, Code2, Layout
} from 'lucide-react'
import { cn } from '../../utils/cn'
import { useSidebar } from '../../context/SidebarContext'
import Avatar from '../ui/Avatar'

const NAV = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/' },
  {
    key: 'users', label: 'Users', icon: Users,
    children: [
      { label: 'User List',    href: '/users' },
      { label: 'Create User',  href: '/users/create' },
      { label: 'User Roles',   href: '/users/roles' },
    ]
  },
  {
    key: 'content', label: 'Content', icon: FileText,
    children: [
      { label: 'Posts',    href: '/content/posts' },
      { label: 'Pages',    href: '/content/pages' },
      { label: 'Media',    href: '/content/media' },
    ]
  },
  { key: 'orders',   label: 'Orders',   icon: ShoppingCart, href: '/orders',   badge: '12' },
  { key: 'products', label: 'Products', icon: Package,       href: '/products' },
  { key: 'analytics',label: 'Analytics',icon: BarChart3,     href: '/analytics' },
  { key: 'calendar', label: 'Calendar', icon: Calendar,      href: '/calendar' },
  { key: 'messages', label: 'Messages', icon: MessageSquare, href: '/messages', badge: '3' },
  { type: 'divider' },
  { type: 'header', label: 'Developer' },
  { key: 'components', label: 'Components', icon: Layout,   href: '/components' },
  { key: 'forms',      label: 'Forms',      icon: Code2,    href: '/forms' },
  { key: 'tables',     label: 'Tables',     icon: Database, href: '/tables' },
  { type: 'divider' },
  {
    key: 'settings', label: 'Settings', icon: Settings,
    children: [
      { label: 'Profile',       href: '/settings/profile' },
      { label: 'Security',      href: '/settings/security' },
      { label: 'Notifications', href: '/settings/notifications' },
      { label: 'Billing',       href: '/settings/billing' },
      { label: 'API Keys',      href: '/settings/api' },
      { label: 'Theme',         href: '/settings/theme' },
    ]
  },
  { key: 'help', label: 'Help & Support', icon: HelpCircle, href: '/help' },
]

function NavItem({ item, collapsed, depth = 0, basePath = '' }) {
  const location = useLocation()
  const { isExpanded, toggleExpanded } = useSidebar()
  const hasChildren = item.children?.length > 0
  const fullHref = item.href ? (item.href === '/' ? (basePath || '/') : `${basePath}${item.href}`) : null
  const isActive = fullHref && (fullHref === (basePath || '/') ? location.pathname === fullHref : location.pathname.startsWith(fullHref))
  const isOpen = isExpanded(item.key)
  const childActive = item.children?.some(c => location.pathname.startsWith(`${basePath}${c.href}`))

  if (item.type === 'divider') return <div className="my-2 border-t border-gray-200 dark:border-gray-700/60 mx-3" />
  if (item.type === 'header') {
    if (collapsed) return null
    return <p className="px-3 py-1.5 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mt-1">{item.label}</p>
  }

  const Icon = item.icon
  const linkClass = cn(
    'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group relative',
    (isActive || childActive)
      ? 'bg-primary-50 dark:bg-primary-950/50 text-primary-700 dark:text-primary-400'
      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100',
    collapsed && 'justify-center px-0 w-11 h-11 mx-auto'
  )

  if (hasChildren && !collapsed) {
    return (
      <div>
        <button onClick={() => toggleExpanded(item.key)} className={cn(linkClass, 'w-full')}>
          <Icon size={18} className={cn((isActive || childActive || isOpen) ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400 dark:text-gray-500')} />
          <span className="flex-1 text-left">{item.label}</span>
          {item.badge && <span className="bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5 min-w-[1.25rem] text-center">{item.badge}</span>}
          <ChevronDown size={14} className={cn('text-gray-400 transition-transform duration-200', isOpen && 'rotate-180')} />
        </button>
        {isOpen && (
          <div className="mt-1 ml-4 pl-4 border-l border-gray-200 dark:border-gray-700 space-y-0.5 animate-fade-in">
            {item.children.map(child => {
              const childTo = `${basePath}${child.href}`
              const childOn = location.pathname === childTo
              return (
                <Link key={child.href} to={childTo}
                  className={cn('flex items-center gap-2 px-2 py-2 rounded-lg text-sm transition-colors',
                    childOn
                      ? 'text-primary-700 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/40 font-medium'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800'
                  )}>
                  <span className={cn('w-1.5 h-1.5 rounded-full', childOn ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600')} />
                  {child.label}
                </Link>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  if (collapsed) {
    return (
      <div className="flex justify-center">
        <Link to={fullHref || '#'} className={cn(linkClass, 'relative')} title={item.label}>
          <Icon size={18} className={cn((isActive || childActive) ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300')} />
          {item.badge && <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center text-[10px]">{item.badge}</span>}
        </Link>
      </div>
    )
  }

  return (
    <Link to={fullHref || '#'} className={linkClass}>
      <Icon size={18} className={cn(isActive ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300')} />
      <span className="flex-1">{item.label}</span>
      {item.badge && <span className="bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5 min-w-[1.25rem] text-center">{item.badge}</span>}
    </Link>
  )
}

export default function Sidebar({ basePath = '' }) {
  const { collapsed, toggleCollapsed, mobileOpen, closeMobile } = useSidebar()

  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={closeMobile} />
      )}

      <aside className={cn(
        'fixed top-0 left-0 h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col z-50 transition-all duration-300 ease-in-out',
        collapsed ? 'w-[72px]' : 'w-[260px]',
        'md:translate-x-0',
        mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      )}>
        <div className={cn('flex items-center h-16 px-4 border-b border-gray-200 dark:border-gray-800', collapsed && 'justify-center px-2')}>
          {!collapsed ? (
            <div className="flex items-center gap-2.5 flex-1">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Zap size={16} className="text-white" />
              </div>
              <div>
                <span className="font-bold text-gray-900 dark:text-gray-100 text-sm">AdminPanel</span>
                <p className="text-xs text-gray-400">Enterprise Suite</p>
              </div>
            </div>
          ) : (
            <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Zap size={16} className="text-white" />
            </div>
          )}
          <button onClick={closeMobile} className="md:hidden p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500">
            <X size={16} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto scrollbar-thin px-2 py-3 space-y-0.5">
          {NAV.map((item, i) => <NavItem key={item.key || i} item={item} collapsed={collapsed} basePath={basePath} />)}
        </nav>

        {!collapsed && (
          <div className="p-3 border-t border-gray-200 dark:border-gray-800">
            <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors">
              <Avatar name="Divyesh Lunagariya" size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate">Divyesh Lunagariya</p>
                <p className="text-xs text-gray-400 truncate">149dvs@gmail.com</p>
              </div>
              <ChevronRight size={14} className="text-gray-400" />
            </div>
          </div>
        )}

        <button
          onClick={toggleCollapsed}
          className={cn(
            'hidden md:flex items-center justify-center h-7 w-7 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm',
            'absolute -right-3.5 top-[4.5rem] hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-500'
          )}
        >
          <ChevronRight size={14} className={cn('transition-transform duration-300', !collapsed && 'rotate-180')} />
        </button>
      </aside>
    </>
  )
}
