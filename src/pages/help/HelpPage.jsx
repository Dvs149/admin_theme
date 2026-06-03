import { useState } from 'react'
import {
  Search, ChevronDown, ChevronUp, ExternalLink, MessageCircle,
  Mail, BookOpen, Video, FileText, Zap, Shield, CreditCard,
  Users, Settings, LifeBuoy, CheckCircle, Clock, AlertCircle,
  ArrowRight, Star, ThumbsUp, ThumbsDown
} from 'lucide-react'
import Breadcrumb from '../../components/ui/Breadcrumb'
import Card, { CardHeader } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../utils/cn'

const FAQS = [
  {
    cat: 'Getting Started',
    items: [
      { q: 'How do I create my first admin account?', a: 'Navigate to Settings → Profile and fill in your account details. Your account was automatically created when you signed up. You can update your name, email, profile photo, and timezone from the Profile settings page.' },
      { q: 'How do I invite team members?', a: 'Go to Users → Create User and fill in their details. They will receive an email invitation to set up their password. You can assign roles during creation or update them later from User Roles.' },
      { q: 'What are the system requirements?', a: 'AdminPanel works in any modern browser — Chrome 90+, Firefox 88+, Safari 14+, or Edge 90+. No installation required. For the best experience, we recommend Chrome or Edge with a screen resolution of at least 1280×720.' },
    ]
  },
  {
    cat: 'Billing & Plans',
    items: [
      { q: 'How do I upgrade my plan?', a: 'Go to Settings → Billing and click "Upgrade Plan". You can switch between Free, Starter, Pro, and Enterprise plans. Upgrades take effect immediately and you will be charged the prorated difference.' },
      { q: 'Can I cancel my subscription anytime?', a: 'Yes, you can cancel anytime from Settings → Billing. Your access continues until the end of the current billing period. After cancellation, your data is retained for 30 days before deletion.' },
      { q: 'What payment methods do you accept?', a: 'We accept all major credit and debit cards (Visa, Mastercard, Amex), PayPal, and bank transfers for annual plans over $500. All payments are processed securely through Stripe.' },
    ]
  },
  {
    cat: 'API & Integrations',
    items: [
      { q: 'Where can I find my API keys?', a: 'Go to Settings → API Keys. You can create multiple keys with different permission scopes. Keep your keys secure — never share them publicly or commit them to version control.' },
      { q: 'Is there a rate limit on API requests?', a: 'Yes. Free plans are limited to 100 requests/minute, Starter to 500/min, Pro to 2,000/min, and Enterprise plans have custom limits. Rate limit headers are included in every response.' },
      { q: 'Which integrations are available?', a: 'We currently support Slack, GitHub, Stripe, Zapier, Webhooks, Google Analytics, Intercom, and Mailchimp. More integrations are added monthly. You can also build custom integrations using our REST API.' },
    ]
  },
  {
    cat: 'Security',
    items: [
      { q: 'How is my data protected?', a: 'All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We are SOC 2 Type II certified and GDPR compliant. Data is stored in AWS eu-west-1 and us-east-1 regions with automatic backups every 6 hours.' },
      { q: 'Can I enable two-factor authentication?', a: 'Yes. Go to Settings → Security and toggle on Two-Factor Authentication. We support authenticator apps (Google Authenticator, Authy) and SMS codes. We recommend using an authenticator app for best security.' },
    ]
  },
]

const DOCS = [
  { icon: Zap,        title: 'Quick Start Guide',        desc: 'Get up and running in 5 minutes',       badge: 'Popular', color: 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400' },
  { icon: Users,      title: 'User Management',           desc: 'Manage roles, permissions, and access',  badge: null,     color: 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400' },
  { icon: Shield,     title: 'Security Best Practices',   desc: 'Keep your account safe and compliant',   badge: null,     color: 'bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400' },
  { icon: CreditCard, title: 'Billing & Invoices',        desc: 'Plans, payments, and receipts',          badge: null,     color: 'bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-400' },
  { icon: FileText,   title: 'API Reference',             desc: 'Full REST API documentation',            badge: 'Updated', color: 'bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400' },
  { icon: Settings,   title: 'Integrations Guide',        desc: 'Connect your favourite tools',           badge: null,     color: 'bg-pink-100 dark:bg-pink-900/40 text-pink-600 dark:text-pink-400' },
]

const SYSTEM_STATUS = [
  { service: 'API',              status: 'operational' },
  { service: 'Dashboard',        status: 'operational' },
  { service: 'Authentication',   status: 'operational' },
  { service: 'Webhooks',         status: 'degraded'    },
  { service: 'Email Delivery',   status: 'operational' },
  { service: 'File Storage',     status: 'operational' },
]

function FaqItem({ item }) {
  const [open, setOpen] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const toast = useToast()
  return (
    <div className="border-b border-gray-100 dark:border-gray-700 last:border-0">
      <button onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between gap-4 py-4 text-left group">
        <span className={cn('text-sm font-medium', open ? 'text-primary-600 dark:text-primary-400' : 'text-gray-800 dark:text-gray-200 group-hover:text-primary-600 dark:group-hover:text-primary-400')}>
          {item.q}
        </span>
        {open ? <ChevronUp size={16} className="text-primary-500 shrink-0" /> : <ChevronDown size={16} className="text-gray-400 shrink-0" />}
      </button>
      {open && (
        <div className="pb-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.a}</p>
          <div className="flex items-center gap-3 mt-3">
            <span className="text-xs text-gray-400">Was this helpful?</span>
            {['up','down'].map(dir => (
              <button key={dir} onClick={() => { setFeedback(dir); toast.success('Thanks for your feedback!') }}
                className={cn('p-1.5 rounded-lg transition-colors text-xs',
                  feedback === dir ? 'bg-primary-100 dark:bg-primary-900/40 text-primary-600' : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                )}>
                {dir === 'up' ? <ThumbsUp size={13} /> : <ThumbsDown size={13} />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function HelpPage() {
  const toast = useToast()
  const [search, setSearch] = useState('')
  const [activeCat, setActiveCat] = useState('all')
  const [ticketForm, setTicketForm] = useState({ subject: '', message: '', priority: 'medium' })

  const allFaqs = FAQS.flatMap(g => g.items.map(i => ({ ...i, cat: g.cat })))
  const filteredFaqs = allFaqs.filter(f =>
    (activeCat === 'all' || f.cat === activeCat) &&
    (!search || f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase()))
  )
  const grouped = FAQS.map(g => ({ ...g, items: g.items.filter(i => filteredFaqs.find(f => f.q === i.q)) })).filter(g => g.items.length > 0)

  const submitTicket = () => {
    if (!ticketForm.subject.trim() || !ticketForm.message.trim()) return
    toast.success('Ticket submitted! We will respond within 24 hours.')
    setTicketForm({ subject: '', message: '', priority: 'medium' })
  }

  const degraded = SYSTEM_STATUS.filter(s => s.status !== 'operational').length

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <Breadcrumb items={[{ label: 'Help & Support' }]} />
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">Help & Support</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Find answers, docs, and get in touch with our team</p>
      </div>

      {/* Hero search */}
      <div className="bg-gradient-to-br from-primary-600 to-violet-600 rounded-2xl p-8 text-center">
        <h2 className="text-xl font-bold text-white mb-2">How can we help you?</h2>
        <p className="text-primary-200 text-sm mb-5">Search our knowledge base or browse categories below</p>
        <div className="relative max-w-md mx-auto">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search help articles…"
            className="w-full pl-11 pr-4 py-3 rounded-xl text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50 shadow-lg" />
        </div>
      </div>

      {/* Contact options */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: MessageCircle, title: 'Live Chat',       desc: 'Chat with our support team', action: 'Start chat',     color: 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/40', badge: 'Online' },
          { icon: Mail,          title: 'Email Support',   desc: 'Get a reply within 24 hours', action: 'Send email',    color: 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/40',   badge: null },
          { icon: Video,         title: 'Book a Demo',     desc: 'Schedule a 30-min call',      action: 'Book now',      color: 'text-violet-600 dark:text-violet-400 bg-violet-100 dark:bg-violet-900/40', badge: null },
        ].map(opt => {
          const Icon = opt.icon
          return (
            <div key={opt.title} className="card p-5 hover:shadow-elevated transition-shadow">
              <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center mb-3', opt.color.split(' ').slice(2).join(' '))}>
                <Icon size={18} className={opt.color.split(' ').slice(0, 2).join(' ')} />
              </div>
              <div className="flex items-center gap-2 mb-1">
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{opt.title}</p>
                {opt.badge && <span className="text-[10px] font-bold bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400 px-1.5 py-0.5 rounded-full">{opt.badge}</span>}
              </div>
              <p className="text-xs text-gray-400 mb-3">{opt.desc}</p>
              <button onClick={() => toast.info(`${opt.action} clicked`)}
                className="text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
                {opt.action} <ArrowRight size={12} />
              </button>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* FAQ */}
        <div className="lg:col-span-2 space-y-4">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2">
            {['all', ...FAQS.map(g => g.cat)].map(cat => (
              <button key={cat} onClick={() => setActiveCat(cat)}
                className={cn('px-3 py-1.5 text-xs font-medium rounded-xl transition-colors',
                  activeCat === cat
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                )}>
                {cat === 'all' ? 'All Topics' : cat}
              </button>
            ))}
          </div>

          {grouped.length === 0 ? (
            <div className="card p-10 text-center">
              <Search size={24} className="mx-auto text-gray-300 dark:text-gray-600 mb-2" />
              <p className="text-sm text-gray-500">No results for "{search}"</p>
            </div>
          ) : grouped.map(group => (
            <Card key={group.cat}>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">{group.cat}</p>
              {group.items.map(item => <FaqItem key={item.q} item={item} />)}
            </Card>
          ))}

          {/* Submit ticket */}
          <Card>
            <CardHeader title="Submit a Support Ticket" description="Can't find your answer? Send us a message." />
            <div className="space-y-3">
              <input value={ticketForm.subject} onChange={e => setTicketForm(f => ({ ...f, subject: e.target.value }))}
                placeholder="Subject"
                className="w-full px-3 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
              <select value={ticketForm.priority} onChange={e => setTicketForm(f => ({ ...f, priority: e.target.value }))}
                className="w-full px-3 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority — Urgent</option>
              </select>
              <textarea value={ticketForm.message} onChange={e => setTicketForm(f => ({ ...f, message: e.target.value }))}
                placeholder="Describe your issue in detail…"
                rows={4}
                className="w-full px-3 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none" />
              <Button onClick={submitTicket} disabled={!ticketForm.subject.trim() || !ticketForm.message.trim()} leftIcon={Mail}>
                Submit Ticket
              </Button>
            </div>
          </Card>
        </div>

        {/* Right sidebar */}
        <div className="space-y-4">
          {/* System status */}
          <Card>
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">System Status</p>
              <span className={cn('flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full',
                degraded > 0
                  ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300'
                  : 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300'
              )}>
                <span className={cn('w-1.5 h-1.5 rounded-full', degraded > 0 ? 'bg-amber-500' : 'bg-green-500 animate-pulse')} />
                {degraded > 0 ? `${degraded} degraded` : 'All operational'}
              </span>
            </div>
            <div className="space-y-2">
              {SYSTEM_STATUS.map(s => (
                <div key={s.service} className="flex items-center justify-between text-xs">
                  <span className="text-gray-600 dark:text-gray-400">{s.service}</span>
                  <div className="flex items-center gap-1.5">
                    {s.status === 'operational'
                      ? <><CheckCircle size={12} className="text-green-500" /><span className="text-green-600 dark:text-green-400">Operational</span></>
                      : <><AlertCircle size={12} className="text-amber-500" /><span className="text-amber-600 dark:text-amber-400 capitalize">{s.status}</span></>
                    }
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Documentation */}
          <Card>
            <CardHeader title="Documentation" description="Guides and references" />
            <div className="space-y-2">
              {DOCS.map(doc => {
                const Icon = doc.icon
                return (
                  <button key={doc.title} onClick={() => toast.info(`Opening: ${doc.title}`)}
                    className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group text-left">
                    <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center shrink-0', doc.color.split(' ').slice(2).join(' '))}>
                      <Icon size={14} className={doc.color.split(' ').slice(0, 2).join(' ')} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-xs font-medium text-gray-700 dark:text-gray-300 truncate">{doc.title}</p>
                        {doc.badge && <span className="text-[9px] font-bold bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 px-1.5 py-0.5 rounded-full">{doc.badge}</span>}
                      </div>
                      <p className="text-[10px] text-gray-400 truncate">{doc.desc}</p>
                    </div>
                    <ExternalLink size={12} className="text-gray-300 group-hover:text-gray-500 shrink-0 transition-colors" />
                  </button>
                )
              })}
            </div>
          </Card>

          {/* Recent updates */}
          <Card>
            <CardHeader title="Recent Updates" />
            <div className="space-y-3">
              {[
                { version: 'v2.5.0', date: 'May 28', note: 'Calendar page, notification engine', type: 'release' },
                { version: 'v2.4.2', date: 'May 15', note: 'Fixed API rate limit headers',        type: 'patch'   },
                { version: 'v2.4.0', date: 'May 06', note: 'Orders management, bulk actions',     type: 'release' },
              ].map(u => (
                <div key={u.version} className="flex items-start gap-2.5">
                  <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded mt-0.5',
                    u.type === 'release' ? 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300' : 'bg-gray-100 dark:bg-gray-700 text-gray-500'
                  )}>{u.version}</span>
                  <div>
                    <p className="text-xs text-gray-700 dark:text-gray-300">{u.note}</p>
                    <p className="text-[10px] text-gray-400">{u.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
