import { useState, useMemo } from 'react'
import {
  Search, Download, Trash2, Eye, MoreHorizontal, ChevronUp, ChevronDown,
  RefreshCw, ShoppingCart, TrendingUp, Clock, CheckCircle2,
  Package, Truck, XCircle, CreditCard, MapPin, User, X, AlertTriangle
} from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../utils/cn'

// ── Data ─────────────────────────────────────────────────────────────────────
const CUSTOMERS = [
  { name: 'Emma Wilson',  email: 'emma@example.com',  city: 'New York, NY'       },
  { name: 'James Liu',    email: 'james@example.com', city: 'San Francisco, CA'  },
  { name: 'Sofia Chen',   email: 'sofia@example.com', city: 'Austin, TX'         },
  { name: 'Noah Davis',   email: 'noah@example.com',  city: 'Chicago, IL'        },
  { name: 'Lily Zhang',   email: 'lily@example.com',  city: 'Seattle, WA'        },
  { name: 'Max Brown',    email: 'max@example.com',   city: 'Boston, MA'         },
  { name: 'Aria Park',    email: 'aria@example.com',  city: 'Los Angeles, CA'    },
  { name: 'Leo Kim',      email: 'leo@example.com',   city: 'Miami, FL'          },
  { name: 'Zoe Wang',     email: 'zoe@example.com',   city: 'Denver, CO'         },
  { name: 'Sam Taylor',   email: 'sam@example.com',   city: 'Portland, OR'       },
]

const PRODS = [
  { name: 'Pro Dashboard',   price: 1240, category: 'Software'       },
  { name: 'Analytics Suite', price:  890, category: 'Software'       },
  { name: 'Data Connector',  price: 2100, category: 'Integration'    },
  { name: 'API Gateway',     price:  450, category: 'Infrastructure' },
  { name: 'Cloud Storage',   price: 3200, category: 'Infrastructure' },
  { name: 'Email Service',   price:  780, category: 'Communication'  },
  { name: 'Auth Module',     price: 2900, category: 'Security'       },
  { name: 'CRM Plugin',      price: 1650, category: 'Software'       },
]

const PAYMENT = ['Visa •••• 4242','Mastercard •••• 8710','PayPal','Stripe','Bank Transfer']
const STATUSES = ['completed','processing','shipped','pending','cancelled','refunded']
const AVATAR_GRADIENTS = [
  ['#0060ff','#00b8ff'],['#6d28d9','#a78bfa'],['#047857','#00e5b0'],
  ['#b45309','#f59e0b'],['#9d174d','#e879f9'],['#0369a1','#38bdf8'],
  ['#7c3aed','#c084fc'],['#0f766e','#2dd4bf'],['#b91c1c','#f87171'],['#15803d','#4ade80'],
]

const ORDERS = Array.from({ length: 60 }, (_, i) => {
  const c = CUSTOMERS[i % CUSTOMERS.length]
  const p = PRODS[i % PRODS.length]
  const qty = (i % 3) + 1
  return {
    id: `#ORD-${9000 - i}`,
    customer: c, product: p.name, category: p.category,
    amount: p.price * qty, qty,
    status: STATUSES[i % STATUSES.length],
    payment: PAYMENT[i % PAYMENT.length],
    date: new Date(2025, 7, 28 - (i % 28)).toISOString(),
  }
})

const STATUS_CFG = {
  completed:  { color: '#00e896', bg: 'rgba(0,232,150,.1)',  border: 'rgba(0,232,150,.25)',  label: 'Completed',  icon: CheckCircle2 },
  processing: { color: '#00c8ff', bg: 'rgba(0,200,255,.1)',  border: 'rgba(0,200,255,.25)',  label: 'Processing', icon: Clock },
  shipped:    { color: '#8b5cf6', bg: 'rgba(139,92,246,.1)', border: 'rgba(139,92,246,.25)', label: 'Shipped',    icon: Truck },
  pending:    { color: '#f59e0b', bg: 'rgba(245,158,11,.1)', border: 'rgba(245,158,11,.25)', label: 'Pending',    icon: Package },
  cancelled:  { color: '#ff2d55', bg: 'rgba(255,45,85,.1)',  border: 'rgba(255,45,85,.25)',  label: 'Cancelled',  icon: XCircle },
  refunded:   { color: '#e879f9', bg: 'rgba(232,121,249,.1)', border: 'rgba(232,121,249,.25)', label: 'Refunded', icon: RefreshCw },
}

// ── Helpers ───────────────────────────────────────────────────────────────────
const fmt = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2 })
const fmtDate = s => new Date(s).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

function Avatar({ name, idx }) {
  const [from, to] = AVATAR_GRADIENTS[idx % AVATAR_GRADIENTS.length]
  const ini = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
  return (
    <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black text-white shrink-0"
      style={{ background: `linear-gradient(135deg,${from},${to})`, boxShadow: `0 0 10px ${to}40` }}>
      {ini}
    </div>
  )
}

function StatusPill({ status }) {
  const cfg = STATUS_CFG[status]
  const Icon = cfg.icon
  return (
    <span className="flex items-center gap-1.5 text-[10px] font-black px-2.5 py-0.5 rounded-full w-fit"
      style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.border}` }}>
      <Icon size={10} /> {cfg.label}
    </span>
  )
}

function RowActions({ order, onView, onDelete }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative">
      <button onClick={() => setOpen(v => !v)} className="p-1.5 rounded-lg v2-btn-ghost">
        <MoreHorizontal size={14} style={{ color: '#4a7a9b' }} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-1 w-40 rounded-xl z-30 py-1 overflow-hidden"
            style={{ background: '#0a1525', border: '1px solid rgba(0,140,220,.2)', boxShadow: '0 12px 40px rgba(0,0,0,.6)' }}>
            <button onClick={() => { onView(); setOpen(false) }}
              className="flex items-center gap-2 px-3 py-2 w-full text-xs font-semibold hover:bg-[rgba(0,80,180,.12)] transition-colors"
              style={{ color: '#cde8f8' }}>
              <Eye size={11} style={{ color: '#00c8ff' }} /> View details
            </button>
            <div className="mx-3 my-1 h-px" style={{ background: 'rgba(0,140,220,.1)' }} />
            <button onClick={() => { onDelete(); setOpen(false) }}
              className="flex items-center gap-2 px-3 py-2 w-full text-xs font-semibold hover:bg-[rgba(255,45,85,.08)] transition-colors"
              style={{ color: '#ff2d55' }}>
              <Trash2 size={11} style={{ color: '#ff2d55' }} /> Cancel order
            </button>
          </div>
        </>
      )}
    </div>
  )
}

function OrderDrawer({ order, onClose }) {
  if (!order) return null
  const cfg = STATUS_CFG[order.status]
  const Icon = cfg.icon
  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="w-96 h-full overflow-y-auto v2-scroll flex flex-col v2-slide-left"
        style={{ background: '#08142a', borderLeft: '1px solid rgba(0,140,220,.2)', boxShadow: '-20px 0 60px rgba(0,0,0,.5)' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid rgba(0,140,220,.1)' }}>
          <div>
            <div className="text-[9px] font-black tracking-widest mb-0.5" style={{ color: '#2c5472' }}>ORDER DETAILS</div>
            <h3 className="font-black text-white text-lg">{order.id}</h3>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center v2-btn-ghost">
            <X size={15} style={{ color: '#4a7a9b' }} />
          </button>
        </div>
        <div className="p-5 space-y-5 flex-1">
          {/* Status */}
          <div className="flex items-center justify-between p-3 rounded-xl" style={{ background: `${cfg.color}0a`, border: `1px solid ${cfg.color}25` }}>
            <span className="text-xs font-bold" style={{ color: '#cde8f8' }}>Status</span>
            <StatusPill status={order.status} />
          </div>
          {/* Amount */}
          <div className="text-center py-4 rounded-xl" style={{ background: 'rgba(0,200,255,.06)', border: '1px solid rgba(0,200,255,.15)' }}>
            <div className="text-[9px] tracking-widest font-black mb-1" style={{ color: '#2c5472' }}>ORDER TOTAL</div>
            <div className="text-3xl font-black font-mono" style={{ color: '#00c8ff', textShadow: '0 0 20px rgba(0,200,255,.5)' }}>
              {fmt(order.amount)}
            </div>
            <div className="text-xs mt-1" style={{ color: '#4a7a9b' }}>Qty: {order.qty}</div>
          </div>
          {/* Info grid */}
          {[
            { label: 'Product',   val: order.product,           icon: Package,    color: '#8b5cf6' },
            { label: 'Category',  val: order.category,          icon: null,       color: '#4a7a9b' },
            { label: 'Payment',   val: order.payment,           icon: CreditCard, color: '#f59e0b' },
            { label: 'Date',      val: fmtDate(order.date),     icon: Clock,      color: '#00e5b0' },
          ].map(row => (
            <div key={row.label} className="flex items-center justify-between py-2.5" style={{ borderBottom: '1px solid rgba(0,80,150,.1)' }}>
              <span className="text-xs" style={{ color: '#2c5472' }}>{row.label}</span>
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                {row.icon && <row.icon size={11} style={{ color: row.color }} />}
                {val}
              </span>
            </div>
          ))}
          {/* Customer */}
          <div className="p-3 rounded-xl" style={{ background: 'rgba(0,30,70,.5)', border: '1px solid rgba(0,100,180,.15)' }}>
            <div className="text-[9px] font-black tracking-widest mb-3" style={{ color: '#2c5472' }}>CUSTOMER</div>
            <div className="flex items-center gap-3 mb-2">
              <Avatar name={order.customer.name} idx={0} />
              <div>
                <div className="text-xs font-bold text-white">{order.customer.name}</div>
                <div className="text-[10px]" style={{ color: '#4a7a9b' }}>{order.customer.email}</div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs" style={{ color: '#4a7a9b' }}>
              <MapPin size={10} /> {order.customer.city}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────
const COLS = [
  { key: 'id',       label: 'ORDER ID',  sortable: true  },
  { key: 'customer', label: 'CUSTOMER',  sortable: true  },
  { key: 'product',  label: 'PRODUCT',   sortable: true  },
  { key: 'amount',   label: 'AMOUNT',    sortable: true  },
  { key: 'status',   label: 'STATUS',    sortable: true  },
  { key: 'date',     label: 'DATE',      sortable: true  },
  { key: 'actions',  label: '',          sortable: false },
]

export default function OrdersV2() {
  const toast = useToast()
  const [search, setSearch]             = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortKey, setSortKey]           = useState('date')
  const [sortDir, setSortDir]           = useState('desc')
  const [selected, setSelected]         = useState([])
  const [page, setPage]                 = useState(1)
  const perPage                         = 10
  const [drawerOrder, setDrawerOrder]   = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting]         = useState(false)

  const filtered = useMemo(() => {
    let d = [...ORDERS]
    if (search) d = d.filter(o => o.id.toLowerCase().includes(search.toLowerCase()) || o.customer.name.toLowerCase().includes(search.toLowerCase()) || o.product.toLowerCase().includes(search.toLowerCase()))
    if (statusFilter !== 'all') d = d.filter(o => o.status === statusFilter)
    d.sort((a, b) => {
      const av = sortKey === 'amount' ? a.amount : sortKey === 'date' ? a.date : sortKey === 'customer' ? a.customer.name : a[sortKey]
      const bv = sortKey === 'amount' ? b.amount : sortKey === 'date' ? b.date : sortKey === 'customer' ? b.customer.name : b[sortKey]
      if (typeof av === 'number') return sortDir === 'asc' ? av - bv : bv - av
      return sortDir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av))
    })
    return d
  }, [search, statusFilter, sortKey, sortDir])

  const paginated  = filtered.slice((page - 1) * perPage, page * perPage)
  const allSel     = paginated.length > 0 && paginated.every(o => selected.includes(o.id))
  const totalRev   = ORDERS.reduce((s, o) => s + o.amount, 0)
  const completed  = ORDERS.filter(o => o.status === 'completed').length
  const processing = ORDERS.filter(o => o.status === 'processing' || o.status === 'shipped').length
  const pending    = ORDERS.filter(o => o.status === 'pending').length

  function toggleSort(key) {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('asc') }
  }
  const toggleAll = () => setSelected(allSel ? selected.filter(id => !paginated.find(o => o.id === id)) : [...new Set([...selected, ...paginated.map(o => o.id)])])
  const toggleOne = id => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])

  async function handleDelete() {
    setDeleting(true)
    await new Promise(r => setTimeout(r, 900))
    setDeleting(false); setDeleteTarget(null)
    toast.success('Order cancelled successfully')
  }

  function SortIcon({ col }) {
    if (!col.sortable) return null
    return (
      <span className="ml-0.5 inline-flex flex-col gap-0">
        <ChevronUp   size={9} style={{ color: sortKey === col.key && sortDir === 'asc'  ? '#00c8ff' : '#2c5472' }} />
        <ChevronDown size={9} style={{ color: sortKey === col.key && sortDir === 'desc' ? '#00c8ff' : '#2c5472' }} />
      </span>
    )
  }

  const pages = Math.ceil(filtered.length / perPage)

  return (
    <div className="p-5 space-y-4 v2-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[9px] font-black tracking-[.2em] mb-1" style={{ color: '#2c5472' }}>COMMERCE</div>
          <h1 className="text-2xl font-black text-white">Orders</h1>
          <p className="text-sm mt-0.5" style={{ color: '#4a7a9b' }}>{ORDERS.length} total orders</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold v2-btn-ghost">
            <Download size={13} /> Export CSV
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Total Revenue',  value: fmt(totalRev),         color: '#00c8ff', icon: TrendingUp   },
          { label: 'Completed',      value: completed,              color: '#00e896', icon: CheckCircle2 },
          { label: 'In Progress',    value: processing,             color: '#8b5cf6', icon: Truck        },
          { label: 'Pending',        value: pending,                color: '#f59e0b', icon: Clock        },
        ].map(s => (
          <div key={s.label} className="v2-card p-4 flex items-center gap-3" style={{ borderColor: `${s.color}22` }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: `${s.color}18`, border: `1px solid ${s.color}30` }}>
              <s.icon size={18} style={{ color: s.color, filter: `drop-shadow(0 0 5px ${s.color})` }} />
            </div>
            <div>
              <div className="text-xl font-black font-mono text-white" style={{ textShadow: `0 0 16px ${s.color}40` }}>{s.value}</div>
              <div className="text-[10px] font-semibold" style={{ color: '#4a7a9b' }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Table card */}
      <div className="v2-card overflow-hidden p-0">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-5 py-4"
          style={{ borderBottom: '1px solid rgba(0,140,220,.1)' }}>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#2c5472' }} />
              <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
                placeholder="Search orders…" className="pl-9 pr-3 h-9 text-sm w-52 v2-input" />
            </div>
            <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1) }}
              className="h-9 px-3 text-xs rounded-xl v2-input appearance-none">
              <option value="all">All Status</option>
              {STATUSES.map(s => <option key={s} value={s} className="capitalize">{STATUS_CFG[s].label}</option>)}
            </select>
            {(search || statusFilter !== 'all') && (
              <button onClick={() => { setSearch(''); setStatusFilter('all'); setPage(1) }}
                className="h-9 px-3 text-xs font-semibold rounded-xl v2-btn-ghost flex items-center gap-1.5">
                <RefreshCw size={12} /> Clear
              </button>
            )}
          </div>
          {selected.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-black px-2.5 py-1 rounded-full"
                style={{ background: 'rgba(0,200,255,.12)', color: '#00c8ff', border: '1px solid rgba(0,200,255,.25)' }}>
                {selected.length} selected
              </span>
              <button onClick={() => setDeleteTarget('bulk')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold"
                style={{ background: 'rgba(255,45,85,.12)', color: '#ff2d55', border: '1px solid rgba(255,45,85,.25)' }}>
                <Trash2 size={12} /> Cancel
              </button>
            </div>
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(0,140,220,.1)', background: 'rgba(0,20,50,.4)' }}>
                <th className="px-5 py-3 w-10">
                  <input type="checkbox" checked={allSel} onChange={toggleAll}
                    style={{ accentColor: '#00c8ff' }} className="rounded w-3.5 h-3.5 cursor-pointer" />
                </th>
                {COLS.map(col => (
                  <th key={col.key} onClick={() => col.sortable && toggleSort(col.key)}
                    className={cn('px-4 py-3 text-left whitespace-nowrap', col.sortable && 'cursor-pointer')}
                    style={{ color: sortKey === col.key ? '#00c8ff' : '#2c5472' }}>
                    <span className="inline-flex items-center gap-0.5 text-[9px] font-black tracking-[.18em]">
                      {col.label}<SortIcon col={col} />
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr><td colSpan={8} className="py-16 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <ShoppingCart size={28} style={{ color: '#2c5472' }} />
                    <p className="font-bold text-white">No orders found</p>
                    <button onClick={() => { setSearch(''); setStatusFilter('all') }}
                      className="px-4 py-2 rounded-xl text-xs font-bold v2-btn-ghost">Clear filters</button>
                  </div>
                </td></tr>
              ) : paginated.map((o, ri) => (
                <tr key={o.id} className="transition-colors"
                  style={{
                    borderBottom: '1px solid rgba(0,80,150,.07)',
                    background: selected.includes(o.id) ? 'rgba(0,200,255,.05)' : ri % 2 === 0 ? 'transparent' : 'rgba(0,20,50,.2)',
                  }}
                  onMouseEnter={e => { if (!selected.includes(o.id)) e.currentTarget.style.background = 'rgba(0,80,180,.07)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = selected.includes(o.id) ? 'rgba(0,200,255,.05)' : ri % 2 === 0 ? 'transparent' : 'rgba(0,20,50,.2)' }}
                >
                  <td className="px-5 py-3.5 w-10">
                    <input type="checkbox" checked={selected.includes(o.id)} onChange={() => toggleOne(o.id)}
                      style={{ accentColor: '#00c8ff' }} className="rounded w-3.5 h-3.5 cursor-pointer" />
                  </td>
                  <td className="px-4 py-3.5 font-mono text-sm font-black" style={{ color: '#00c8ff' }}>{o.id}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={o.customer.name} idx={ri} />
                      <div>
                        <div className="text-xs font-bold text-white leading-tight">{o.customer.name}</div>
                        <div className="text-[10px] mt-0.5" style={{ color: '#4a7a9b' }}>{o.customer.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="text-xs font-bold text-white leading-tight truncate max-w-[140px]">{o.product}</div>
                    <div className="text-[10px] mt-0.5" style={{ color: '#4a7a9b' }}>{o.category}</div>
                  </td>
                  <td className="px-4 py-3.5 text-sm font-black font-mono text-white">{fmt(o.amount)}</td>
                  <td className="px-4 py-3.5"><StatusPill status={o.status} /></td>
                  <td className="px-4 py-3.5 text-xs whitespace-nowrap" style={{ color: '#6b9dbf' }}>{fmtDate(o.date)}</td>
                  <td className="px-4 py-3.5">
                    <RowActions order={o}
                      onView={() => setDrawerOrder(o)}
                      onDelete={() => setDeleteTarget(o.id)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex items-center justify-between px-5 py-3.5" style={{ borderTop: '1px solid rgba(0,140,220,.1)' }}>
            <span className="text-xs" style={{ color: '#2c5472' }}>
              {(page-1)*perPage+1}–{Math.min(page*perPage, filtered.length)} of <span className="font-bold" style={{ color: '#6b9dbf' }}>{filtered.length}</span>
            </span>
            <div className="flex items-center gap-1">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="w-7 h-7 rounded-lg text-xs font-bold v2-btn-ghost disabled:opacity-30 flex items-center justify-center">‹</button>
              {Array.from({ length: Math.min(7, pages) }, (_, i) => {
                const p = Math.min(Math.max(page - 3 + i, 1), pages - 6 + i < 1 ? i + 1 : pages)
                const pg = pages <= 7 ? i + 1 : page <= 4 ? i + 1 : page >= pages - 3 ? pages - 6 + i : page - 3 + i
                return (
                  <button key={i} onClick={() => setPage(pg)}
                    className="w-7 h-7 rounded-lg text-xs font-bold transition-all"
                    style={pg === page
                      ? { background: 'rgba(0,200,255,.18)', color: '#00c8ff', border: '1px solid rgba(0,200,255,.35)' }
                      : { color: '#4a7a9b' }}>
                    {pg}
                  </button>
                )
              })}
              <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages}
                className="w-7 h-7 rounded-lg text-xs font-bold v2-btn-ghost disabled:opacity-30 flex items-center justify-center">›</button>
            </div>
          </div>
        )}
      </div>

      {/* Order detail drawer */}
      {drawerOrder && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/50 backdrop-blur-sm" onClick={() => setDrawerOrder(null)} />
          <div className="w-96 h-full overflow-y-auto v2-scroll" style={{ background: '#08142a', borderLeft: '1px solid rgba(0,140,220,.2)', boxShadow: '-20px 0 60px rgba(0,0,0,.5)' }}>
            <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid rgba(0,140,220,.1)' }}>
              <div>
                <div className="text-[9px] font-black tracking-widest mb-0.5" style={{ color: '#2c5472' }}>ORDER DETAILS</div>
                <h3 className="font-black text-white text-lg">{drawerOrder.id}</h3>
              </div>
              <button onClick={() => setDrawerOrder(null)} className="w-8 h-8 rounded-xl flex items-center justify-center v2-btn-ghost">
                <X size={15} style={{ color: '#4a7a9b' }} />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <StatusPill status={drawerOrder.status} />
              <div className="text-center py-5 rounded-xl" style={{ background: 'rgba(0,200,255,.06)', border: '1px solid rgba(0,200,255,.15)' }}>
                <div className="text-[9px] tracking-widest font-black mb-1" style={{ color: '#2c5472' }}>ORDER TOTAL</div>
                <div className="text-3xl font-black font-mono" style={{ color: '#00c8ff', textShadow: '0 0 20px rgba(0,200,255,.5)' }}>{fmt(drawerOrder.amount)}</div>
                <div className="text-xs mt-1" style={{ color: '#4a7a9b' }}>Qty: {drawerOrder.qty}</div>
              </div>
              {[
                { label: 'Product',   val: drawerOrder.product,          icon: Package,    color: '#8b5cf6' },
                { label: 'Category',  val: drawerOrder.category,         icon: null,       color: '#4a7a9b' },
                { label: 'Payment',   val: drawerOrder.payment,          icon: CreditCard, color: '#f59e0b' },
                { label: 'Date',      val: fmtDate(drawerOrder.date),    icon: Clock,      color: '#00e5b0' },
              ].map(row => (
                <div key={row.label} className="flex items-center justify-between py-2.5" style={{ borderBottom: '1px solid rgba(0,80,150,.1)' }}>
                  <span className="text-xs" style={{ color: '#2c5472' }}>{row.label}</span>
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    {row.icon && <row.icon size={11} style={{ color: row.color }} />}
                    {row.val}
                  </span>
                </div>
              ))}
              <div className="p-3 rounded-xl" style={{ background: 'rgba(0,30,70,.5)', border: '1px solid rgba(0,100,180,.15)' }}>
                <div className="text-[9px] font-black tracking-widest mb-3" style={{ color: '#2c5472' }}>CUSTOMER</div>
                <div className="flex items-center gap-3 mb-2">
                  <Avatar name={drawerOrder.customer.name} idx={0} />
                  <div>
                    <div className="text-xs font-bold text-white">{drawerOrder.customer.name}</div>
                    <div className="text-[10px]" style={{ color: '#4a7a9b' }}>{drawerOrder.customer.email}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs" style={{ color: '#4a7a9b' }}>
                  <MapPin size={10} /> {drawerOrder.customer.city}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {!!deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteTarget(null)} />
          <div className="relative z-10 w-full max-w-sm v2-card p-6 v2-slide-up">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,45,85,.15)', border: '1px solid rgba(255,45,85,.3)' }}>
                <AlertTriangle size={18} style={{ color: '#ff2d55' }} />
              </div>
              <div>
                <h3 className="text-sm font-black text-white">Cancel order?</h3>
                <p className="text-xs mt-0.5" style={{ color: '#4a7a9b' }}>This action cannot be undone.</p>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => setDeleteTarget(null)} className="flex-1 py-2 rounded-xl text-xs font-bold v2-btn-ghost">Keep</button>
              <button onClick={handleDelete} disabled={deleting}
                className="flex-1 py-2 rounded-xl text-xs font-black text-white flex items-center justify-center gap-1.5 disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg,#c0152d,#ff2d55)', border: '1px solid rgba(255,45,85,.4)' }}>
                {deleting ? <><span className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />…</> : <><XCircle size={12} />Cancel Order</>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
