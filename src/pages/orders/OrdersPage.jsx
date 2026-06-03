import { useState, useMemo } from 'react'
import {
  Search, Download, Trash2, Eye, MoreHorizontal, ChevronUp, ChevronDown,
  RefreshCw, X, ShoppingCart, TrendingUp, Clock, CheckCircle2,
  Package, Truck, RotateCcw, XCircle, CreditCard, MapPin, User,
  ChevronRight, Filter
} from 'lucide-react'
import Breadcrumb from '../../components/ui/Breadcrumb'
import Card, { StatCard } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { StatusBadge } from '../../components/ui/Badge'
import Pagination from '../../components/ui/Pagination'
import Dropdown from '../../components/ui/Dropdown'
import { Drawer } from '../../components/ui/Modal'
import { ConfirmModal } from '../../components/ui/Modal'
import Avatar from '../../components/ui/Avatar'
import { useToast } from '../../context/ToastContext'
import { formatCurrency, formatDate } from '../../utils/helpers'
import { cn } from '../../utils/cn'

// ─── Data ──────────────────────────────────────────────────────────────────
const CUSTOMERS = [
  { name: 'Emma Wilson',   email: 'emma@example.com',   avatar: 'EW', city: 'New York, NY' },
  { name: 'James Liu',     email: 'james@example.com',  avatar: 'JL', city: 'San Francisco, CA' },
  { name: 'Sofia Chen',    email: 'sofia@example.com',  avatar: 'SC', city: 'Austin, TX' },
  { name: 'Noah Davis',    email: 'noah@example.com',   avatar: 'ND', city: 'Chicago, IL' },
  { name: 'Lily Zhang',    email: 'lily@example.com',   avatar: 'LZ', city: 'Seattle, WA' },
  { name: 'Max Brown',     email: 'max@example.com',    avatar: 'MB', city: 'Boston, MA' },
  { name: 'Aria Park',     email: 'aria@example.com',   avatar: 'AP', city: 'Los Angeles, CA' },
  { name: 'Leo Kim',       email: 'leo@example.com',    avatar: 'LK', city: 'Miami, FL' },
  { name: 'Zoe Wang',      email: 'zoe@example.com',    avatar: 'ZW', city: 'Denver, CO' },
  { name: 'Sam Taylor',    email: 'sam@example.com',    avatar: 'ST', city: 'Portland, OR' },
]

const PRODUCTS = [
  { name: 'Pro Dashboard',    price: 1240, category: 'Software' },
  { name: 'Analytics Suite',  price:  890, category: 'Software' },
  { name: 'Data Connector',   price: 2100, category: 'Integration' },
  { name: 'API Gateway',      price:  450, category: 'Infrastructure' },
  { name: 'Cloud Storage',    price: 3200, category: 'Infrastructure' },
  { name: 'Email Service',    price:  780, category: 'Communication' },
  { name: 'CRM Plugin',       price: 1650, category: 'Software' },
  { name: 'Auth Module',      price: 2900, category: 'Security' },
]

const STATUSES = ['completed', 'processing', 'shipped', 'pending', 'cancelled', 'refunded']
const PAYMENT_METHODS = ['Visa •••• 4242', 'Mastercard •••• 8710', 'PayPal', 'Stripe', 'Bank Transfer']

const ORDERS = Array.from({ length: 60 }, (_, i) => {
  const customer = CUSTOMERS[i % CUSTOMERS.length]
  const product  = PRODUCTS[i % PRODUCTS.length]
  const qty      = (i % 3) + 1
  return {
    id:      `#ORD-${9000 - i}`,
    customer,
    product: product.name,
    category: product.category,
    amount:  product.price * qty,
    qty,
    status:  STATUSES[i % STATUSES.length],
    payment: PAYMENT_METHODS[i % PAYMENT_METHODS.length],
    date:    new Date(2026, 4, 30 - (i % 28)).toISOString(),
    notes:   i % 5 === 0 ? 'Priority order — expedite shipping' : '',
    address: `${100 + i} Main St, ${customer.city}`,
  }
})

const STATUS_ICONS = {
  pending:    Clock,
  processing: RefreshCw,
  shipped:    Truck,
  completed:  CheckCircle2,
  cancelled:  XCircle,
  refunded:   RotateCcw,
}

const STATUS_COLORS = {
  pending:    'bg-amber-50  dark:bg-amber-950/40  text-amber-700  dark:text-amber-300  border border-amber-200  dark:border-amber-800',
  processing: 'bg-blue-50   dark:bg-blue-950/40   text-blue-700   dark:text-blue-300   border border-blue-200   dark:border-blue-800',
  shipped:    'bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800',
  completed:  'bg-green-50  dark:bg-green-950/40  text-green-700  dark:text-green-300  border border-green-200  dark:border-green-800',
  cancelled:  'bg-red-50    dark:bg-red-950/40    text-red-700    dark:text-red-300    border border-red-200    dark:border-red-800',
  refunded:   'bg-gray-100  dark:bg-gray-700      text-gray-600   dark:text-gray-400   border border-gray-200   dark:border-gray-700',
}

// ─── Order detail drawer ────────────────────────────────────────────────────
function OrderDetail({ order, onClose, onStatusChange }) {
  if (!order) return null
  const StatusIcon = STATUS_ICONS[order.status]

  const TIMELINE = {
    pending:    [{ label: 'Order placed',   done: true  }, { label: 'Payment confirmed', done: false }, { label: 'Processing', done: false }, { label: 'Shipped', done: false }, { label: 'Delivered', done: false }],
    processing: [{ label: 'Order placed',   done: true  }, { label: 'Payment confirmed', done: true  }, { label: 'Processing', done: true  }, { label: 'Shipped', done: false }, { label: 'Delivered', done: false }],
    shipped:    [{ label: 'Order placed',   done: true  }, { label: 'Payment confirmed', done: true  }, { label: 'Processing', done: true  }, { label: 'Shipped', done: true  }, { label: 'Delivered', done: false }],
    completed:  [{ label: 'Order placed',   done: true  }, { label: 'Payment confirmed', done: true  }, { label: 'Processing', done: true  }, { label: 'Shipped', done: true  }, { label: 'Delivered', done: true  }],
    cancelled:  [{ label: 'Order placed',   done: true  }, { label: 'Cancelled',         done: true  }],
    refunded:   [{ label: 'Order placed',   done: true  }, { label: 'Refund requested',  done: true  }, { label: 'Refund processed', done: true }],
  }

  return (
    <div className="space-y-5">
      {/* Order header */}
      <div className="flex items-start justify-between gap-4 pb-4 border-b border-gray-100 dark:border-gray-700">
        <div>
          <p className="text-lg font-bold text-gray-900 dark:text-gray-100">{order.id}</p>
          <p className="text-xs text-gray-400 mt-0.5">{formatDate(order.date)}</p>
        </div>
        <span className={cn('inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-full capitalize', STATUS_COLORS[order.status])}>
          <StatusIcon size={12} />
          {order.status}
        </span>
      </div>

      {/* Customer */}
      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2.5">Customer</p>
        <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800/60 rounded-xl">
          <Avatar name={order.customer.name} size="md" />
          <div>
            <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{order.customer.name}</p>
            <p className="text-xs text-gray-400">{order.customer.email}</p>
          </div>
        </div>
      </div>

      {/* Order items */}
      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2.5">Order Items</p>
        <div className="border border-gray-100 dark:border-gray-700 rounded-xl overflow-hidden">
          <div className="p-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/40 rounded-xl flex items-center justify-center">
                <Package size={16} className="text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{order.product}</p>
                <p className="text-xs text-gray-400">{order.category} · Qty: {order.qty}</p>
              </div>
            </div>
            <p className="text-sm font-bold text-gray-800 dark:text-gray-200">{formatCurrency(order.amount)}</p>
          </div>
          <div className="border-t border-gray-100 dark:border-gray-700 px-3 py-2 bg-gray-50/50 dark:bg-gray-800/30 flex justify-between text-sm">
            <span className="text-gray-500 dark:text-gray-400">Total</span>
            <span className="font-bold text-gray-900 dark:text-gray-100">{formatCurrency(order.amount)}</span>
          </div>
        </div>
      </div>

      {/* Payment & Shipping */}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 bg-gray-50 dark:bg-gray-800/60 rounded-xl">
          <div className="flex items-center gap-1.5 mb-1.5">
            <CreditCard size={12} className="text-gray-400" />
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Payment</p>
          </div>
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{order.payment}</p>
          <p className="text-xs text-green-600 dark:text-green-400 mt-0.5">Paid</p>
        </div>
        <div className="p-3 bg-gray-50 dark:bg-gray-800/60 rounded-xl">
          <div className="flex items-center gap-1.5 mb-1.5">
            <MapPin size={12} className="text-gray-400" />
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Ship to</p>
          </div>
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 leading-snug">{order.address}</p>
        </div>
      </div>

      {/* Timeline */}
      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Order Timeline</p>
        <div className="space-y-0">
          {(TIMELINE[order.status] || TIMELINE.pending).map((step, i, arr) => (
            <div key={step.label} className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                <div className={cn('w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5',
                  step.done ? 'bg-green-500' : 'bg-gray-200 dark:bg-gray-700'
                )}>
                  {step.done && <CheckCircle2 size={12} className="text-white" />}
                </div>
                {i < arr.length - 1 && <div className={cn('w-0.5 h-6', step.done ? 'bg-green-300 dark:bg-green-700' : 'bg-gray-200 dark:bg-gray-700')} />}
              </div>
              <p className={cn('text-sm pt-0.5', step.done ? 'text-gray-700 dark:text-gray-300 font-medium' : 'text-gray-400')}>{step.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Notes */}
      {order.notes && (
        <div className="p-3 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-800">
          <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 mb-1">Note</p>
          <p className="text-sm text-amber-700 dark:text-amber-300">{order.notes}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 pt-2">
        {order.status === 'pending' && (
          <Button size="sm" className="flex-1" onClick={() => onStatusChange(order, 'processing')}>Mark Processing</Button>
        )}
        {order.status === 'processing' && (
          <Button size="sm" className="flex-1" onClick={() => onStatusChange(order, 'shipped')}>Mark Shipped</Button>
        )}
        {order.status === 'shipped' && (
          <Button size="sm" className="flex-1" onClick={() => onStatusChange(order, 'completed')}>Mark Delivered</Button>
        )}
        {['pending','processing','shipped'].includes(order.status) && (
          <Button size="sm" variant="outline" className="flex-1 !text-red-500 !border-red-200" onClick={() => onStatusChange(order, 'cancelled')}>Cancel</Button>
        )}
        {order.status === 'completed' && (
          <Button size="sm" variant="outline" className="flex-1" onClick={() => onStatusChange(order, 'refunded')}>Refund</Button>
        )}
      </div>
    </div>
  )
}

// ─── Main page ─────────────────────────────────────────────────────────────
export default function OrdersPage() {
  const toast = useToast()
  const [orders, setOrders] = useState(ORDERS)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sort, setSort] = useState({ key: 'date', dir: 'desc' })
  const [selected, setSelected] = useState([])
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(10)
  const [detailOrder, setDetailOrder] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [loading, setLoading] = useState(false)

  const filtered = useMemo(() => {
    let d = [...orders]
    if (search) d = d.filter(o =>
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.name.toLowerCase().includes(search.toLowerCase()) ||
      o.product.toLowerCase().includes(search.toLowerCase())
    )
    if (statusFilter !== 'all') d = d.filter(o => o.status === statusFilter)
    d.sort((a, b) => {
      let av = a[sort.key], bv = b[sort.key]
      if (sort.key === 'amount') { av = +av; bv = +bv }
      if (typeof av === 'number') return sort.dir === 'asc' ? av - bv : bv - av
      return sort.dir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av))
    })
    return d
  }, [orders, search, statusFilter, sort])

  const paginated = filtered.slice((page - 1) * perPage, page * perPage)
  const allSelected = paginated.length > 0 && paginated.every(o => selected.includes(o.id))

  const toggleSort = (key) => setSort(s => ({ key, dir: s.key === key ? (s.dir === 'asc' ? 'desc' : 'asc') : 'desc' }))
  const toggleAll  = () => setSelected(allSelected ? selected.filter(id => !paginated.find(o => o.id === id)) : [...new Set([...selected, ...paginated.map(o => o.id)])])
  const toggleOne  = (id) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])

  const SortIcon = ({ k }) => (
    <span className="ml-0.5 inline-flex flex-col gap-0">
      <ChevronUp size={9} className={sort.key === k && sort.dir === 'asc' ? 'text-primary-500' : 'text-gray-300'} />
      <ChevronDown size={9} className={sort.key === k && sort.dir === 'desc' ? 'text-primary-500' : 'text-gray-300'} />
    </span>
  )

  const handleStatusChange = (order, newStatus) => {
    setOrders(prev => prev.map(o => o.id === order.id ? { ...o, status: newStatus } : o))
    if (detailOrder?.id === order.id) setDetailOrder(prev => ({ ...prev, status: newStatus }))
    toast.success(`Order ${order.id} marked as ${newStatus}`)
  }

  const handleDelete = () => {
    setOrders(prev => prev.filter(o => o.id !== deleteTarget.id))
    if (selected.includes(deleteTarget.id)) setSelected(s => s.filter(x => x !== deleteTarget.id))
    if (detailOrder?.id === deleteTarget.id) setDetailOrder(null)
    toast.error(`Order ${deleteTarget.id} deleted`)
    setDeleteTarget(null)
  }

  const handleBulkDelete = () => {
    setOrders(prev => prev.filter(o => !selected.includes(o.id)))
    toast.error(`${selected.length} orders deleted`)
    setSelected([])
  }

  const refresh = () => { setLoading(true); setTimeout(() => setLoading(false), 1200) }

  // Stats
  const revenue   = orders.filter(o => o.status !== 'cancelled' && o.status !== 'refunded').reduce((s, o) => s + o.amount, 0)
  const pending   = orders.filter(o => o.status === 'pending').length
  const processing = orders.filter(o => o.status === 'processing' || o.status === 'shipped').length
  const completed = orders.filter(o => o.status === 'completed').length

  const COLS = [
    { key: 'id',       label: 'Order',    sortable: true  },
    { key: 'customer', label: 'Customer', sortable: true  },
    { key: 'product',  label: 'Product',  sortable: true  },
    { key: 'amount',   label: 'Amount',   sortable: true  },
    { key: 'status',   label: 'Status',   sortable: true  },
    { key: 'date',     label: 'Date',     sortable: true  },
    { key: 'actions',  label: '',         sortable: false },
  ]

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Breadcrumb items={[{ label: 'Orders' }]} />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">Orders</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{orders.length} total orders</p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" leftIcon={Download}>Export</Button>
          <Button size="sm" leftIcon={ShoppingCart} onClick={() => toast.info('Create order')}>New Order</Button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard title="Total Revenue"   value={formatCurrency(revenue)}  icon={TrendingUp}   iconColor="success" />
        <StatCard title="Total Orders"    value={orders.length}             icon={ShoppingCart} iconColor="primary" />
        <StatCard title="In Progress"     value={processing}                icon={Truck}        iconColor="info"    />
        <StatCard title="Pending"         value={pending}                   icon={Clock}        iconColor="warning" />
      </div>

      {/* Status tabs */}
      <div className="flex items-center gap-1 overflow-x-auto border-b border-gray-200 dark:border-gray-700 pb-0 scrollbar-thin">
        {[['all','All'], ['pending','Pending'], ['processing','Processing'], ['shipped','Shipped'], ['completed','Completed'], ['cancelled','Cancelled'], ['refunded','Refunded']].map(([v, l]) => {
          const count = v === 'all' ? orders.length : orders.filter(o => o.status === v).length
          return (
            <button key={v} onClick={() => { setStatusFilter(v); setPage(1) }}
              className={cn('flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 whitespace-nowrap transition-colors',
                statusFilter === v
                  ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
              )}>
              {l}
              <span className={cn('text-xs px-1.5 py-0.5 rounded-full font-medium',
                statusFilter === v ? 'bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400' : 'bg-gray-100 dark:bg-gray-700 text-gray-500'
              )}>{count}</span>
            </button>
          )
        })}
      </div>

      {/* Table card */}
      <Card padding={false}>
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-5 py-4 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
                placeholder="Search orders…"
                className="pl-9 pr-3 h-9 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 w-52" />
            </div>
            <button onClick={refresh}
              className="h-9 px-3 flex items-center gap-1.5 text-sm text-gray-500 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <RefreshCw size={13} className={loading ? 'animate-spin' : ''} /> Refresh
            </button>
            {(search || statusFilter !== 'all') && (
              <button onClick={() => { setSearch(''); setStatusFilter('all') }}
                className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-500 transition-colors">
                <X size={12} /> Clear
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            {selected.length > 0 && (
              <>
                <span className="text-xs bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 px-2.5 py-1 rounded-full font-medium">
                  {selected.length} selected
                </span>
                <Button size="sm" variant="danger" leftIcon={Trash2} onClick={handleBulkDelete}>Delete</Button>
              </>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
                <th className="px-5 py-3 w-10">
                  <input type="checkbox" checked={allSelected} onChange={toggleAll}
                    className="rounded border-gray-300 dark:border-gray-600 text-primary-600 focus:ring-primary-500" />
                </th>
                {COLS.map(col => (
                  <th key={col.key} onClick={() => col.sortable && toggleSort(col.key)}
                    className={cn('px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide whitespace-nowrap',
                      col.sortable && 'cursor-pointer hover:text-gray-700 dark:hover:text-gray-200 select-none'
                    )}>
                    <span className="inline-flex items-center gap-0.5">
                      {col.label}
                      {col.sortable && <SortIcon k={col.key} />}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-16 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <ShoppingCart size={32} className="text-gray-300 dark:text-gray-600" />
                      <p className="text-sm text-gray-500 dark:text-gray-400">No orders found</p>
                      {(search || statusFilter !== 'all') && (
                        <button onClick={() => { setSearch(''); setStatusFilter('all') }}
                          className="text-xs text-primary-600 dark:text-primary-400 hover:underline">Clear filters</button>
                      )}
                    </div>
                  </td>
                </tr>
              ) : paginated.map(order => {
                const StatusIcon = STATUS_ICONS[order.status]
                return (
                  <tr key={order.id}
                    className={cn('hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer',
                      selected.includes(order.id) && 'bg-primary-50/30 dark:bg-primary-950/10'
                    )}
                    onClick={() => setDetailOrder(order)}
                  >
                    <td className="px-5 py-3.5 w-10" onClick={e => e.stopPropagation()}>
                      <input type="checkbox" checked={selected.includes(order.id)} onChange={() => toggleOne(order.id)}
                        className="rounded border-gray-300 dark:border-gray-600 text-primary-600 focus:ring-primary-500" />
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-mono font-semibold text-primary-600 dark:text-primary-400">{order.id}</span>
                        {order.notes && <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" title="Has notes" />}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <Avatar name={order.customer.name} size="xs" />
                        <div>
                          <p className="text-sm font-medium text-gray-800 dark:text-gray-200 whitespace-nowrap">{order.customer.name}</p>
                          <p className="text-xs text-gray-400">{order.customer.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">{order.product}</p>
                      <p className="text-xs text-gray-400">Qty: {order.qty}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="text-sm font-semibold text-gray-800 dark:text-gray-200 whitespace-nowrap">
                        {formatCurrency(order.amount)}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full capitalize', STATUS_COLORS[order.status])}>
                        <StatusIcon size={11} />
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                      {formatDate(order.date)}
                    </td>
                    <td className="px-4 py-3.5" onClick={e => e.stopPropagation()}>
                      <Dropdown
                        trigger={<button className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><MoreHorizontal size={15} /></button>}
                        align="right"
                        items={[
                          { icon: Eye,   label: 'View details', onClick: () => setDetailOrder(order) },
                          { type: 'divider' },
                          ...(order.status === 'pending'    ? [{ icon: RefreshCw,    label: 'Mark Processing', onClick: () => handleStatusChange(order, 'processing') }] : []),
                          ...(order.status === 'processing' ? [{ icon: Truck,        label: 'Mark Shipped',    onClick: () => handleStatusChange(order, 'shipped') }] : []),
                          ...(order.status === 'shipped'    ? [{ icon: CheckCircle2, label: 'Mark Delivered',  onClick: () => handleStatusChange(order, 'completed') }] : []),
                          ...(order.status === 'completed'  ? [{ icon: RotateCcw,    label: 'Refund',          onClick: () => handleStatusChange(order, 'refunded') }] : []),
                          { type: 'divider' },
                          { icon: Trash2, label: 'Delete', danger: true, onClick: () => setDeleteTarget(order) },
                        ]}
                      />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <span>Rows:</span>
            <select value={perPage} onChange={e => { setPerPage(+e.target.value); setPage(1) }}
              className="h-7 px-2 text-xs rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-1 focus:ring-primary-500">
              {[10, 20, 50].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <Pagination page={page} total={filtered.length} perPage={perPage} onChange={setPage} />
        </div>
      </Card>

      {/* Order detail drawer */}
      <Drawer open={!!detailOrder} onClose={() => setDetailOrder(null)} title={`Order Details`} position="right" size="md">
        <OrderDetail order={detailOrder} onClose={() => setDetailOrder(null)} onStatusChange={handleStatusChange} />
      </Drawer>

      {/* Delete confirm */}
      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        type="danger"
        title={`Delete ${deleteTarget?.id}?`}
        message="This order will be permanently removed."
        confirmText="Delete order"
      />
    </div>
  )
}
