import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  UserPlus, Search, Filter, Download, Upload, Trash2, Edit2, Eye,
  MoreHorizontal, ChevronUp, ChevronDown, RefreshCw, Shield, Ban
} from 'lucide-react'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Badge, { StatusBadge } from '../../components/ui/Badge'
import Avatar from '../../components/ui/Avatar'
import Pagination from '../../components/ui/Pagination'
import Breadcrumb from '../../components/ui/Breadcrumb'
import { ConfirmModal } from '../../components/ui/Modal'
import Dropdown from '../../components/ui/Dropdown'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../utils/cn'

const USERS = Array.from({ length: 48 }, (_, i) => ({
  id: i + 1,
  name: ['Emma Wilson', 'James Liu', 'Sofia Chen', 'Noah Davis', 'Lily Zhang', 'Max Brown', 'Aria Park', 'Leo Kim', 'Zoe Wang', 'Sam Taylor'][i % 10],
  email: `user${i + 1}@example.com`,
  role: ['Admin', 'Editor', 'Viewer', 'Manager', 'Developer'][i % 5],
  status: ['active', 'active', 'active', 'inactive', 'pending', 'banned'][i % 6],
  plan: ['Pro', 'Free', 'Enterprise', 'Starter'][i % 4],
  joined: `Aug ${(i % 28) + 1}, 2025`,
  lastSeen: ['Just now', '5 min ago', '1h ago', '2h ago', 'Yesterday', '3 days ago'][i % 6],
}))

const COLUMNS = [
  { key: 'name',    label: 'User',    sortable: true },
  { key: 'role',    label: 'Role',    sortable: true },
  { key: 'status',  label: 'Status',  sortable: true },
  { key: 'plan',    label: 'Plan',    sortable: false },
  { key: 'joined',  label: 'Joined',  sortable: true },
  { key: 'lastSeen',label: 'Last Seen', sortable: false },
  { key: 'actions', label: 'Actions', sortable: false },
]

export default function UserList() {
  const toast = useToast()
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState('name')
  const [sortDir, setSortDir] = useState('asc')
  const [selected, setSelected] = useState([])
  const [page, setPage] = useState(1)
  const [perPage] = useState(10)
  const [statusFilter, setStatusFilter] = useState('all')
  const [roleFilter, setRoleFilter] = useState('all')
  const [deleteModal, setDeleteModal] = useState(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const filtered = useMemo(() => {
    let data = [...USERS]
    if (search) data = data.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
    if (statusFilter !== 'all') data = data.filter(u => u.status === statusFilter)
    if (roleFilter !== 'all') data = data.filter(u => u.role === roleFilter)
    data.sort((a, b) => {
      const av = a[sortKey] || ''; const bv = b[sortKey] || ''
      return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av)
    })
    return data
  }, [search, sortKey, sortDir, statusFilter, roleFilter])

  const paginated = filtered.slice((page - 1) * perPage, page * perPage)
  const allSelected = paginated.length > 0 && paginated.every(u => selected.includes(u.id))

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('asc') }
  }

  const toggleAll = () => setSelected(allSelected ? selected.filter(id => !paginated.find(u => u.id === id)) : [...new Set([...selected, ...paginated.map(u => u.id)])])
  const toggleOne = (id) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])

  const handleDelete = async () => {
    setDeleteLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setDeleteLoading(false)
    setDeleteModal(null)
    toast.success(deleteModal === 'bulk' ? `${selected.length} users deleted` : 'User deleted successfully')
    setSelected([])
  }

  const SortIcon = ({ col }) => {
    if (!col.sortable) return null
    return (
      <span className="ml-1 inline-flex flex-col gap-0">
        <ChevronUp size={10} className={cn(sortKey === col.key && sortDir === 'asc' ? 'text-primary-600' : 'text-gray-300')} />
        <ChevronDown size={10} className={cn(sortKey === col.key && sortDir === 'desc' ? 'text-primary-600' : 'text-gray-300')} />
      </span>
    )
  }

  const roleColors = { Admin: 'primary', Editor: 'purple', Manager: 'info', Developer: 'success', Viewer: 'default' }
  const planColors = { Enterprise: 'primary', Pro: 'success', Starter: 'warning', Free: 'default' }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <Breadcrumb items={[{ label: 'Users', href: '/users' }]} />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">User Management</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{USERS.length} total users</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" leftIcon={Upload}>Import</Button>
          <Button variant="outline" size="sm" leftIcon={Download}>Export</Button>
          <Link to="/users/create"><Button size="sm" leftIcon={UserPlus}>Add User</Button></Link>
        </div>
      </div>

      <Card padding={false}>
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-5 py-4 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
                placeholder="Search users…"
                className="pl-9 pr-3 h-9 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 w-60" />
            </div>
            <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1) }}
              className="h-9 px-3 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="all">All Status</option>
              {['active','inactive','pending','banned'].map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
            </select>
            <select value={roleFilter} onChange={e => { setRoleFilter(e.target.value); setPage(1) }}
              className="h-9 px-3 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="all">All Roles</option>
              {['Admin','Editor','Manager','Developer','Viewer'].map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            {(search || statusFilter !== 'all' || roleFilter !== 'all') && (
              <button onClick={() => { setSearch(''); setStatusFilter('all'); setRoleFilter('all'); setPage(1) }}
                className="h-9 px-3 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center gap-1">
                <RefreshCw size={13} /> Clear
              </button>
            )}
          </div>
          {selected.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500 dark:text-gray-400">{selected.length} selected</span>
              <Button size="xs" variant="danger" leftIcon={Trash2} onClick={() => setDeleteModal('bulk')}>Delete</Button>
              <Button size="xs" variant="outline" leftIcon={Ban}>Suspend</Button>
            </div>
          )}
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
                {COLUMNS.map(col => (
                  <th key={col.key}
                    onClick={() => col.sortable && toggleSort(col.key)}
                    className={cn('px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide whitespace-nowrap',
                      col.sortable && 'cursor-pointer hover:text-gray-700 dark:hover:text-gray-200'
                    )}>
                    <span className="inline-flex items-center gap-0.5">{col.label}<SortIcon col={col} /></span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              {paginated.length === 0 ? (
                <tr><td colSpan={8} className="px-5 py-16 text-center">
                  <div className="space-y-3">
                    <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto">
                      <Search size={24} className="text-gray-400" />
                    </div>
                    <p className="font-medium text-gray-600 dark:text-gray-400">No users found</p>
                    <p className="text-sm text-gray-400">Try adjusting your search or filters</p>
                    <Button size="sm" variant="outline" onClick={() => { setSearch(''); setStatusFilter('all'); setRoleFilter('all') }}>Clear filters</Button>
                  </div>
                </td></tr>
              ) : paginated.map(user => (
                <tr key={user.id} className={cn('hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors', selected.includes(user.id) && 'bg-primary-50/30 dark:bg-primary-950/10')}>
                  <td className="px-5 py-3.5 w-10">
                    <input type="checkbox" checked={selected.includes(user.id)} onChange={() => toggleOne(user.id)}
                      className="rounded border-gray-300 dark:border-gray-600 text-primary-600 focus:ring-primary-500" />
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={user.name} size="sm" status={user.status === 'active' ? 'online' : undefined} />
                      <div>
                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{user.name}</p>
                        <p className="text-xs text-gray-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5"><Badge variant={roleColors[user.role] || 'default'} size="sm">{user.role}</Badge></td>
                  <td className="px-4 py-3.5"><StatusBadge status={user.status} /></td>
                  <td className="px-4 py-3.5"><Badge variant={planColors[user.plan] || 'default'} size="sm">{user.plan}</Badge></td>
                  <td className="px-4 py-3.5 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">{user.joined}</td>
                  <td className="px-4 py-3.5 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">{user.lastSeen}</td>
                  <td className="px-4 py-3.5">
                    <Dropdown
                      trigger={<button className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><MoreHorizontal size={15} /></button>}
                      align="right"
                      items={[
                        { icon: Eye, label: 'View profile', onClick: () => toast.info(`Viewing ${user.name}`) },
                        { icon: Edit2, label: 'Edit user',   onClick: () => toast.info(`Editing ${user.name}`) },
                        { icon: Shield, label: 'Manage roles', onClick: () => {} },
                        { type: 'divider' },
                        { icon: Trash2, label: 'Delete user', danger: true, onClick: () => setDeleteModal(user.id) },
                      ]}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-4 border-t border-gray-100 dark:border-gray-700">
          <Pagination page={page} total={filtered.length} perPage={perPage} onChange={setPage} />
        </div>
      </Card>

      <ConfirmModal
        open={!!deleteModal} onClose={() => setDeleteModal(null)} onConfirm={handleDelete}
        loading={deleteLoading} type="danger"
        title={deleteModal === 'bulk' ? `Delete ${selected.length} users?` : 'Delete user?'}
        message="This action cannot be undone. All associated data will be permanently removed."
        confirmText="Delete" cancelText="Cancel"
      />
    </div>
  )
}
