import { useState, useMemo } from 'react'
import {
  AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts'
import {
  DollarSign, TrendingUp, Wallet, ArrowUpRight, ArrowDownRight,
  Download, Plus, CreditCard, Building2, ShoppingBag, Zap, Users, Server
} from 'lucide-react'
import { useToast } from '../../context/ToastContext'

const TOOLTIP = {
  contentStyle: { background: '#081528', border: '1px solid rgba(0,180,255,.2)', borderRadius: 10, color: '#cde8f8', fontSize: 11 },
  itemStyle: { color: '#cde8f8' },
  labelStyle: { color: '#4a7a9b' },
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const REVENUE = MONTHS.map((m, i) => ({
  m,
  revenue: Math.round(180000 + i * 12000 + Math.sin(i) * 30000),
  expenses: Math.round(110000 + i * 6000 + Math.cos(i) * 18000),
}))

const EXPENSE_BREAKDOWN = [
  { label: 'Payroll',        value: 420000, color: '#00c8ff', icon: Users },
  { label: 'Infrastructure', value: 185000, color: '#8b5cf6', icon: Server },
  { label: 'Marketing',      value: 142000, color: '#f59e0b', icon: Zap },
  { label: 'Operations',     value: 98000,  color: '#00e896', icon: Building2 },
  { label: 'Software',       value: 64000,  color: '#e879f9', icon: ShoppingBag },
]

const TRANSACTIONS = [
  { id: 'TXN-8841', name: 'Stripe Payout',          type: 'income',  amount: 48200,  method: 'Bank Transfer', date: '2026-05-30', status: 'completed' },
  { id: 'TXN-8840', name: 'AWS Infrastructure',     type: 'expense', amount: 12840,  method: 'Visa •••• 4242', date: '2026-05-29', status: 'completed' },
  { id: 'TXN-8839', name: 'Enterprise Plan — Acme', type: 'income',  amount: 24000,  method: 'Wire',          date: '2026-05-28', status: 'completed' },
  { id: 'TXN-8838', name: 'Google Ads',             type: 'expense', amount: 8600,   method: 'Mastercard',    date: '2026-05-27', status: 'pending' },
  { id: 'TXN-8837', name: 'Subscription Revenue',   type: 'income',  amount: 91500,  method: 'Stripe',        date: '2026-05-26', status: 'completed' },
  { id: 'TXN-8836', name: 'Payroll — May',          type: 'expense', amount: 142000, method: 'ACH',           date: '2026-05-25', status: 'completed' },
  { id: 'TXN-8835', name: 'Refund — Order #2291',   type: 'expense', amount: 1240,   method: 'Stripe',        date: '2026-05-24', status: 'completed' },
  { id: 'TXN-8834', name: 'Annual Contract — Nova', type: 'income',  amount: 120000, method: 'Wire',          date: '2026-05-23', status: 'completed' },
]

const ST_CFG = {
  completed: { color: '#00e896', label: 'Completed' },
  pending:   { color: '#f59e0b', label: 'Pending' },
  failed:    { color: '#ff2d55', label: 'Failed' },
}

const fmt = n => '$' + n.toLocaleString()
function SectionLabel({ children }) {
  return <div className="text-[9px] font-black tracking-[.25em] mb-3" style={{ color: '#2c5472' }}>{children}</div>
}

export default function FinanceV2() {
  const toast = useToast()
  const [range, setRange] = useState('YTD')
  const [txnFilter, setTxnFilter] = useState('all')

  const totalRev = REVENUE.reduce((s, r) => s + r.revenue, 0)
  const totalExp = REVENUE.reduce((s, r) => s + r.expenses, 0)
  const totalExpense = EXPENSE_BREAKDOWN.reduce((s, e) => s + e.value, 0)

  const filteredTxns = useMemo(
    () => txnFilter === 'all' ? TRANSACTIONS : TRANSACTIONS.filter(t => t.type === txnFilter),
    [txnFilter]
  )

  const stats = [
    { label: 'Total Revenue', value: fmt(totalRev), delta: '+18.2%', up: true,  color: '#00e896', icon: DollarSign },
    { label: 'Total Expenses', value: fmt(totalExp), delta: '+6.4%',  up: false, color: '#f59e0b', icon: Wallet },
    { label: 'Net Profit',    value: fmt(totalRev - totalExp), delta: '+24.1%', up: true, color: '#00c8ff', icon: TrendingUp },
    { label: 'MRR',           value: '$184.5k', delta: '+9.8%', up: true, color: '#8b5cf6', icon: CreditCard },
  ]

  return (
    <div className="p-5 space-y-4 v2-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[9px] font-black tracking-[.2em] mb-1" style={{ color: '#2c5472' }}>SYSTEM</div>
          <h1 className="text-2xl font-black text-white">Finance</h1>
          <p className="text-sm mt-0.5" style={{ color: '#4a7a9b' }}>Revenue, expenses & cash-flow overview</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: 'rgba(0,30,70,.6)', border: '1px solid rgba(0,140,220,.12)' }}>
            {['MTD', 'QTD', 'YTD'].map(r => (
              <button key={r} onClick={() => setRange(r)}
                className="px-2.5 h-7 rounded-lg text-[11px] font-bold transition-all"
                style={range === r ? { background: 'rgba(0,232,150,.2)', color: '#00e896' } : { color: '#4a7a9b' }}>
                {r}
              </button>
            ))}
          </div>
          <button onClick={() => toast.success('Statement exported')} className="flex items-center gap-1.5 px-3 h-9 rounded-xl text-xs font-semibold v2-btn-ghost">
            <Download size={13} /> Export
          </button>
          <button onClick={() => toast.info('Record transaction')} className="flex items-center gap-1.5 px-4 h-9 rounded-xl text-sm font-bold v2-btn">
            <Plus size={14} /> Transaction
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {stats.map(s => (
          <div key={s.label} className="v2-card p-4" style={{ borderColor: `${s.color}22` }}>
            <div className="flex items-center justify-between mb-2">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: `${s.color}18`, border: `1px solid ${s.color}30` }}>
                <s.icon size={16} style={{ color: s.color, filter: `drop-shadow(0 0 5px ${s.color})` }} />
              </div>
              <span className="flex items-center gap-0.5 text-[10px] font-bold" style={{ color: s.up ? '#00e896' : '#f59e0b' }}>
                {s.up ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}{s.delta}
              </span>
            </div>
            <div className="text-xl font-black font-mono text-white" style={{ textShadow: `0 0 16px ${s.color}40` }}>{s.value}</div>
            <div className="text-[10px] font-semibold mt-0.5" style={{ color: '#4a7a9b' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Revenue vs expenses */}
        <div className="col-span-2 v2-card v2-card-green p-4">
          <div className="flex items-center justify-between mb-3">
            <SectionLabel>REVENUE VS EXPENSES — {range}</SectionLabel>
            <div className="flex items-center gap-4">
              {[['#00e896', 'Revenue'], ['#f59e0b', 'Expenses']].map(([c, l]) => (
                <div key={l} className="flex items-center gap-1.5 text-[10px]">
                  <span className="w-3 h-0.5 inline-block rounded" style={{ background: c, boxShadow: `0 0 4px ${c}` }} />
                  <span style={{ color: '#4a7a9b' }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={REVENUE} margin={{ top: 5, right: 5, left: -4, bottom: 0 }}>
              <defs>
                {[['revG', '#00e896'], ['expG', '#f59e0b']].map(([id, c]) => (
                  <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={c} stopOpacity={0.25} />
                    <stop offset="95%" stopColor={c} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,100,180,.1)" />
              <XAxis dataKey="m" tick={{ fill: '#2c5472', fontSize: 9 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#2c5472', fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip {...TOOLTIP} formatter={v => [fmt(v), '']} />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#00e896" fill="url(#revG)" strokeWidth={2} dot={false} style={{ filter: 'drop-shadow(0 0 4px rgba(0,232,150,.5))' }} />
              <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#f59e0b" fill="url(#expG)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Expense breakdown */}
        <div className="v2-card v2-card-purple p-4">
          <SectionLabel>EXPENSE BREAKDOWN</SectionLabel>
          <div className="space-y-3">
            {EXPENSE_BREAKDOWN.map(e => {
              const pct = Math.round((e.value / totalExpense) * 100)
              return (
                <div key={e.label}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="flex items-center gap-1.5 text-xs" style={{ color: '#cde8f8' }}>
                      <e.icon size={12} style={{ color: e.color }} /> {e.label}
                    </span>
                    <span className="font-mono text-[11px] font-bold" style={{ color: e.color }}>{fmt(e.value)}</span>
                  </div>
                  <div className="v2-track h-1.5">
                    <div className="h-1.5 rounded" style={{ width: `${pct}%`, background: `linear-gradient(90deg,${e.color}80,${e.color})`, boxShadow: `0 0 6px ${e.color}50` }} />
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-4 pt-3 border-t flex items-center justify-between" style={{ borderColor: 'rgba(0,100,180,.12)' }}>
            <span className="text-[11px]" style={{ color: '#4a7a9b' }}>Total spend</span>
            <span className="font-mono text-sm font-black text-white">{fmt(totalExpense)}</span>
          </div>
        </div>
      </div>

      {/* Transactions */}
      <div className="v2-card p-4">
        <div className="flex items-center justify-between mb-3">
          <SectionLabel>RECENT TRANSACTIONS</SectionLabel>
          <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: 'rgba(0,30,70,.6)', border: '1px solid rgba(0,140,220,.12)' }}>
            {['all', 'income', 'expense'].map(f => (
              <button key={f} onClick={() => setTxnFilter(f)}
                className="px-2.5 h-6 rounded-lg text-[10px] font-bold capitalize transition-all"
                style={txnFilter === f ? { background: 'rgba(0,232,150,.2)', color: '#00e896' } : { color: '#4a7a9b' }}>
                {f}
              </button>
            ))}
          </div>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[10px] font-black tracking-wider" style={{ color: '#2c5472' }}>
              <th className="pb-2 pl-1">TRANSACTION</th>
              <th className="pb-2">METHOD</th>
              <th className="pb-2">DATE</th>
              <th className="pb-2">STATUS</th>
              <th className="pb-2 pr-1 text-right">AMOUNT</th>
            </tr>
          </thead>
          <tbody>
            {filteredTxns.map(t => {
              const cfg = ST_CFG[t.status]
              const income = t.type === 'income'
              return (
                <tr key={t.id} className="border-t" style={{ borderColor: 'rgba(0,100,180,.08)' }}>
                  <td className="py-2.5 pl-1">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: income ? 'rgba(0,232,150,.12)' : 'rgba(245,158,11,.12)', border: `1px solid ${income ? 'rgba(0,232,150,.25)' : 'rgba(245,158,11,.25)'}` }}>
                        {income ? <ArrowDownRight size={14} style={{ color: '#00e896' }} /> : <ArrowUpRight size={14} style={{ color: '#f59e0b' }} />}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">{t.name}</div>
                        <div className="font-mono text-[10px]" style={{ color: '#2c5472' }}>{t.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-2.5"><span className="text-[11px]" style={{ color: '#6b9dbf' }}>{t.method}</span></td>
                  <td className="py-2.5"><span className="font-mono text-[11px]" style={{ color: '#4a7a9b' }}>{t.date}</span></td>
                  <td className="py-2.5">
                    <span className="text-[10px] font-bold" style={{ color: cfg.color }}>● {cfg.label}</span>
                  </td>
                  <td className="py-2.5 pr-1 text-right font-mono text-sm font-black" style={{ color: income ? '#00e896' : '#f87171' }}>
                    {income ? '+' : '−'}{fmt(t.amount)}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
