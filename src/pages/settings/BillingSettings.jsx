import { useState } from 'react'
import { CreditCard, Download, CheckCircle, Zap, Building, ArrowRight, AlertCircle, Plus, Trash2 } from 'lucide-react'
import Card, { CardHeader } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import { ConfirmModal } from '../../components/ui/Modal'
import Alert from '../../components/ui/Alert'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../utils/cn'

const PLANS = [
  { id: 'free',       name: 'Free',       price: 0,    period: 'forever', features: ['5 users','10 GB storage','Basic analytics','Email support'], color: 'gray' },
  { id: 'starter',    name: 'Starter',    price: 29,   period: 'mo',      features: ['25 users','50 GB storage','Advanced analytics','Priority email'], color: 'blue' },
  { id: 'pro',        name: 'Pro',        price: 79,   period: 'mo',      features: ['Unlimited users','200 GB storage','Full analytics','Live chat + phone','API access','Custom roles'], color: 'primary', popular: true },
  { id: 'enterprise', name: 'Enterprise', price: null, period: null,      features: ['Everything in Pro','Unlimited storage','SLA guarantee','Dedicated support','SSO & SAML','Custom contracts'], color: 'purple' },
]

const INVOICES = [
  { id: 'INV-2026-005', date: 'May 1, 2026',   amount: 79, status: 'paid',    plan: 'Pro Monthly' },
  { id: 'INV-2026-004', date: 'Apr 1, 2026',   amount: 79, status: 'paid',    plan: 'Pro Monthly' },
  { id: 'INV-2026-003', date: 'Mar 1, 2026',   amount: 79, status: 'paid',    plan: 'Pro Monthly' },
  { id: 'INV-2026-002', date: 'Feb 1, 2026',   amount: 79, status: 'paid',    plan: 'Pro Monthly' },
  { id: 'INV-2026-001', date: 'Jan 1, 2026',   amount: 79, status: 'paid',    plan: 'Pro Monthly' },
  { id: 'INV-2025-012', date: 'Dec 1, 2025',   amount: 29, status: 'paid',    plan: 'Starter Monthly' },
]

const PLAN_COLORS = {
  gray:    'border-gray-200 dark:border-gray-700',
  blue:    'border-blue-200 dark:border-blue-800',
  primary: 'border-primary-500 dark:border-primary-500',
  purple:  'border-violet-200 dark:border-violet-800',
}
const PLAN_BTN = {
  gray:    'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200',
  blue:    'bg-blue-600 text-white hover:bg-blue-700',
  primary: 'bg-primary-600 text-white hover:bg-primary-700',
  purple:  'bg-violet-600 text-white hover:bg-violet-700',
}

export default function BillingSettings() {
  const toast = useToast()
  const [currentPlan] = useState('pro')
  const [billing, setBilling] = useState('monthly')
  const [cancelOpen, setCancelOpen] = useState(false)

  return (
    <div className="space-y-5 animate-fade-in">
      <Alert variant="info" title="You are on the Pro plan">
        Your next invoice of $79.00 is due on June 1, 2026. Auto-renewal is enabled.
      </Alert>

      {/* Toggle billing period */}
      <div className="flex items-center justify-center gap-3 mb-2">
        <span className={cn('text-sm font-medium', billing === 'monthly' ? 'text-gray-900 dark:text-gray-100' : 'text-gray-400')}>Monthly</span>
        <button onClick={() => setBilling(b => b === 'monthly' ? 'annual' : 'monthly')}
          className="relative w-12 h-6 rounded-full transition-colors"
          style={{ backgroundColor: billing === 'annual' ? '#4f46e5' : '#d1d5db' }}>
          <span className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm"
            style={{ transform: `translateX(${billing === 'annual' ? 24 : 0}px)`, transition: 'transform 0.25s cubic-bezier(0.4,0,0.2,1)' }} />
        </button>
        <span className={cn('text-sm font-medium', billing === 'annual' ? 'text-gray-900 dark:text-gray-100' : 'text-gray-400')}>
          Annual <span className="text-green-600 dark:text-green-400 text-xs font-bold">Save 20%</span>
        </span>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {PLANS.map(plan => {
          const isCurrent = plan.id === currentPlan
          const price = plan.price === null ? null : billing === 'annual' ? Math.round(plan.price * 0.8) : plan.price
          return (
            <div key={plan.id} className={cn('card p-5 relative border-2 transition-shadow hover:shadow-elevated', PLAN_COLORS[plan.color])}>
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-600 text-white text-[10px] font-bold px-3 py-0.5 rounded-full">MOST POPULAR</span>
              )}
              {isCurrent && (
                <span className="absolute -top-3 right-3 bg-green-500 text-white text-[10px] font-bold px-3 py-0.5 rounded-full flex items-center gap-1"><CheckCircle size={9} /> Current</span>
              )}
              <p className="font-bold text-gray-900 dark:text-gray-100 mb-1">{plan.name}</p>
              <div className="mb-4">
                {price === null ? (
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">Custom</p>
                ) : price === 0 ? (
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">Free</p>
                ) : (
                  <div>
                    <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">${price}</span>
                    <span className="text-xs text-gray-400">/{billing === 'annual' ? 'mo, billed annually' : plan.period}</span>
                  </div>
                )}
              </div>
              <ul className="space-y-1.5 mb-5">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-xs text-gray-600 dark:text-gray-400">
                    <CheckCircle size={12} className="text-green-500 shrink-0 mt-0.5" /> {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => isCurrent ? null : toast.success(`Switching to ${plan.name}…`)}
                className={cn('w-full py-2 rounded-xl text-xs font-semibold transition-colors', PLAN_BTN[plan.color], isCurrent && 'opacity-60 cursor-not-allowed')}>
                {isCurrent ? 'Current plan' : plan.price === null ? 'Contact sales' : `Switch to ${plan.name}`}
              </button>
            </div>
          )
        })}
      </div>

      {/* Payment method */}
      <Card>
        <CardHeader title="Payment Method" description="Manage your billing details" />
        <div className="flex items-center justify-between p-4 border border-gray-100 dark:border-gray-700 rounded-xl mb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <CreditCard size={16} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-800 dark:text-gray-200">Visa ending in 4242</p>
              <p className="text-xs text-gray-400">Expires 08/2028 · Default</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 px-2 py-0.5 rounded-full font-medium">Default</span>
            <button onClick={() => toast.info('Edit card')} className="text-xs text-primary-600 dark:text-primary-400 hover:underline">Edit</button>
          </div>
        </div>
        <Button size="sm" variant="outline" leftIcon={Plus} onClick={() => toast.info('Add payment method')}>Add payment method</Button>
      </Card>

      {/* Invoices */}
      <Card padding={false}>
        <div className="p-5 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
          <CardHeader title="Billing History" description={`${INVOICES.length} invoices`} className="mb-0" />
          <Button size="sm" variant="outline" leftIcon={Download} onClick={() => toast.success('Downloading all invoices…')}>Download all</Button>
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50/50 dark:bg-gray-800/50">
              {['Invoice','Date','Plan','Amount','Status',''].map(h => (
                <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
            {INVOICES.map(inv => (
              <tr key={inv.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/40 transition-colors">
                <td className="px-5 py-3.5 text-sm font-mono text-primary-600 dark:text-primary-400">{inv.id}</td>
                <td className="px-5 py-3.5 text-sm text-gray-600 dark:text-gray-400">{inv.date}</td>
                <td className="px-5 py-3.5 text-sm text-gray-600 dark:text-gray-400">{inv.plan}</td>
                <td className="px-5 py-3.5 text-sm font-semibold text-gray-800 dark:text-gray-200">${inv.amount}.00</td>
                <td className="px-5 py-3.5">
                  <span className="text-xs font-medium bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 px-2 py-1 rounded-full capitalize">{inv.status}</span>
                </td>
                <td className="px-5 py-3.5">
                  <button onClick={() => toast.success(`Downloading ${inv.id}…`)} className="text-xs text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 flex items-center gap-1 transition-colors">
                    <Download size={12} /> PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Danger zone */}
      <Card>
        <p className="text-sm font-semibold text-red-600 dark:text-red-400 mb-3">Cancel Subscription</p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Cancelling will downgrade you to the Free plan at the end of your billing period (Jun 1, 2026). Your data will be retained.</p>
        <Button variant="outline" size="sm" className="!text-red-600 !border-red-200 hover:!bg-red-50 dark:hover:!bg-red-950/30" onClick={() => setCancelOpen(true)}>
          Cancel subscription
        </Button>
      </Card>

      <ConfirmModal open={cancelOpen} onClose={() => setCancelOpen(false)} onConfirm={() => { toast.info('Subscription cancelled'); setCancelOpen(false) }}
        type="danger" title="Cancel subscription?" message="You will be downgraded to Free on June 1, 2026. No further charges will be made." confirmText="Yes, cancel" />
    </div>
  )
}
