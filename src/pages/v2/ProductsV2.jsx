import { useState, useMemo } from 'react'
import {
  Plus, Search, MoreHorizontal, Edit2, Trash2, Eye,
  Package, TrendingUp, AlertTriangle, XCircle,
  Star, LayoutGrid, List, ChevronUp, ChevronDown, X
} from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../utils/cn'

// ── Data ─────────────────────────────────────────────────────────────────────
const CATEGORIES = ['Software','Infrastructure','Security','Analytics','Integration','Communication','Design']

const PRODUCTS = [
  { id:1,  name:'Pro Dashboard',        sku:'PRD-001', category:'Software',       price:1240, original:1550, stock:999, sold:1842, rating:4.8, reviews:234, status:'active',       featured:true  },
  { id:2,  name:'Analytics Suite',      sku:'PRD-002', category:'Analytics',      price: 890, original: 890, stock:999, sold:1204, rating:4.6, reviews:187, status:'active',       featured:true  },
  { id:3,  name:'Data Connector',       sku:'PRD-003', category:'Integration',    price:2100, original:2400, stock:999, sold: 938, rating:4.7, reviews:142, status:'active',       featured:false },
  { id:4,  name:'API Gateway',          sku:'PRD-004', category:'Infrastructure', price: 450, original: 450, stock: 12, sold:2341, rating:4.5, reviews:312, status:'low_stock',    featured:false },
  { id:5,  name:'Cloud Storage',        sku:'PRD-005', category:'Infrastructure', price:3200, original:3200, stock:999, sold: 467, rating:4.9, reviews: 89, status:'active',       featured:false },
  { id:6,  name:'Email Service',        sku:'PRD-006', category:'Communication',  price: 780, original: 980, stock:  3, sold:1673, rating:4.4, reviews:201, status:'low_stock',    featured:false },
  { id:7,  name:'Auth Module',          sku:'PRD-007', category:'Security',       price:2900, original:2900, stock:999, sold: 312, rating:4.8, reviews: 76, status:'active',       featured:false },
  { id:8,  name:'CRM Plugin',           sku:'PRD-008', category:'Software',       price:1650, original:1900, stock:999, sold: 891, rating:4.3, reviews:158, status:'active',       featured:false },
  { id:9,  name:'Design System Kit',    sku:'PRD-009', category:'Design',         price: 520, original: 520, stock:  0, sold: 204, rating:4.7, reviews: 45, status:'out_of_stock', featured:false },
  { id:10, name:'Monitoring Dashboard', sku:'PRD-010', category:'Analytics',      price:1100, original:1400, stock:999, sold: 543, rating:4.6, reviews:112, status:'active',       featured:false },
  { id:11, name:'CI/CD Pipeline',       sku:'PRD-011', category:'Infrastructure', price:1800, original:1800, stock:  5, sold: 289, rating:4.5, reviews: 67, status:'low_stock',    featured:false },
  { id:12, name:'Notification Engine',  sku:'PRD-012', category:'Communication',  price: 640, original: 640, stock:  0, sold:   0, rating:0,   reviews:  0, status:'draft',        featured:false },
]

const CAT_COLORS = {
  Software: '#00c8ff', Analytics: '#8b5cf6', Integration: '#00e5b0',
  Infrastructure: '#f59e0b', Security: '#ff2d55', Communication: '#e879f9', Design: '#00e896',
}

const STATUS_CFG = {
  active:       { color: '#00e896', bg: 'rgba(0,232,150,.1)',  border: 'rgba(0,232,150,.25)',  label: 'Active'       },
  low_stock:    { color: '#f59e0b', bg: 'rgba(245,158,11,.1)', border: 'rgba(245,158,11,.25)', label: 'Low Stock'    },
  out_of_stock: { color: '#ff2d55', bg: 'rgba(255,45,85,.1)',  border: 'rgba(255,45,85,.25)',  label: 'Out of Stock' },
  draft:        { color: '#6b9dbf', bg: 'rgba(107,157,191,.08)', border: 'rgba(107,157,191,.18)', label: 'Draft'    },
}

const fmt = n => '$' + n.toLocaleString()

function StatusPill({ status }) {
  const cfg = STATUS_CFG[status] || STATUS_CFG.draft
  return (
    <span className="text-[9px] font-black px-2 py-0.5 rounded-full"
      style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.border}` }}>
      {cfg.label}
    </span>
  )
}

function Stars({ rating }) {
  if (!rating) return <span className="text-[10px]" style={{ color: '#2c5472' }}>No reviews</span>
  return (
    <div className="flex items-center gap-1">
      <Star size={10} fill="#f59e0b" style={{ color: '#f59e0b' }} />
      <span className="text-[10px] font-black" style={{ color: '#f59e0b' }}>{rating}</span>
    </div>
  )
}

function RowMenu({ p, onView, onEdit, onDelete }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative">
      <button onClick={() => setOpen(v => !v)} className="p-1.5 rounded-lg v2-btn-ghost">
        <MoreHorizontal size={14} style={{ color: '#4a7a9b' }} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-1 w-36 rounded-xl z-30 py-1 overflow-hidden"
            style={{ background: '#0a1525', border: '1px solid rgba(0,140,220,.2)', boxShadow: '0 12px 40px rgba(0,0,0,.6)' }}>
            {[
              { icon: Eye,   label: 'View',   action: onView,   color: '#00c8ff' },
              { icon: Edit2, label: 'Edit',   action: onEdit,   color: '#8b5cf6' },
            ].map(item => (
              <button key={item.label} onClick={() => { item.action(); setOpen(false) }}
                className="flex items-center gap-2 px-3 py-2 w-full text-xs font-semibold hover:bg-[rgba(0,80,180,.12)] transition-colors"
                style={{ color: '#cde8f8' }}>
                <item.icon size={11} style={{ color: item.color }} /> {item.label}
              </button>
            ))}
            <div className="mx-3 my-1 h-px" style={{ background: 'rgba(0,140,220,.1)' }} />
            <button onClick={() => { onDelete(); setOpen(false) }}
              className="flex items-center gap-2 px-3 py-2 w-full text-xs font-semibold hover:bg-[rgba(255,45,85,.08)]"
              style={{ color: '#ff2d55' }}>
              <Trash2 size={11} style={{ color: '#ff2d55' }} /> Delete
            </button>
          </div>
        </>
      )}
    </div>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function ProductsV2() {
  const toast = useToast()
  const [search, setSearch]     = useState('')
  const [catFilter, setCat]     = useState('all')
  const [statFilter, setStat]   = useState('all')
  const [view, setView]         = useState('grid')
  const [sortKey, setSortKey]   = useState('sold')
  const [sortDir, setSortDir]   = useState('desc')
  const [page, setPage]         = useState(1)
  const perPage                 = view === 'grid' ? 9 : 10

  const filtered = useMemo(() => {
    let d = [...PRODUCTS]
    if (search)              d = d.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()))
    if (catFilter !== 'all') d = d.filter(p => p.category === catFilter)
    if (statFilter !== 'all') d = d.filter(p => p.status === statFilter)
    d.sort((a, b) => {
      const av = a[sortKey]; const bv = b[sortKey]
      if (typeof av === 'number') return sortDir === 'asc' ? av - bv : bv - av
      return sortDir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av))
    })
    return d
  }, [search, catFilter, statFilter, sortKey, sortDir])

  const paginated = filtered.slice((page - 1) * perPage, page * perPage)
  const pages = Math.ceil(filtered.length / perPage)
  const totalRevenue = PRODUCTS.reduce((s, p) => s + p.price * p.sold, 0)
  const lowStock = PRODUCTS.filter(p => p.status === 'low_stock' || p.status === 'out_of_stock').length

  function toggleSort(key) {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('desc') }
  }

  const COLS = [
    { key: 'name',   label: 'PRODUCT',  sortable: true },
    { key: 'price',  label: 'PRICE',    sortable: true },
    { key: 'stock',  label: 'STOCK',    sortable: true },
    { key: 'sold',   label: 'SOLD',     sortable: true },
    { key: 'rating', label: 'RATING',   sortable: true },
    { key: 'status', label: 'STATUS',   sortable: true },
    { key: 'actions',label: '',         sortable: false },
  ]

  function SortIcon({ col }) {
    if (!col.sortable) return null
    return (
      <span className="ml-0.5 inline-flex flex-col gap-0">
        <ChevronUp   size={9} style={{ color: sortKey === col.key && sortDir === 'asc'  ? '#00c8ff' : '#2c5472' }} />
        <ChevronDown size={9} style={{ color: sortKey === col.key && sortDir === 'desc' ? '#00c8ff' : '#2c5472' }} />
      </span>
    )
  }

  return (
    <div className="p-5 space-y-4 v2-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[9px] font-black tracking-[.2em] mb-1" style={{ color: '#2c5472' }}>CATALOGUE</div>
          <h1 className="text-2xl font-black text-white">Products</h1>
          <p className="text-sm mt-0.5" style={{ color: '#4a7a9b' }}>{PRODUCTS.length} products in catalogue</p>
        </div>
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold v2-btn">
          <Plus size={14} /> Add Product
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Total Products',  value: PRODUCTS.length,              color: '#00c8ff', icon: Package },
          { label: 'Total Revenue',   value: '$' + (totalRevenue/1e6).toFixed(1)+'M', color: '#00e896', icon: TrendingUp },
          { label: 'Stock Alerts',    value: lowStock,                     color: '#f59e0b', icon: AlertTriangle },
          { label: 'Out of Stock',    value: PRODUCTS.filter(p=>p.status==='out_of_stock').length, color: '#ff2d55', icon: XCircle },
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

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#2c5472' }} />
            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
              placeholder="Search products…" className="pl-9 pr-3 h-9 text-sm w-48 v2-input" />
          </div>
          <select value={catFilter} onChange={e => { setCat(e.target.value); setPage(1) }}
            className="h-9 px-3 text-xs rounded-xl v2-input appearance-none">
            <option value="all">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={statFilter} onChange={e => { setStat(e.target.value); setPage(1) }}
            className="h-9 px-3 text-xs rounded-xl v2-input appearance-none">
            <option value="all">All Status</option>
            {Object.entries(STATUS_CFG).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
          {(search || catFilter !== 'all' || statFilter !== 'all') && (
            <button onClick={() => { setSearch(''); setCat('all'); setStat('all'); setPage(1) }}
              className="h-9 px-3 text-xs font-semibold rounded-xl v2-btn-ghost flex items-center gap-1.5">
              <X size={12} /> Clear
            </button>
          )}
        </div>
        <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: 'rgba(0,30,70,.6)', border: '1px solid rgba(0,140,220,.12)' }}>
          {[['grid', LayoutGrid], ['list', List]].map(([v, Icon]) => (
            <button key={v} onClick={() => { setView(v); setPage(1) }}
              className="w-8 h-7 rounded-lg flex items-center justify-center transition-all"
              style={view === v ? { background: 'rgba(0,200,255,.18)', border: '1px solid rgba(0,200,255,.3)' } : {}}>
              <Icon size={14} style={{ color: view === v ? '#00c8ff' : '#4a7a9b' }} />
            </button>
          ))}
        </div>
      </div>

      {/* Grid view */}
      {view === 'grid' && (
        <div className="grid grid-cols-3 gap-4">
          {paginated.map(p => {
            const catColor = CAT_COLORS[p.category] || '#6b9dbf'
            const discount = p.original > p.price ? Math.round((1 - p.price / p.original) * 100) : 0
            return (
              <div key={p.id} className="v2-card p-4 group cursor-pointer" style={{ borderColor: `${catColor}18` }}>
                {/* Icon */}
                <div className="relative mb-3">
                  <div className="w-full h-24 rounded-xl flex items-center justify-center"
                    style={{ background: `linear-gradient(135deg,${catColor}18,${catColor}08)`, border: `1px solid ${catColor}20` }}>
                    <Package size={36} style={{ color: catColor, filter: `drop-shadow(0 0 12px ${catColor})`, opacity: 0.7 }} />
                  </div>
                  {p.featured && (
                    <span className="absolute top-2 left-2 text-[8px] font-black px-1.5 py-0.5 rounded"
                      style={{ background: 'rgba(0,200,255,.2)', color: '#00c8ff', border: '1px solid rgba(0,200,255,.3)' }}>
                      FEATURED
                    </span>
                  )}
                  {discount > 0 && (
                    <span className="absolute top-2 right-2 text-[8px] font-black px-1.5 py-0.5 rounded"
                      style={{ background: 'rgba(255,45,85,.2)', color: '#ff2d55', border: '1px solid rgba(255,45,85,.3)' }}>
                      -{discount}%
                    </span>
                  )}
                </div>
                <div className="flex items-start justify-between gap-1 mb-1">
                  <div className="min-w-0">
                    <div className="text-sm font-black text-white truncate">{p.name}</div>
                    <div className="text-[10px] mt-0.5" style={{ color: '#2c5472' }}>{p.sku}</div>
                  </div>
                  <StatusPill status={p.status} />
                </div>
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="text-[9px] font-black px-1.5 py-0.5 rounded"
                    style={{ background: `${catColor}15`, color: catColor, border: `1px solid ${catColor}25` }}>
                    {p.category}
                  </span>
                  <Stars rating={p.rating} />
                  {p.reviews > 0 && <span className="text-[9px]" style={{ color: '#2c5472' }}>({p.reviews})</span>}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-base font-black font-mono text-white">{fmt(p.price)}</span>
                    {p.original > p.price && (
                      <span className="text-[10px] ml-1.5 line-through" style={{ color: '#2c5472' }}>{fmt(p.original)}</span>
                    )}
                  </div>
                  <span className="text-[10px]" style={{ color: '#4a7a9b' }}>{p.sold.toLocaleString()} sold</span>
                </div>
                <div className="flex gap-1.5 mt-3">
                  <button onClick={() => toast.info(`Viewing ${p.name}`)}
                    className="flex-1 py-1.5 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 v2-btn-ghost">
                    <Eye size={10} /> View
                  </button>
                  <button onClick={() => toast.info(`Editing ${p.name}`)}
                    className="flex-1 py-1.5 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 v2-btn">
                    <Edit2 size={10} /> Edit
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* List view */}
      {view === 'list' && (
        <div className="v2-card overflow-hidden p-0">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(0,140,220,.1)', background: 'rgba(0,20,50,.4)' }}>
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
              {paginated.map((p, ri) => {
                const catColor = CAT_COLORS[p.category] || '#6b9dbf'
                return (
                  <tr key={p.id} className="transition-colors"
                    style={{ borderBottom: '1px solid rgba(0,80,150,.07)', background: ri % 2 === 0 ? 'transparent' : 'rgba(0,20,50,.2)' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,80,180,.07)'}
                    onMouseLeave={e => e.currentTarget.style.background = ri % 2 === 0 ? 'transparent' : 'rgba(0,20,50,.2)'}>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          style={{ background: `${catColor}18`, border: `1px solid ${catColor}25` }}>
                          <Package size={14} style={{ color: catColor }} />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white">{p.name}</div>
                          <div className="text-[10px]" style={{ color: '#2c5472' }}>{p.sku}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs font-black font-mono text-white">{fmt(p.price)}</td>
                    <td className="px-4 py-3.5 text-xs font-bold" style={{ color: p.stock < 10 ? '#f59e0b' : '#cde8f8' }}>{p.stock > 100 ? '∞' : p.stock}</td>
                    <td className="px-4 py-3.5 text-xs font-mono font-bold" style={{ color: '#00e896' }}>{p.sold.toLocaleString()}</td>
                    <td className="px-4 py-3.5"><Stars rating={p.rating} /></td>
                    <td className="px-4 py-3.5"><StatusPill status={p.status} /></td>
                    <td className="px-4 py-3.5">
                      <RowMenu p={p}
                        onView={() => toast.info(`Viewing ${p.name}`)}
                        onEdit={() => toast.info(`Editing ${p.name}`)}
                        onDelete={() => toast.error(`Deleted ${p.name}`)} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {pages > 1 && (
        <div className="flex items-center justify-between">
          <span className="text-xs" style={{ color: '#2c5472' }}>
            {(page-1)*perPage+1}–{Math.min(page*perPage, filtered.length)} of <span style={{ color: '#6b9dbf', fontWeight: 700 }}>{filtered.length}</span>
          </span>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page===1}
              className="w-7 h-7 rounded-lg text-xs v2-btn-ghost disabled:opacity-30 flex items-center justify-center font-bold">‹</button>
            {Array.from({ length: Math.min(5, pages) }, (_, i) => {
              const pg = pages <= 5 ? i+1 : page <= 3 ? i+1 : page >= pages-2 ? pages-4+i : page-2+i
              return (
                <button key={i} onClick={() => setPage(pg)}
                  className="w-7 h-7 rounded-lg text-xs font-bold transition-all"
                  style={pg === page ? { background:'rgba(0,200,255,.18)', color:'#00c8ff', border:'1px solid rgba(0,200,255,.35)' } : { color:'#4a7a9b' }}>
                  {pg}
                </button>
              )
            })}
            <button onClick={() => setPage(p => Math.min(pages, p+1))} disabled={page===pages}
              className="w-7 h-7 rounded-lg text-xs v2-btn-ghost disabled:opacity-30 flex items-center justify-center font-bold">›</button>
          </div>
        </div>
      )}
    </div>
  )
}
