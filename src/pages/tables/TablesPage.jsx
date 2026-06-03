import { useState, useMemo } from 'react'
import {
  Search, Download, Upload, Trash2, Edit2, Eye, MoreHorizontal,
  ChevronUp, ChevronDown, RefreshCw, Package, X, Copy, Check,
} from 'lucide-react'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { StatusBadge } from '../../components/ui/Badge'
import Pagination from '../../components/ui/Pagination'
import Breadcrumb from '../../components/ui/Breadcrumb'
import Dropdown from '../../components/ui/Dropdown'
import Spinner from '../../components/ui/Spinner'
import { EmptyState } from '../errors/ErrorPages'
import { useToast } from '../../context/ToastContext'
import { formatCurrency, formatDate } from '../../utils/helpers'
import { cn } from '../../utils/cn'

// ── Syntax highlighter ──────────────────────────────────────────────────────
function escHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
function highlight(code) {
  const strings = []
  let s = escHtml(code)
  s = s.replace(/(&quot;[^&\n]*?&quot;)/g, m => { strings.push(m); return `\x00S${strings.length - 1}\x00` })
  s = s
    .replace(/(&lt;\/?[A-Z][A-Za-z0-9.]*)/g, '<span style="color:#61afef">$1</span>')
    .replace(/(&lt;\/?[a-z][a-z0-9-]*)/g, '<span style="color:#e06c75">$1</span>')
    .replace(/\b(import|from|export|default|function|const|let|var|return|true|false|null|undefined)\b/g, '<span style="color:#c678dd">$1</span>')
    .replace(/\b([a-z][a-zA-Z0-9]*)(?==(?!=))/g, '<span style="color:#d19a66">$1</span>')
    .replace(/(\/\/[^\n]*)/g, '<span style="color:#5c6370;font-style:italic">$1</span>')
  s = s.replace(/\x00S(\d+)\x00/g, (_, i) => `<span style="color:#98c379">${strings[+i]}</span>`)
  return s
}

// ── Snippets ─────────────────────────────────────────────────────────────────
const SNIPPETS = {
  'toolbar': {
    label: 'Table Toolbar',
    code: `// Search input
<input
  value={search}
  onChange={e => { setSearch(e.target.value); setPage(1) }}
  placeholder="Search orders…"
  className="pl-9 pr-3 h-9 text-sm rounded-xl border
    border-gray-200 dark:border-gray-700 bg-white
    dark:bg-gray-800 focus:ring-2 focus:ring-primary-500"
/>

// Status filter
<select
  value={statusFilter}
  onChange={e => { setStatusFilter(e.target.value); setPage(1) }}
  className="h-9 px-3 text-sm rounded-xl border ..."
>
  <option value="all">All Status</option>
  {statuses.map(s => (
    <option key={s} value={s}>{s}</option>
  ))}
</select>

// Action buttons
<Button size="sm" variant="outline" leftIcon={Upload}>Import</Button>
<Button size="sm" variant="outline" leftIcon={Download}>Export CSV</Button>`
  },
  'bulk-select': {
    label: 'Bulk Selection',
    code: `// State
const [selected, setSelected] = useState([])

// Toggle all on current page
const toggleAll = () =>
  setSelected(allSelected
    ? selected.filter(id => !paginated.find(o => o.id === id))
    : [...new Set([...selected, ...paginated.map(o => o.id)])]
  )

// Toggle single row
const toggleOne = id =>
  setSelected(s =>
    s.includes(id) ? s.filter(x => x !== id) : [...s, id]
  )

// Header checkbox
<input
  type="checkbox"
  checked={allSelected}
  onChange={toggleAll}
  className="rounded border-gray-300 text-primary-600"
/>

// Row checkbox
<input
  type="checkbox"
  checked={selected.includes(order.id)}
  onChange={() => toggleOne(order.id)}
/>`
  },
  'col-sortable': {
    label: 'Sortable Column Header',
    code: `// Sort state
const [sort, setSort] = useState({ key: 'date', dir: 'desc' })

const toggleSort = key =>
  setSort(s => ({
    key,
    dir: s.key === key
      ? (s.dir === 'asc' ? 'desc' : 'asc')
      : 'asc',
  }))

// Column header
<th
  onClick={() => col.sortable && toggleSort(col.key)}
  className={cn(
    'px-4 py-3 text-left text-xs font-semibold uppercase',
    col.sortable && 'cursor-pointer hover:text-gray-700'
  )}
>
  <span className="inline-flex items-center gap-0.5">
    {col.label}
    // Sort icon
    <span className="inline-flex flex-col gap-0">
      <ChevronUp size={9}
        className={sort.key === col.key && sort.dir === 'asc'
          ? 'text-primary-600' : 'text-gray-300'} />
      <ChevronDown size={9}
        className={sort.key === col.key && sort.dir === 'desc'
          ? 'text-primary-600' : 'text-gray-300'} />
    </span>
  </span>
</th>`
  },
  'table-row': {
    label: 'Table Row',
    code: `<tr
  className={cn(
    'hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors',
    selected.includes(order.id) &&
      'bg-primary-50/30 dark:bg-primary-950/10'
  )}
>
  // Checkbox
  <td className="px-5 py-3.5 w-10">
    <input
      type="checkbox"
      checked={selected.includes(order.id)}
      onChange={() => toggleOne(order.id)}
      className="rounded border-gray-300 text-primary-600"
    />
  </td>

  // Order ID
  <td className="px-4 py-3.5 text-sm font-mono font-semibold
    text-primary-600 whitespace-nowrap">
    {order.id}
  </td>

  // Customer
  <td className="px-4 py-3.5">
    <p className="text-sm font-medium">{order.customer}</p>
    <p className="text-xs text-gray-400">{order.email}</p>
  </td>

  // Amount
  <td className="px-4 py-3.5 text-sm font-semibold">
    {formatCurrency(order.amount)}
  </td>

  // Status
  <td className="px-4 py-3.5">
    <StatusBadge status={order.status} />
  </td>

  // Date
  <td className="px-4 py-3.5 text-sm text-gray-500">
    {formatDate(order.date)}
  </td>

  // Actions
  <td className="px-4 py-3.5">
    <Dropdown trigger={...} items={[...]} />
  </td>
</tr>`
  },
  'cell-status': {
    label: 'StatusBadge Cell',
    code: `import { StatusBadge } from '../../components/ui/Badge'

// In table cell
<td className="px-4 py-3.5">
  <StatusBadge status={order.status} />
</td>

// Available status values:
// "completed" | "processing" | "shipped"
// "pending"   | "cancelled"  | "active"
// "inactive"  | "verified"   | "draft"
// "published" | "banned"`
  },
  'cell-actions': {
    label: 'Row Actions Dropdown',
    code: `import Dropdown from '../../components/ui/Dropdown'
import { Eye, Edit2, Trash2 } from 'lucide-react'

<Dropdown
  trigger={
    <button className="p-1.5 rounded-lg text-gray-400
      hover:bg-gray-100 dark:hover:bg-gray-700">
      <MoreHorizontal size={15} />
    </button>
  }
  align="right"
  items={[
    {
      icon: Eye,
      label: 'View',
      onClick: () => toast.info('Viewing ' + order.id),
    },
    {
      icon: Edit2,
      label: 'Edit',
      onClick: () => toast.info('Editing ' + order.id),
    },
    { type: 'divider' },
    {
      icon: Trash2,
      label: 'Delete',
      danger: true,
      onClick: () => toast.error('Deleted ' + order.id),
    },
  ]}
/>`
  },
  'pagination': {
    label: 'Pagination Footer',
    code: `import Pagination from '../../components/ui/Pagination'

// Rows per page selector
<select
  value={perPage}
  onChange={e => { setPerPage(+e.target.value); setPage(1) }}
  className="h-7 px-2 text-xs rounded-lg border ..."
>
  {[5, 10, 20, 50].map(n => (
    <option key={n} value={n}>{n}</option>
  ))}
</select>

// Pagination component
<Pagination
  page={page}
  total={filtered.length}
  perPage={perPage}
  onChange={setPage}
/>`
  },
  'table-empty': {
    label: 'Empty State',
    code: `import { EmptyState } from '../errors/ErrorPages'
import { Package, X } from 'lucide-react'

{paginated.length === 0 && (
  <tr>
    <td colSpan={8}>
      <EmptyState
        icon={Package}
        title={
          hasFilters
            ? 'No results found'
            : 'No orders yet'
        }
        description={
          hasFilters
            ? 'Try adjusting your search or filters'
            : 'Orders will appear here once placed.'
        }
        action={
          hasFilters && (
            <Button
              size="sm"
              variant="outline"
              leftIcon={X}
              onClick={clearFilters}
            >
              Clear filters
            </Button>
          )
        }
      />
    </td>
  </tr>
)}`
  },
  'table-structure': {
    label: 'Full Table Structure',
    code: `<table className="w-full">
  <thead>
    <tr className="border-b border-gray-100
      bg-gray-50/50 dark:bg-gray-800/50">
      // header checkbox
      <th className="px-5 py-3 w-10">...</th>
      // sortable columns
      {COLS.map(col => (
        <th key={col.key}
          onClick={() => col.sortable && toggleSort(col.key)}
          className="px-4 py-3 text-left text-xs font-semibold
            text-gray-500 uppercase tracking-wide">
          {col.label} <SortIcon col={col} />
        </th>
      ))}
    </tr>
  </thead>
  <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
    {paginated.map(order => (
      <tr key={order.id}
        className="hover:bg-gray-50/50 transition-colors">
        <td>...</td>
        // ... cells
      </tr>
    ))}
  </tbody>
</table>`
  },
}

// ── Code panel ────────────────────────────────────────────────────────────────
function CodePanel({ id, onClose }) {
  const [copied, setCopied] = useState(false)
  const snippet = SNIPPETS[id]
  if (!snippet) return null
  function copy() {
    navigator.clipboard.writeText(snippet.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="bg-[#282c34] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#21252b] border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <span className="text-xs text-gray-400 font-mono truncate max-w-[160px]">{snippet.label}.jsx</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button onClick={copy} className={cn('flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg transition-all font-medium',
            copied ? 'bg-green-600 text-white' : 'bg-gray-700 hover:bg-gray-600 text-gray-300')}>
            {copied ? <><Check size={11} /> Copied!</> : <><Copy size={11} /> Copy</>}
          </button>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-700 text-gray-400 transition-colors">
            <X size={14} />
          </button>
        </div>
      </div>
      <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto overflow-y-auto max-h-[75vh] text-[#abb2bf] scrollbar-thin">
        <code dangerouslySetInnerHTML={{ __html: highlight(snippet.code) }} />
      </pre>
    </div>
  )
}

// ── Snippet pill button ────────────────────────────────────────────────────────
function Pill({ id, label, sel, onSel }) {
  const active = sel === id
  return (
    <button
      onClick={() => onSel(active ? null : id)}
      className={cn(
        'flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full border transition-all',
        active
          ? 'bg-primary-600 border-primary-600 text-white'
          : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400 bg-white dark:bg-gray-800'
      )}
    >
      <span className="font-mono text-[10px]">&lt;/&gt;</span> {label}
    </button>
  )
}

// ── Data ─────────────────────────────────────────────────────────────────────
const ORDERS = Array.from({ length: 75 }, (_, i) => ({
  id: `#ORD-${8200 - i}`,
  customer: ['Emma Wilson','James Liu','Sofia Chen','Noah Davis','Lily Zhang','Max Brown','Aria Park','Leo Kim','Zoe Wang','Sam Taylor'][i % 10],
  email: `user${i + 1}@example.com`,
  product: ['Pro Dashboard','Analytics Suite','Data Connector','API Gateway','Cloud Storage','Email Service'][i % 6],
  amount: [1240, 890, 2100, 450, 3200, 780, 1650, 2900, 520, 1100][i % 10],
  status: ['completed','processing','shipped','pending','cancelled'][i % 5],
  date: new Date(2025, 7, 28 - (i % 28)).toISOString(),
  items: (i % 5) + 1,
}))

const COLS = [
  { key: 'id',       label: 'Order',    sortable: true,  width: 'w-28' },
  { key: 'customer', label: 'Customer', sortable: true },
  { key: 'product',  label: 'Product',  sortable: true },
  { key: 'amount',   label: 'Amount',   sortable: true },
  { key: 'status',   label: 'Status',   sortable: true },
  { key: 'date',     label: 'Date',     sortable: true },
  { key: 'actions',  label: '',         sortable: false, width: 'w-20' },
]

// ── Page ─────────────────────────────────────────────────────────────────────
export default function TablesPage() {
  const toast = useToast()
  const [search, setSearch]           = useState('')
  const [sort, setSort]               = useState({ key: 'date', dir: 'desc' })
  const [selected, setSelected]       = useState([])
  const [page, setPage]               = useState(1)
  const [perPage, setPerPage]         = useState(10)
  const [statusFilter, setStatusFilter] = useState('all')
  const [loading, setLoading]         = useState(false)
  const [sel, setSel]                 = useState(null)

  const filtered = useMemo(() => {
    let data = [...ORDERS]
    if (search) data = data.filter(o =>
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.product.toLowerCase().includes(search.toLowerCase())
    )
    if (statusFilter !== 'all') data = data.filter(o => o.status === statusFilter)
    data.sort((a, b) => {
      let av = a[sort.key]; let bv = b[sort.key]
      if (sort.key === 'amount') { av = +av; bv = +bv }
      if (typeof av === 'number') return sort.dir === 'asc' ? av - bv : bv - av
      return sort.dir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av))
    })
    return data
  }, [search, sort, statusFilter])

  const paginated = filtered.slice((page - 1) * perPage, page * perPage)
  const allSelected = paginated.length > 0 && paginated.every(o => selected.includes(o.id))

  const toggleSort = key => setSort(s => ({ key, dir: s.key === key ? (s.dir === 'asc' ? 'desc' : 'asc') : 'asc' }))
  const toggleAll  = () => setSelected(allSelected ? selected.filter(id => !paginated.find(o => o.id === id)) : [...new Set([...selected, ...paginated.map(o => o.id)])])
  const toggleOne  = id => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])
  const simulateLoad = () => { setLoading(true); setTimeout(() => setLoading(false), 1500) }

  const SortIcon = ({ col }) => !col.sortable ? null : (
    <span className="ml-0.5 inline-flex flex-col gap-0">
      <ChevronUp   size={9} className={sort.key === col.key && sort.dir === 'asc'  ? 'text-primary-600' : 'text-gray-300'} />
      <ChevronDown size={9} className={sort.key === col.key && sort.dir === 'desc' ? 'text-primary-600' : 'text-gray-300'} />
    </span>
  )

  const pillProps = { sel, onSel: setSel }

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <Breadcrumb items={[{ label: 'Tables' }]} />
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">Data Tables</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Full-featured table with sorting, filtering, pagination &amp; bulk actions</p>
      </div>

      {/* Code snippet pills */}
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-xs text-gray-400 font-medium">View code:</span>
        <Pill id="toolbar"         label="Toolbar"          {...pillProps} />
        <Pill id="bulk-select"     label="Bulk Select"      {...pillProps} />
        <Pill id="col-sortable"    label="Sortable Column"  {...pillProps} />
        <Pill id="table-row"       label="Table Row"        {...pillProps} />
        <Pill id="cell-status"     label="Status Badge"     {...pillProps} />
        <Pill id="cell-actions"    label="Row Actions"      {...pillProps} />
        <Pill id="pagination"      label="Pagination"       {...pillProps} />
        <Pill id="table-empty"     label="Empty State"      {...pillProps} />
        <Pill id="table-structure" label="Full Structure"   {...pillProps} />
      </div>

      <div className="flex gap-4 items-start">
        {/* Table card */}
        <Card padding={false} className="flex-1 min-w-0 overflow-hidden">

          {/* Toolbar */}
          <div
            onClick={() => setSel(s => s === 'toolbar' ? null : 'toolbar')}
            className={cn(
              'flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-5 py-4 border-b border-gray-100 dark:border-gray-700 cursor-pointer transition-all group',
              sel === 'toolbar'
                ? 'bg-primary-50/40 dark:bg-primary-950/20 ring-2 ring-inset ring-primary-400'
                : 'hover:bg-gray-50/60 dark:hover:bg-gray-800/40'
            )}
          >
            <div className="flex items-center gap-2 flex-wrap" onClick={e => e.stopPropagation()}>
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
                  placeholder="Search orders…"
                  className="pl-9 pr-3 h-9 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 w-56" />
              </div>
              <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1) }}
                className="h-9 px-3 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option value="all">All Status</option>
                {['completed','processing','shipped','pending','cancelled'].map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
              </select>
              <button onClick={simulateLoad} className="h-9 px-3 flex items-center gap-1.5 text-sm text-gray-500 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <RefreshCw size={13} className={loading ? 'animate-spin' : ''} /> Refresh
              </button>
            </div>
            <div className="flex items-center gap-2" onClick={e => e.stopPropagation()}>
              {selected.length > 0 && (
                <span className="text-xs bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 px-2.5 py-1 rounded-full font-medium">
                  {selected.length} selected
                </span>
              )}
              <Button size="sm" variant="outline" leftIcon={Upload}>Import</Button>
              <Button size="sm" variant="outline" leftIcon={Download}>Export CSV</Button>
              {selected.length > 0 && <Button size="sm" variant="danger" leftIcon={Trash2}>Delete</Button>}
            </div>
            <span className="absolute right-3 top-2 hidden group-hover:flex text-[9px] font-semibold bg-primary-600 text-white px-1.5 py-0.5 rounded pointer-events-none z-10">
              &lt;/&gt; toolbar
            </span>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="text-center space-y-3">
                  <Spinner size="lg" />
                  <p className="text-sm text-gray-500 dark:text-gray-400">Loading data…</p>
                </div>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
                    {/* Bulk select header */}
                    <th
                      className={cn('px-5 py-3 w-10 sticky left-0 bg-gray-50/80 dark:bg-gray-800/80 cursor-pointer group/bk transition-colors', sel === 'bulk-select' && 'bg-primary-50 dark:bg-primary-950/20')}
                      onClick={() => setSel(s => s === 'bulk-select' ? null : 'bulk-select')}
                      title="Click to view bulk-select code"
                    >
                      <input type="checkbox" checked={allSelected} onChange={toggleAll}
                        onClick={e => e.stopPropagation()}
                        className="rounded border-gray-300 dark:border-gray-600 text-primary-600 focus:ring-primary-500" />
                    </th>
                    {/* Sortable column headers */}
                    {COLS.map(col => (
                      <th key={col.key}
                        onClick={() => col.sortable && toggleSort(col.key)}
                        className={cn(
                          'px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide whitespace-nowrap relative group/hd',
                          col.width,
                          col.sortable && 'cursor-pointer hover:text-gray-700 dark:hover:text-gray-200 select-none'
                        )}>
                        <span className="inline-flex items-center gap-0.5">
                          {col.label}
                          <SortIcon col={col} />
                        </span>
                        {col.sortable && (
                          <button
                            onClick={e => { e.stopPropagation(); setSel(s => s === 'col-sortable' ? null : 'col-sortable') }}
                            title="View sort code"
                            className="ml-1.5 opacity-0 group-hover/hd:opacity-100 text-[9px] font-semibold bg-primary-600 text-white px-1 py-0.5 rounded transition-opacity"
                          >
                            &lt;/&gt;
                          </button>
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                  {paginated.length === 0 ? (
                    <tr>
                      <td colSpan={8} onClick={() => setSel(s => s === 'table-empty' ? null : 'table-empty')} className="cursor-pointer">
                        <EmptyState
                          icon={Package}
                          title={search || statusFilter !== 'all' ? 'No results found' : 'No orders yet'}
                          description={search || statusFilter !== 'all' ? 'Try adjusting your search or filters' : 'Orders will appear here once placed.'}
                          action={(search || statusFilter !== 'all') &&
                            <Button size="sm" variant="outline" leftIcon={X} onClick={() => { setSearch(''); setStatusFilter('all') }}>Clear filters</Button>
                          }
                        />
                      </td>
                    </tr>
                  ) : paginated.map(order => (
                    <tr
                      key={order.id}
                      onClick={e => { if (!e.target.closest('input,button,select')) setSel(s => s === 'table-row' ? null : 'table-row') }}
                      className={cn(
                        'hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer group/row',
                        selected.includes(order.id) && 'bg-primary-50/30 dark:bg-primary-950/10',
                        sel === 'table-row' && 'ring-1 ring-inset ring-primary-300 dark:ring-primary-800'
                      )}
                    >
                      <td className="px-5 py-3.5 w-10">
                        <input type="checkbox" checked={selected.includes(order.id)} onChange={() => toggleOne(order.id)}
                          className="rounded border-gray-300 dark:border-gray-600 text-primary-600 focus:ring-primary-500" />
                      </td>
                      <td className="px-4 py-3.5 text-sm font-mono font-semibold text-primary-600 dark:text-primary-400 whitespace-nowrap">{order.id}</td>
                      <td className="px-4 py-3.5">
                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200 whitespace-nowrap">{order.customer}</p>
                        <p className="text-xs text-gray-400">{order.email}</p>
                      </td>
                      <td className="px-4 py-3.5 text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">{order.product}</td>
                      <td className="px-4 py-3.5 text-sm font-semibold text-gray-800 dark:text-gray-200 whitespace-nowrap">{formatCurrency(order.amount)}</td>
                      {/* Status cell — click to show StatusBadge code */}
                      <td
                        className="px-4 py-3.5 cursor-pointer"
                        onClick={e => { e.stopPropagation(); setSel(s => s === 'cell-status' ? null : 'cell-status') }}
                        title="Click to view StatusBadge code"
                      >
                        <StatusBadge status={order.status} />
                      </td>
                      <td className="px-4 py-3.5 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">{formatDate(order.date)}</td>
                      {/* Actions cell — click to show dropdown code */}
                      <td className="px-4 py-3.5" onClick={e => e.stopPropagation()}>
                        <div className="flex items-center gap-1">
                          <Dropdown
                            trigger={<button className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><MoreHorizontal size={15} /></button>}
                            align="right"
                            items={[
                              { icon: Eye,   label: 'View',   onClick: () => toast.info(`Viewing ${order.id}`) },
                              { icon: Edit2, label: 'Edit',   onClick: () => toast.info(`Editing ${order.id}`) },
                              { type: 'divider' },
                              { icon: Trash2, label: 'Delete', danger: true, onClick: () => toast.error(`Deleted ${order.id}`) },
                            ]}
                          />
                          <button
                            onClick={() => setSel(s => s === 'cell-actions' ? null : 'cell-actions')}
                            title="View actions code"
                            className="opacity-0 group-hover/row:opacity-100 text-[9px] font-semibold bg-primary-600 text-white px-1 py-0.5 rounded transition-opacity"
                          >
                            &lt;/&gt;
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Pagination footer */}
          <div
            onClick={() => setSel(s => s === 'pagination' ? null : 'pagination')}
            className={cn(
              'flex items-center justify-between px-5 py-4 border-t border-gray-100 dark:border-gray-700 cursor-pointer transition-all group/pg',
              sel === 'pagination'
                ? 'bg-primary-50/40 dark:bg-primary-950/20 ring-2 ring-inset ring-primary-400'
                : 'hover:bg-gray-50/60 dark:hover:bg-gray-800/40'
            )}
          >
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400" onClick={e => e.stopPropagation()}>
              <span>Rows per page:</span>
              <select value={perPage} onChange={e => { setPerPage(+e.target.value); setPage(1) }}
                className="h-7 px-2 text-xs rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-1 focus:ring-primary-500">
                {[5, 10, 20, 50].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div onClick={e => e.stopPropagation()}>
              <Pagination page={page} total={filtered.length} perPage={perPage} onChange={setPage} />
            </div>
            <span className="absolute right-3 bottom-2 hidden group-hover/pg:flex text-[9px] font-semibold bg-primary-600 text-white px-1.5 py-0.5 rounded pointer-events-none z-10">
              &lt;/&gt; pagination
            </span>
          </div>
        </Card>

        {/* Code panel */}
        {sel && SNIPPETS[sel] && (
          <div className="w-72 xl:w-[380px] shrink-0 sticky top-20">
            <CodePanel id={sel} onClose={() => setSel(null)} />
          </div>
        )}
      </div>
    </div>
  )
}
