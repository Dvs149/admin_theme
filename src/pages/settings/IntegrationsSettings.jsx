import { useState } from 'react'
import { Search, Plus, ExternalLink, CheckCircle, XCircle, Settings, RefreshCw, Trash2 } from 'lucide-react'
import Card, { CardHeader } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { ConfirmModal } from '../../components/ui/Modal'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../utils/cn'

const INTEGRATIONS = [
  { id: 'slack',    name: 'Slack',          desc: 'Send notifications and alerts to Slack channels',         category: 'Communication', logo: '💬', connected: true,  connectedAs: '#alerts-channel', color: 'bg-[#4A154B]' },
  { id: 'github',   name: 'GitHub',          desc: 'Sync issues, PRs, and deployments with your workflow',   category: 'Development',   logo: '🐙', connected: true,  connectedAs: 'divyesh-org',     color: 'bg-gray-900' },
  { id: 'stripe',   name: 'Stripe',          desc: 'Sync payments, subscriptions, and customer data',        category: 'Payments',      logo: '💳', connected: true,  connectedAs: 'Live mode',        color: 'bg-[#635BFF]' },
  { id: 'zapier',   name: 'Zapier',          desc: 'Automate workflows by connecting with 5,000+ apps',      category: 'Automation',    logo: '⚡', connected: false, connectedAs: null,               color: 'bg-orange-500' },
  { id: 'intercom', name: 'Intercom',        desc: 'Sync users and trigger in-app messages from events',     category: 'Communication', logo: '💙', connected: false, connectedAs: null,               color: 'bg-blue-500' },
  { id: 'analytics',name: 'Google Analytics',desc: 'Track page views, events, and user journeys',            category: 'Analytics',     logo: '📊', connected: true,  connectedAs: 'UA-XXXXXXXX-1',   color: 'bg-yellow-500' },
  { id: 'mailchimp',name: 'Mailchimp',       desc: 'Sync contacts and trigger email campaigns from events',  category: 'Marketing',     logo: '🐒', connected: false, connectedAs: null,               color: 'bg-yellow-400' },
  { id: 'jira',     name: 'Jira',            desc: 'Create and update issues directly from the dashboard',   category: 'Development',   logo: '📋', connected: false, connectedAs: null,               color: 'bg-blue-600' },
  { id: 'sentry',   name: 'Sentry',          desc: 'Monitor errors and performance issues in real-time',     category: 'Monitoring',    logo: '🔍', connected: true,  connectedAs: 'adminpanel-prod',  color: 'bg-violet-600' },
  { id: 'twilio',   name: 'Twilio',          desc: 'Send SMS alerts and verification codes to users',        category: 'Communication', logo: '📱', connected: false, connectedAs: null,               color: 'bg-red-600' },
  { id: 'aws',      name: 'AWS S3',          desc: 'Store and serve files directly from your S3 bucket',     category: 'Infrastructure',logo: '☁️', connected: true,  connectedAs: 'ap-south-1',       color: 'bg-amber-500' },
  { id: 'hubspot',  name: 'HubSpot',         desc: 'Sync leads, contacts, and deals with HubSpot CRM',      category: 'Marketing',     logo: '🧡', connected: false, connectedAs: null,               color: 'bg-orange-600' },
]

const CATEGORIES = ['All', 'Communication', 'Development', 'Payments', 'Analytics', 'Marketing', 'Monitoring', 'Infrastructure', 'Automation']

export default function IntegrationsSettings() {
  const toast = useToast()
  const [integrations, setIntegrations] = useState(INTEGRATIONS)
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('All')
  const [disconnectTarget, setDisconnectTarget] = useState(null)

  const filtered = integrations.filter(i =>
    (cat === 'All' || i.category === cat) &&
    (!search || i.name.toLowerCase().includes(search.toLowerCase()) || i.desc.toLowerCase().includes(search.toLowerCase()))
  )

  const toggle = (id) => {
    const item = integrations.find(i => i.id === id)
    if (item.connected) { setDisconnectTarget(item); return }
    setIntegrations(prev => prev.map(i => i.id === id ? { ...i, connected: true, connectedAs: 'Connected' } : i))
    toast.success(`${item.name} connected successfully!`)
  }

  const disconnect = () => {
    setIntegrations(prev => prev.map(i => i.id === disconnectTarget.id ? { ...i, connected: false, connectedAs: null } : i))
    toast.info(`${disconnectTarget.name} disconnected`)
    setDisconnectTarget(null)
  }

  const connected = integrations.filter(i => i.connected).length

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">Integrations</p>
          <p className="text-xs text-gray-400">{connected} of {integrations.length} connected</p>
        </div>
        <Button size="sm" variant="outline" leftIcon={Plus} onClick={() => toast.info('Request integration')}>Request integration</Button>
      </div>

      {/* Search + filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search integrations…"
            className="w-full pl-9 pr-3 h-9 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        </div>
        <div className="flex flex-wrap gap-1">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCat(c)}
              className={cn('px-3 h-9 text-xs font-medium rounded-xl transition-colors whitespace-nowrap',
                cat === c ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
              )}>{c}</button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(item => (
          <div key={item.id} className={cn('card p-4 hover:shadow-elevated transition-shadow', item.connected && 'ring-1 ring-green-200 dark:ring-green-900/60')}>
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-3">
                <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0', item.color)}>
                  {item.logo}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{item.name}</p>
                  <span className="text-[10px] font-medium bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-1.5 py-0.5 rounded-full">{item.category}</span>
                </div>
              </div>
              {item.connected && (
                <button onClick={() => toast.info(`${item.name} settings`)}
                  className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors shrink-0">
                  <Settings size={14} />
                </button>
              )}
            </div>

            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-3">{item.desc}</p>

            {item.connected && item.connectedAs && (
              <div className="flex items-center gap-1.5 mb-3 text-xs">
                <CheckCircle size={11} className="text-green-500 shrink-0" />
                <span className="text-green-600 dark:text-green-400 font-medium">Connected</span>
                <span className="text-gray-400">· {item.connectedAs}</span>
              </div>
            )}

            <div className="flex items-center gap-2">
              <button
                onClick={() => toggle(item.id)}
                className={cn('flex-1 py-1.5 rounded-xl text-xs font-semibold transition-colors',
                  item.connected
                    ? 'border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                )}>
                {item.connected ? 'Disconnect' : 'Connect'}
              </button>
              <button onClick={() => toast.info(`${item.name} docs`)}
                className="p-1.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-400 hover:text-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <ExternalLink size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="card p-12 text-center">
          <p className="text-sm text-gray-400">No integrations found for "{search}"</p>
        </div>
      )}

      <ConfirmModal open={!!disconnectTarget} onClose={() => setDisconnectTarget(null)} onConfirm={disconnect}
        type="danger" title={`Disconnect ${disconnectTarget?.name}?`}
        message="This will remove the integration and revoke all permissions. You can reconnect anytime."
        confirmText="Disconnect" />
    </div>
  )
}
