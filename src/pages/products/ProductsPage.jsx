import { useState, useMemo } from 'react'
import {
  Plus, Search, MoreHorizontal, Edit2, Trash2, Eye,
  Package, TrendingUp, AlertTriangle, XCircle,
  Star, LayoutGrid, List, ChevronUp, ChevronDown, X, Filter
} from 'lucide-react'
import Breadcrumb from '../../components/ui/Breadcrumb'
import Card, { StatCard } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Pagination from '../../components/ui/Pagination'
import Dropdown from '../../components/ui/Dropdown'
import { ConfirmModal } from '../../components/ui/Modal'
import Avatar from '../../components/ui/Avatar'
import { useToast } from '../../context/ToastContext'
import { formatCurrency } from '../../utils/helpers'
import { cn } from '../../utils/cn'

const CATEGORIES = ['Software', 'Infrastructure', 'Security', 'Analytics', 'Integration', 'Communication', 'Design']

const GRADIENTS = [
  'from-blue-400 to-blue-600', 'from-violet-400 to-violet-600',
  'from-pink-400 to-pink-600', 'from-amber-400 to-amber-600',
  'from-green-400 to-green-600', 'from-indigo-400 to-indigo-600',
  'from-teal-400 to-teal-600', 'from-red-400 to-red-600',
  'from-orange-400 to-orange-600', 'from-cyan-400 to-cyan-600',
  'from-rose-400 to-rose-600', 'from-emerald-400 to-emerald-600',
]

const INIT_PRODUCTS = [
  { id: 1,  name: 'Pro Dashboard',        sku: 'PRD-001', category: 'Software',       price: 1240, originalPrice: 1550, stock: 999, sold: 1842, rating: 4.8, reviews: 234, status: 'active',     featured: true  },
  { id: 2,  name: 'Analytics Suite',      sku: 'PRD-002', category: 'Analytics',      price:  890, originalPrice:  890, stock: 999, sold: 1204, rating: 4.6, reviews: 187, status: 'active',     featured: true  },
  { id: 3,  name: 'Data Connector',       sku: 'PRD-003', category: 'Integration',    price: 2100, originalPrice: 2400, stock: 999, sold:  938, rating: 4.7, reviews: 142, status: 'active',     featured: false },
  { id: 4,  name: 'API Gateway',          sku: 'PRD-004', category: 'Infrastructure', price:  450, originalPrice:  450, stock:  12, sold: 2341, rating: 4.5, reviews: 312, status: 'low_stock',  featured: false },
  { id: 5,  name: 'Cloud Storage',        sku: 'PRD-005', category: 'Infrastructure', price: 3200, originalPrice: 3200, stock: 999, sold:  467, rating: 4.9, reviews:  89, status: 'active',     featured: false },
  { id: 6,  name: 'Email Service',        sku: 'PRD-006', category: 'Communication',  price:  780, originalPrice:  980, stock:   3, sold: 1673, rating: 4.4, reviews: 201, status: 'low_stock',  featured: false },
  { id: 7,  name: 'Auth Module',          sku: 'PRD-007', category: 'Security',       price: 2900, originalPrice: 2900, stock: 999, sold:  312, rating: 4.8, reviews:  76, status: 'active',     featured: false },
  { id: 8,  name: 'CRM Plugin',           sku: 'PRD-008', category: 'Software',       price: 1650, originalPrice: 1900, stock: 999, sold:  891, rating: 4.3, reviews: 158, status: 'active',     featured: false },
  { id: 9,  name: 'Design System Kit',    sku: 'PRD-009', category: 'Design',         price:  520, originalPrice:  520, stock:   0, sold:  204, rating: 4.7, reviews:  45, status: 'out_of_stock', featured: false },
  { id: 10, name: 'Monitoring Dashboard', sku: 'PRD-010', category: 'Analytics',      price: 1100, originalPrice: 1400, stock: 999, sold:  543, rating: 4.6, reviews: 112, status: 'active',     featured: false },
  { id: 11, name: 'CI/CD Pipeline',       sku: 'PRD-011', category: 'Infrastructure', price: 1800, originalPrice: 1800, stock:   5, sold:  289, rating: 4.5, reviews:  67, status: 'low_stock',  featured: false },
  { id: 12, name: 'Notification Engine',  sku: 'PRD-012', category: 'Communication',  price:  640, originalPrice:  640, stock:   0, sold:  0,   rating: 0,   reviews:   0, status: 'draft',      featured: false },
]

const STATUS_CONFIG = {
  active:       { label: 'Active',        cls: 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300' },
  low_stock:    { label: 'Low Stock',     cls: 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300' },
  out_of_stock: { label: 'Out of Stock',  cls: 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300' },
  draft:        { label: 'Draft',         cls: 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400' },
}

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={11}
          className={i <= Math.round(rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 dark:text-gray-600'} />
      ))}
      <span className="text-xs text-gray-400 ml-1">{rating > 0 ? rating.toFixed(1) : '—'}</span>
    </div>
  )
}

export default function ProductsPage() {
  const toast = useToast()
  const [products, setProducts] = useState(INIT_PRODUCTS)
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sort, setSort] = useState({ key: 'sold', dir: 'desc' })
  const [view, setView] = useState('grid')
  const [page, setPage] = useState(1)
  const [perPage] = useState(8)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filtered = useMemo(() => {
    let d = [...products]
    if (search) d = d.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()))
    if (catFilter !== 'all') d = d.filter(p => p.category === catFilter)
    if (statusFilter !== 'all') d = d.filter(p => p.status === statusFilter)
    d.sort((a, b) => {
      const av = a[sort.key], bv = b[sort.key]
      if (typeof av === 'number') return sort.dir === 'asc' ? av - bv : bv - av
      return sort.dir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av))
    })
    return d
  }, [products, search, catFilter, statusFilter, sort])

  const paginated = filtered.slice((page - 1) * perPage, page * perPage)
  const toggleSort = (key) => setSort(s => ({ key, dir: s.key === key ? (s.dir === 'asc' ? 'desc' : 'asc') : 'desc' }))

  const handleDelete = () => {
    setProducts(p => p.filter(x => x.id !== deleteTarget.id))
    toast.error(`"${deleteTarget.name}" deleted`)
    setDeleteTarget(null)
  }

  const revenue = products.filter(p => p.status !== 'draft').reduce((s, p) => s + p.price * p.sold, 0)
  const active  = products.filter(p => p.status === 'active').length
  const lowStock = products.filter(p => p.status === 'low_stock' || p.status === 'out_of_stock').length
  const totalSold = products.reduce((s, p) => s + p.sold, 0)

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Breadcrumb items={[{ label: 'Products' }]} />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">Products</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{products.length} products · {active} active</p>
        </div>
        <Button leftIcon={Plus} onClick={() => toast.info('Open product editor')}>Add Product</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard title="Total Revenue"  value={formatCurrency(revenue)}  icon={TrendingUp}     iconColor="success" />
        <StatCard title="Total Products" value={products.length}          icon={Package}        iconColor="primary" />
        <StatCard title="Units Sold"     value={totalSold.toLocaleString()} icon={TrendingUp}   iconColor="info"    />
        <StatCard title="Stock Alerts"   value={lowStock}                  icon={AlertTriangle}  iconColor="warning" />
      </div>

      {/* Toolbar */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex flex-wrap gap-2 items-center">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
                placeholder="Search products…"
                className="pl-9 pr-3 h-9 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 w-48" />
            </div>
            <select value={catFilter} onChange={e => { setCatFilter(e.target.value); setPage(1) }}
              className="h-9 px-3 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="all">All Categories</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1) }}
              className="h-9 px-3 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="low_stock">Low Stock</option>
              <option value="out_of_stock">Out of Stock</option>
              <option value="draft">Draft</option>
            </select>
            {(search || catFilter !== 'all' || statusFilter !== 'all') && (
              <button onClick={() => { setSearch(''); setCatFilter('all'); setStatusFilter('all') }}
                className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-500 transition-colors">
                <X size={12} /> Clear
              </button>
            )}
          </div>
          <div className="flex items-center gap-1.5 border border-gray-200 dark:border-gray-700 rounded-xl p-0.5">
            {[{ v: 'grid', Icon: LayoutGrid }, { v: 'list', Icon: List }].map(({ v, Icon }) => (
              <button key={v} onClick={() => setView(v)}
                className={cn('p-1.5 rounded-lg transition-colors', view === v ? 'bg-primary-600 text-white' : 'text-gray-400 hover:text-gray-600')}>
                <Icon size={15} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid view */}
      {view === 'grid' && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {paginated.map(product => {
              const grad = GRADIENTS[product.id % GRADIENTS.length]
              const sc = STATUS_CONFIG[product.status]
              const hasDiscount = product.originalPrice > product.price
              return (
                <div key={product.id} className="card overflow-hidden group hover:shadow-elevated transition-shadow">
                  {/* Image */}
                  <div className={cn('h-36 bg-gradient-to-br flex items-center justify-center relative', grad)}>
                    <Package size={40} className="text-white/70" />
                    {product.featured && (
                      <span className="absolute top-2 left-2 flex items-center gap-1 bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        <Star size={9} className="fill-white" /> Featured
                      </span>
                    )}
                    <span className={cn('absolute top-2 right-2 text-[10px] font-semibold px-2 py-0.5 rounded-full', sc.cls)}>
                      {sc.label}
                    </span>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                  </div>

                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div>
                        <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 leading-snug">{product.name}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{product.sku}</p>
                      </div>
                      <Dropdown
                        trigger={<button className="p-1 rounded-lg text-gray-300 group-hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors shrink-0"><MoreHorizontal size={14} /></button>}
                        align="right"
                        items={[
                          { icon: Eye,   label: 'View',   onClick: () => toast.info(`Viewing ${product.name}`) },
                          { icon: Edit2, label: 'Edit',   onClick: () => toast.info(`Editing ${product.name}`) },
                          { type: 'divider' },
                          { icon: Trash2, label: 'Delete', danger: true, onClick: () => setDeleteTarget(product) },
                        ]}
                      />
                    </div>

                    <span className="inline-block text-[10px] font-medium bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded-full mb-2">{product.category}</span>

                    <StarRating rating={product.rating} />

                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                      <div>
                        <p className="text-base font-bold text-gray-900 dark:text-gray-100">{formatCurrency(product.price)}</p>
                        {hasDiscount && (
                          <p className="text-xs text-gray-400 line-through">{formatCurrency(product.originalPrice)}</p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-400">Sold</p>
                        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">{product.sold.toLocaleString()}</p>
                      </div>
                    </div>

                    {/* Stock bar */}
                    {product.stock < 20 && product.stock > 0 && (
                      <div className="mt-3">
                        <div className="flex justify-between text-xs text-gray-400 mb-1">
                          <span>Stock</span><span className="text-amber-600">{product.stock} left</span>
                        </div>
                        <div className="h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                          <div className="h-full bg-amber-400 rounded-full" style={{ width: `${Math.min((product.stock / 20) * 100, 100)}%` }} />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
          <div className="flex justify-end">
            <Pagination page={page} total={filtered.length} perPage={perPage} onChange={setPage} />
          </div>
        </>
      )}

      {/* List view */}
      {view === 'list' && (
        <Card padding={false}>
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
                {[['name','Product'],['category','Category'],['price','Price'],['sold','Sold'],['stock','Stock'],['status','Status'],['rating','Rating']].map(([k,l]) => (
                  <th key={k} onClick={() => toggleSort(k)}
                    className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide cursor-pointer hover:text-gray-700 dark:hover:text-gray-200 select-none whitespace-nowrap">
                    <span className="inline-flex items-center gap-1">{l}
                      {sort.key === k ? (sort.dir === 'asc' ? <ChevronUp size={11} className="text-primary-500" /> : <ChevronDown size={11} className="text-primary-500" />) : <ChevronDown size={11} className="text-gray-300" />}
                    </span>
                  </th>
                ))}
                <th className="px-4 py-3 w-12" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              {paginated.map(product => {
                const grad = GRADIENTS[product.id % GRADIENTS.length]
                const sc = STATUS_CONFIG[product.status]
                return (
                  <tr key={product.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br shrink-0', grad)}>
                          <Package size={16} className="text-white/80" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{product.name}</p>
                          <p className="text-xs text-gray-400">{product.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded-full">{product.category}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{formatCurrency(product.price)}</p>
                      {product.originalPrice > product.price && <p className="text-xs text-gray-400 line-through">{formatCurrency(product.originalPrice)}</p>}
                    </td>
                    <td className="px-4 py-3.5 text-sm text-gray-600 dark:text-gray-400">{product.sold.toLocaleString()}</td>
                    <td className="px-4 py-3.5 text-sm text-gray-600 dark:text-gray-400">
                      {product.stock === 999 ? '∞' : <span className={product.stock < 10 ? 'text-red-500 font-medium' : product.stock < 20 ? 'text-amber-500 font-medium' : ''}>{product.stock}</span>}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={cn('text-xs font-medium px-2 py-1 rounded-full', sc.cls)}>{sc.label}</span>
                    </td>
                    <td className="px-4 py-3.5"><StarRating rating={product.rating} /></td>
                    <td className="px-4 py-3.5">
                      <Dropdown
                        trigger={<button className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><MoreHorizontal size={15} /></button>}
                        align="right"
                        items={[
                          { icon: Eye,   label: 'View',   onClick: () => toast.info(`Viewing ${product.name}`) },
                          { icon: Edit2, label: 'Edit',   onClick: () => toast.info(`Editing ${product.name}`) },
                          { type: 'divider' },
                          { icon: Trash2, label: 'Delete', danger: true, onClick: () => setDeleteTarget(product) },
                        ]}
                      />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          <div className="px-5 py-4 border-t border-gray-100 dark:border-gray-700 flex justify-end">
            <Pagination page={page} total={filtered.length} perPage={perPage} onChange={setPage} />
          </div>
        </Card>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        type="danger"
        title={`Delete "${deleteTarget?.name}"?`}
        message="This product will be permanently removed from your catalog."
        confirmText="Delete product"
      />
    </div>
  )
}
