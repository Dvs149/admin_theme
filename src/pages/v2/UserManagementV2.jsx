import { useState, useMemo } from 'react'
import {
  UserPlus, Search, Download, Upload, Trash2, Edit2, Eye,
  ChevronUp, ChevronDown, RefreshCw, Shield, Ban, MoreHorizontal,
  Users, CheckCircle, Clock, XCircle, X, AlertTriangle
} from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../utils/cn'

// ── Data ─────────────────────────────────────────────────────────────────────
const USERS = Array.from({ length: 48 }, (_, i) => ({
  id: i + 1,
  name:     ['Emma Wilson','James Liu','Sofia Chen','Noah Davis','Lily Zhang','Max Brown','Aria Park','Leo Kim','Zoe Wang','Sam Taylor'][i % 10],
  email:    `user${i + 1}@example.com`,
  role:     ['Admin','Editor','Viewer','Manager','Developer'][i % 5],
  status:   ['active','active','active','inactive','pending','banned'][i % 6],
  plan:     ['Pro','Free','Enterprise','Starter'][i % 4],
  joined:   `Aug ${(i % 28) + 1}, 2025`,
  lastSeen: ['Just now','5 min ago','1h ago','2h ago','Yesterday','3 days ago'][i % 6],
}))

const AVATAR_COLORS = [
  ['#0060ff','#00b8ff'], ['#6d28d9','#a78bfa'], ['#0a9b7a','#00e5b0'],
  ['#b45309','#f59e0b'], ['#9d174d','#e879f9'], ['#0369a1','#38bdf8'],
]

const ROLE_CFG = {
  Admin:     { color: '#00c8ff', bg: 'rgba(0,200,255,.12)',  border: 'rgba(0,200,255,.3)'  },
  Editor:    { color: '#8b5cf6', bg: 'rgba(139,92,246,.12)', border: 'rgba(139,92,246,.3)' },
  Manager:   { color: '#00e5b0', bg: 'rgba(0,229,176,.12)',  border: 'rgba(0,229,176,.3)'  },
  Developer: { color: '#00e896', bg: 'rgba(0,232,150,.12)',  border: 'rgba(0,232,150,.3)'  },
  Viewer:    { color: '#6b9dbf', bg: 'rgba(107,157,191,.1)', border: 'rgba(107,157,191,.2)' },
}

const STATUS_CFG = {
  active:   { color: '#00e896', bg: 'rgba(0,232,150,.1)',  border: 'rgba(0,232,150,.25)',  dot: '#00e896', label: 'Active' },
  pending:  { color: '#f59e0b', bg: 'rgba(245,158,11,.1)', border: 'rgba(245,158,11,.25)', dot: '#f59e0b', label: 'Pending' },
  inactive: { color: '#6b9dbf', bg: 'rgba(107,157,191,.08)', border: 'rgba(107,157,191,.18)', dot: '#6b9dbf', label: 'Inactive' },
  banned:   { color: '#ff2d55', bg: 'rgba(255,45,85,.1)',  border: 'rgba(255,45,85,.25)',  dot: '#ff2d55', label: 'Banned' },
}

const PLAN_CFG = {
  Enterprise: { color: '#00c8ff', bg: 'rgba(0,200,255,.1)',  border: 'rgba(0,200,255,.25)'  },
  Pro:        { color: '#8b5cf6', bg: 'rgba(139,92,246,.1)', border: 'rgba(139,92,246,.25)' },
  Starter:    { color: '#f59e0b', bg: 'rgba(245,158,11,.1)', border: 'rgba(245,158,11,.25)' },
  Free:       { color: '#6b9dbf', bg: 'rgba(107,157,191,.08)', border: 'rgba(107,157,191,.18)' },
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function V2Avatar({ name, idx, online }) {
  const [from, to] = AVATAR_COLORS[idx % AVATAR_COLORS.length]
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
  return (
    <div className="relative shrink-0">
      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black text-white"
        style={{ background: `linear-gradient(135deg,${from},${to})`, boxShadow: `0 0 12px ${to}40` }}>
        {initials}
      </div>
      {online && (
        <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full border"
          style={{ background: '#00e896', borderColor: '#081528', boxShadow: '0 0 5px rgba(0,232,150,.9)' }} />
      )}
    </div>
  )
}

function RoleBadge({ role }) {
  const cfg = ROLE_CFG[role] || ROLE_CFG.Viewer
  return (
    <span className="text-[10px] font-black px-2 py-0.5 rounded-full tracking-wide"
      style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.border}` }}>
      {role}
    </span>
  )
}

function StatusPill({ status }) {
  const cfg = STATUS_CFG[status] || STATUS_CFG.inactive
  return (
    <span className="flex items-center gap-1.5 text-[10px] font-black px-2.5 py-0.5 rounded-full w-fit"
      style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.border}` }}>
      <span className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ background: cfg.dot, boxShadow: `0 0 5px ${cfg.dot}` }} />
      {cfg.label}
    </span>
  )
}

function PlanBadge({ plan }) {
  const cfg = PLAN_CFG[plan] || PLAN_CFG.Free
  return (
    <span className="text-[10px] font-black px-2 py-0.5 rounded-full tracking-wide"
      style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.border}` }}>
      {plan}
    </span>
  )
}

function RowActions({ user, onView, onEdit, onDelete }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative">
      <button onClick={() => setOpen(v => !v)}
        className="p-1.5 rounded-lg transition-all v2-btn-ghost">
        <MoreHorizontal size={15} style={{ color: '#4a7a9b' }} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-1 w-44 rounded-xl z-30 overflow-hidden py-1"
            style={{ background: '#0a1525', border: '1px solid rgba(0,140,220,.2)', boxShadow: '0 12px 40px rgba(0,0,0,.6)' }}>
            {[
              { icon: Eye,    label: 'View profile',  action: onView,   color: '#00c8ff' },
              { icon: Edit2,  label: 'Edit user',     action: onEdit,   color: '#8b5cf6' },
              { icon: Shield, label: 'Manage roles',  action: () => {}, color: '#00e5b0' },
            ].map(item => (
              <button key={item.label}
                onClick={() => { item.action(); setOpen(false) }}
                className="flex items-center gap-2.5 px-3 py-2 w-full text-xs font-semibold transition-all hover:bg-[rgba(0,80,180,.12)]"
                style={{ color: '#cde8f8' }}>
                <item.icon size={12} style={{ color: item.color }} />
                {item.label}
              </button>
            ))}
            <div className="mx-3 my-1 h-px" style={{ background: 'rgba(0,140,220,.1)' }} />
            <button onClick={() => { onDelete(); setOpen(false) }}
              className="flex items-center gap-2.5 px-3 py-2 w-full text-xs font-semibold transition-all hover:bg-[rgba(255,45,85,.08)]"
              style={{ color: '#ff2d55' }}>
              <Trash2 size={12} style={{ color: '#ff2d55' }} />
              Delete user
            </button>
          </div>
        </>
      )}
    </div>
  )
}

function ConfirmDeleteModal({ open, count, onClose, onConfirm, loading }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-sm v2-card v2-card-cyan p-6 v2-slide-up">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: 'rgba(255,45,85,.15)', border: '1px solid rgba(255,45,85,.3)' }}>
            <AlertTriangle size={18} style={{ color: '#ff2d55' }} />
          </div>
          <div>
            <h3 className="text-sm font-black text-white">
              {count > 1 ? `Delete ${count} users?` : 'Delete user?'}
            </h3>
            <p className="text-xs mt-0.5" style={{ color: '#4a7a9b' }}>
              This action cannot be undone.
            </p>
          </div>
        </div>
        <p className="text-xs mb-5" style={{ color: '#6b9dbf' }}>
          All associated data, sessions, and preferences will be permanently removed from the system.
        </p>
        <div className="flex gap-2">
          <button onClick={onClose} className="flex-1 py-2 rounded-xl text-xs font-bold v2-btn-ghost">
            Cancel
          </button>
          <button onClick={onConfirm} disabled={loading}
            className="flex-1 py-2 rounded-xl text-xs font-black text-white flex items-center justify-center gap-1.5 transition-all disabled:opacity-60"
            style={{ background: 'linear-gradient(135deg,#c0152d,#ff2d55)', border: '1px solid rgba(255,45,85,.4)', boxShadow: '0 4px 18px rgba(255,45,85,.3)' }}>
            {loading
              ? <><span className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />Deleting…</>
              : <><Trash2 size={12} />Delete</>}
          </button>
        </div>
      </div>
    </div>
  )
}

function V2Pagination({ page, total, perPage, onChange }) {
  const pages = Math.ceil(total / perPage)
  if (pages <= 1) return null
  const start = (page - 1) * perPage + 1
  const end = Math.min(page * perPage, total)

  return (
    <div className="flex items-center justify-between px-5 py-3.5" style={{ borderTop: '1px solid rgba(0,140,220,.1)' }}>
      <span className="text-xs" style={{ color: '#2c5472' }}>
        Showing <span className="font-bold" style={{ color: '#6b9dbf' }}>{start}–{end}</span> of{' '}
        <span className="font-bold" style={{ color: '#6b9dbf' }}>{total}</span> users
      </span>
      <div className="flex items-center gap-1">
        <button onClick={() => onChange(page - 1)} disabled={page === 1}
          className="w-7 h-7 rounded-lg text-xs font-bold v2-btn-ghost disabled:opacity-30 flex items-center justify-center">
          ‹
        </button>
        {Array.from({ length: Math.min(7, pages) }, (_, i) => {
          let p = i + 1
          if (pages > 7) {
            if (page <= 4) p = i + 1
            else if (page >= pages - 3) p = pages - 6 + i
            else p = page - 3 + i
          }
          return (
            <button key={p} onClick={() => onChange(p)}
              className="w-7 h-7 rounded-lg text-xs font-bold transition-all"
              style={p === page
                ? { background: 'rgba(0,200,255,.18)', color: '#00c8ff', border: '1px solid rgba(0,200,255,.35)' }
                : { color: '#4a7a9b' }}>
              {p}
            </button>
          )
        })}
        <button onClick={() => onChange(page + 1)} disabled={page === pages}
          className="w-7 h-7 rounded-lg text-xs font-bold v2-btn-ghost disabled:opacity-30 flex items-center justify-center">
          ›
        </button>
      </div>
    </div>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────
const COLS = [
  { key: 'name',     label: 'USER',     sortable: true },
  { key: 'role',     label: 'ROLE',     sortable: true },
  { key: 'status',   label: 'STATUS',   sortable: true },
  { key: 'plan',     label: 'PLAN',     sortable: false },
  { key: 'joined',   label: 'JOINED',   sortable: true },
  { key: 'lastSeen', label: 'LAST SEEN',sortable: false },
  { key: 'actions',  label: '',         sortable: false },
]

export default function UserManagementV2() {
  const toast = useToast()
  const [search, setSearch]             = useState('')
  const [sortKey, setSortKey]           = useState('name')
  const [sortDir, setSortDir]           = useState('asc')
  const [selected, setSelected]         = useState([])
  const [page, setPage]                 = useState(1)
  const [perPage]                       = useState(10)
  const [statusFilter, setStatusFilter] = useState('all')
  const [roleFilter, setRoleFilter]     = useState('all')
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting]         = useState(false)

  const filtered = useMemo(() => {
    let d = [...USERS]
    if (search) d = d.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
    if (statusFilter !== 'all') d = d.filter(u => u.status === statusFilter)
    if (roleFilter !== 'all') d = d.filter(u => u.role === roleFilter)
    d.sort((a, b) => {
      const av = a[sortKey] || ''; const bv = b[sortKey] || ''
      return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av)
    })
    return d
  }, [search, sortKey, sortDir, statusFilter, roleFilter])

  const paginated  = filtered.slice((page - 1) * perPage, page * perPage)
  const allSelected = paginated.length > 0 && paginated.every(u => selected.includes(u.id))

  function toggleSort(key) {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('asc') }
  }
  const toggleAll = () => setSelected(allSelected
    ? selected.filter(id => !paginated.find(u => u.id === id))
    : [...new Set([...selected, ...paginated.map(u => u.id)])])
  const toggleOne = id => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])

  async function handleDelete() {
    setDeleting(true)
    await new Promise(r => setTimeout(r, 900))
    setDeleting(false)
    setDeleteTarget(null)
    const msg = deleteTarget === 'bulk' ? `${selected.length} users deleted` : 'User deleted successfully'
    toast.success(msg)
    if (deleteTarget === 'bulk') setSelected([])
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

  const statsData = [
    { label: 'Total Users',  value: USERS.length,                               color: '#00c8ff', icon: Users },
    { label: 'Active',       value: USERS.filter(u => u.status === 'active').length,   color: '#00e896', icon: CheckCircle },
    { label: 'Pending',      value: USERS.filter(u => u.status === 'pending').length,  color: '#f59e0b', icon: Clock },
    { label: 'Banned',       value: USERS.filter(u => u.status === 'banned').length,   color: '#ff2d55', icon: XCircle },
  ]

  const hasFilter = search || statusFilter !== 'all' || roleFilter !== 'all'

  return (
    <div className="p-5 space-y-4 v2-fade-in">

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <div className="text-[9px] font-black tracking-[.2em] mb-1" style={{ color: '#2c5472' }}>MANAGEMENT</div>
          <h1 className="text-2xl font-black text-white">User Management</h1>
          <p className="text-sm mt-0.5" style={{ color: '#4a7a9b' }}>{USERS.length} total users in the system</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold v2-btn-ghost">
            <Upload size={13} /> Import
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold v2-btn-ghost">
            <Download size={13} /> Export
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold v2-btn">
            <UserPlus size={13} /> Add User
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {statsData.map(s => (
          <div key={s.label} className="v2-card p-4 flex items-center gap-3" style={{ borderColor: `${s.color}22` }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: `${s.color}18`, border: `1px solid ${s.color}30` }}>
              <s.icon size={18} style={{ color: s.color, filter: `drop-shadow(0 0 5px ${s.color})` }} />
            </div>
            <div>
              <div className="text-2xl font-black font-mono text-white"
                style={{ textShadow: `0 0 16px ${s.color}40` }}>{s.value}</div>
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
            {/* Search */}
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#2c5472' }} />
              <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
                placeholder="Search users…"
                className="pl-9 pr-3 h-9 text-sm w-56 v2-input" />
            </div>
            {/* Status filter */}
            <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1) }}
              className="h-9 px-3 text-xs rounded-xl v2-input pr-8 appearance-none">
              <option value="all">All Status</option>
              {['active','inactive','pending','banned'].map(s => (
                <option key={s} value={s} className="capitalize">{s.charAt(0).toUpperCase() + s.slice(1)}</option>
              ))}
            </select>
            {/* Role filter */}
            <select value={roleFilter} onChange={e => { setRoleFilter(e.target.value); setPage(1) }}
              className="h-9 px-3 text-xs rounded-xl v2-input pr-8 appearance-none">
              <option value="all">All Roles</option>
              {['Admin','Editor','Manager','Developer','Viewer'].map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
            {hasFilter && (
              <button onClick={() => { setSearch(''); setStatusFilter('all'); setRoleFilter('all'); setPage(1) }}
                className="h-9 px-3 flex items-center gap-1.5 text-xs font-semibold rounded-xl v2-btn-ghost">
                <RefreshCw size={12} /> Clear
              </button>
            )}
          </div>

          {/* Bulk actions */}
          {selected.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-black px-2.5 py-1 rounded-full"
                style={{ background: 'rgba(0,200,255,.12)', color: '#00c8ff', border: '1px solid rgba(0,200,255,.25)' }}>
                {selected.length} selected
              </span>
              <button onClick={() => setDeleteTarget('bulk')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
                style={{ background: 'rgba(255,45,85,.12)', color: '#ff2d55', border: '1px solid rgba(255,45,85,.25)' }}>
                <Trash2 size={12} /> Delete
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold v2-btn-ghost">
                <Ban size={12} /> Suspend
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
                  <input type="checkbox" checked={allSelected} onChange={toggleAll}
                    style={{ accentColor: '#00c8ff' }} className="rounded w-3.5 h-3.5 cursor-pointer" />
                </th>
                {COLS.map(col => (
                  <th key={col.key}
                    onClick={() => col.sortable && toggleSort(col.key)}
                    className={cn('px-4 py-3 text-left whitespace-nowrap select-none', col.sortable && 'cursor-pointer group')}
                    style={{ color: sortKey === col.key ? '#00c8ff' : '#2c5472' }}>
                    <span className="inline-flex items-center gap-0.5 text-[9px] font-black tracking-[.18em]">
                      {col.label}
                      <SortIcon col={col} />
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                        style={{ background: 'rgba(0,80,180,.1)', border: '1px solid rgba(0,140,220,.15)' }}>
                        <Search size={22} style={{ color: '#2c5472' }} />
                      </div>
                      <p className="font-bold text-white">No users found</p>
                      <p className="text-sm" style={{ color: '#4a7a9b' }}>Try adjusting your search or filters</p>
                      <button onClick={() => { setSearch(''); setStatusFilter('all'); setRoleFilter('all') }}
                        className="px-4 py-2 rounded-xl text-xs font-bold v2-btn-ghost">
                        Clear filters
                      </button>
                    </div>
                  </td>
                </tr>
              ) : paginated.map((user, ri) => (
                <tr key={user.id}
                  className="group transition-colors"
                  style={{
                    borderBottom: '1px solid rgba(0,80,150,.07)',
                    background: selected.includes(user.id)
                      ? 'rgba(0,200,255,.05)'
                      : ri % 2 === 0 ? 'transparent' : 'rgba(0,20,50,.2)',
                  }}
                  onMouseEnter={e => { if (!selected.includes(user.id)) e.currentTarget.style.background = 'rgba(0,80,180,.07)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = selected.includes(user.id) ? 'rgba(0,200,255,.05)' : ri % 2 === 0 ? 'transparent' : 'rgba(0,20,50,.2)' }}
                >
                  {/* Checkbox */}
                  <td className="px-5 py-3.5 w-10">
                    <input type="checkbox" checked={selected.includes(user.id)} onChange={() => toggleOne(user.id)}
                      style={{ accentColor: '#00c8ff' }} className="rounded w-3.5 h-3.5 cursor-pointer" />
                  </td>

                  {/* User */}
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <V2Avatar name={user.name} idx={user.id} online={user.status === 'active'} />
                      <div>
                        <p className="text-sm font-bold text-white leading-tight">{user.name}</p>
                        <p className="text-[10px] mt-0.5" style={{ color: '#4a7a9b' }}>{user.email}</p>
                      </div>
                    </div>
                  </td>

                  {/* Role */}
                  <td className="px-4 py-3.5"><RoleBadge role={user.role} /></td>

                  {/* Status */}
                  <td className="px-4 py-3.5"><StatusPill status={user.status} /></td>

                  {/* Plan */}
                  <td className="px-4 py-3.5"><PlanBadge plan={user.plan} /></td>

                  {/* Joined */}
                  <td className="px-4 py-3.5 text-xs whitespace-nowrap" style={{ color: '#6b9dbf' }}>{user.joined}</td>

                  {/* Last seen */}
                  <td className="px-4 py-3.5 text-xs whitespace-nowrap" style={{ color: '#4a7a9b' }}>{user.lastSeen}</td>

                  {/* Actions */}
                  <td className="px-4 py-3.5">
                    <RowActions
                      user={user}
                      onView={() => toast.info(`Viewing ${user.name}`)}
                      onEdit={() => toast.info(`Editing ${user.name}`)}
                      onDelete={() => setDeleteTarget(user.id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <V2Pagination page={page} total={filtered.length} perPage={perPage} onChange={setPage} />
      </div>

      {/* Delete confirm modal */}
      <ConfirmDeleteModal
        open={!!deleteTarget}
        count={deleteTarget === 'bulk' ? selected.length : 1}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </div>
  )
}
