import { Link, useNavigate } from 'react-router-dom'
import { Home, ArrowLeft, RefreshCw, Search, Wifi, WifiOff, Clock, Lock, Server, AlertTriangle, Wrench } from 'lucide-react'
import Button from '../../components/ui/Button'

function ErrorLayout({ code, icon: Icon, iconBg, title, description, actions, children }) {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-16 animate-fade-in">
      {code && (
        <div className="relative mb-8">
          <p className="text-[10rem] font-black text-gray-100 dark:text-gray-800 leading-none select-none">{code}</p>
          <div className={`absolute inset-0 flex items-center justify-center`}>
            <div className={`w-24 h-24 ${iconBg} rounded-3xl flex items-center justify-center shadow-elevated`}>
              <Icon size={42} />
            </div>
          </div>
        </div>
      )}
      {!code && (
        <div className={`w-24 h-24 ${iconBg} rounded-3xl flex items-center justify-center shadow-elevated mb-6`}>
          <Icon size={42} />
        </div>
      )}
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3">{title}</h1>
      <p className="text-gray-500 dark:text-gray-400 max-w-md text-balance mb-8">{description}</p>
      {children}
      {actions && (
        <div className="flex flex-wrap items-center justify-center gap-3">
          {actions}
        </div>
      )}
    </div>
  )
}

export function NotFound() {
  return (
    <ErrorLayout
      code="404"
      icon={Search}
      iconBg="bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400"
      title="Page not found"
      description="Oops! The page you're looking for doesn't exist. It might have been moved, deleted, or you may have mistyped the URL."
      actions={<>
        <Link to="/"><Button variant="primary" leftIcon={Home}>Back to Dashboard</Button></Link>
        <Button variant="outline" leftIcon={ArrowLeft} onClick={() => history.back()}>Go back</Button>
      </>}
    />
  )
}

export function Forbidden() {
  return (
    <ErrorLayout
      code="403"
      icon={Lock}
      iconBg="bg-yellow-100 dark:bg-yellow-900/40 text-yellow-600 dark:text-yellow-400"
      title="Access denied"
      description="You don't have permission to access this resource. Contact your administrator if you believe this is an error."
      actions={<>
        <Link to="/"><Button variant="primary" leftIcon={Home}>Back to Dashboard</Button></Link>
        <Link to="/auth/login"><Button variant="outline" leftIcon={ArrowLeft}>Sign in again</Button></Link>
      </>}
    />
  )
}

export function ServerError() {
  const navigate = useNavigate()
  return (
    <ErrorLayout
      code="500"
      icon={Server}
      iconBg="bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400"
      title="Internal Server Error"
      description="Something went wrong on our end. Our team has been notified and is working on a fix. Please try again in a few minutes."
      actions={<>
        <Button variant="primary" leftIcon={RefreshCw} onClick={() => navigate(0)}>Try again</Button>
        <Link to="/"><Button variant="outline" leftIcon={Home}>Back to Dashboard</Button></Link>
      </>}
    />
  )
}

export function MaintenancePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-purple-50 dark:from-gray-950 dark:to-gray-900 flex items-center justify-center px-4">
      <div className="text-center max-w-lg animate-fade-in">
        <div className="w-24 h-24 bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-elevated">
          <Wrench size={42} />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">Under Maintenance</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          We're currently upgrading our systems to serve you better. We'll be back shortly.
        </p>
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-card border border-gray-200 dark:border-gray-700 mb-8">
          <div className="flex items-center gap-2 justify-center text-sm text-gray-600 dark:text-gray-400 mb-4">
            <Clock size={16} className="text-primary-500" />
            <span>Estimated completion time: <strong className="text-gray-800 dark:text-gray-200">2 hours</strong></span>
          </div>
          <div className="space-y-2">
            {['Database migration', 'Performance optimization', 'Security patches', 'UI improvements'].map((item, i) => (
              <div key={item} className="flex items-center gap-2 text-sm">
                <div className={`w-4 h-4 rounded-full flex items-center justify-center ${i < 2 ? 'bg-green-500' : i === 2 ? 'bg-yellow-500 animate-pulse' : 'bg-gray-200 dark:bg-gray-700'}`}>
                  {i < 2 && <span className="text-white text-[9px] font-bold">✓</span>}
                  {i === 2 && <span className="text-white text-[8px]">…</span>}
                </div>
                <span className={i < 2 ? 'text-gray-500 dark:text-gray-500 line-through' : 'text-gray-700 dark:text-gray-300'}>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-sm text-gray-400">
          Follow us on <a href="#" className="text-primary-600 dark:text-primary-400 hover:underline font-medium">Twitter</a> for updates
        </p>
      </div>
    </div>
  )
}

export function OfflinePage() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center px-4">
      <div className="text-center max-w-sm animate-fade-in">
        <div className="relative w-24 h-24 mx-auto mb-8">
          <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
            <WifiOff size={42} className="text-gray-500 dark:text-gray-400" />
          </div>
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-950">
            <span className="text-white text-xs font-bold">!</span>
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3">No internet connection</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          You're currently offline. Please check your network connection and try again.
        </p>
        <div className="flex flex-col gap-3">
          <Button leftIcon={RefreshCw} onClick={() => navigate(0)} className="w-full">Try again</Button>
          <Button variant="outline" leftIcon={Home} className="w-full" onClick={() => navigate('/')}>Go to dashboard</Button>
        </div>
      </div>
    </div>
  )
}

export function EmptyState({ icon: Icon = Search, title = 'No data found', description = 'There are no items to display.', action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-2xl flex items-center justify-center mb-4">
        <Icon size={28} className="text-gray-400" />
      </div>
      <h3 className="text-base font-semibold text-gray-700 dark:text-gray-300 mb-1">{title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
