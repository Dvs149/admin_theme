import { useState } from 'react'
import {
  Plus, Edit2, Trash2, Shield, Users, Check, X, ChevronDown, ChevronUp,
  Crown, Eye, Lock, Settings, Star, Zap, Copy, MoreHorizontal
} from 'lucide-react'
import Breadcrumb from '../../components/ui/Breadcrumb'
import Card, { CardHeader } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Modal, { ConfirmModal } from '../../components/ui/Modal'
import Input, { Textarea } from '../../components/ui/Input'
import Toggle from '../../components/ui/Toggle'
import Dropdown from '../../components/ui/Dropdown'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../utils/cn'

// ─── Permission definitions ────────────────────────────────────────────────
const PERMISSION_GROUPS = [
  {
    group: 'Dashboard',
    key: 'dashboard',
    icon: '📊',
    perms: [
      { key: 'dashboard.view',     label: 'View dashboard' },
      { key: 'dashboard.export',   label: 'Export reports' },
    ],
  },
  {
    group: 'Users',
    key: 'users',
    icon: '👤',
    perms: [
      { key: 'users.view',         label: 'View users' },
      { key: 'users.create',       label: 'Create users' },
      { key: 'users.edit',         label: 'Edit users' },
      { key: 'users.delete',       label: 'Delete users' },
      { key: 'users.manage_roles', label: 'Manage user roles' },
    ],
  },
  {
    group: 'Orders',
    key: 'orders',
    icon: '🛒',
    perms: [
      { key: 'orders.view',        label: 'View orders' },
      { key: 'orders.create',      label: 'Create orders' },
      { key: 'orders.edit',        label: 'Edit orders' },
      { key: 'orders.delete',      label: 'Delete orders' },
      { key: 'orders.refund',      label: 'Issue refunds' },
    ],
  },
  {
    group: 'Products',
    key: 'products',
    icon: '📦',
    perms: [
      { key: 'products.view',      label: 'View products' },
      { key: 'products.create',    label: 'Create products' },
      { key: 'products.edit',      label: 'Edit products' },
      { key: 'products.delete',    label: 'Delete products' },
    ],
  },
  {
    group: 'Analytics',
    key: 'analytics',
    icon: '📈',
    perms: [
      { key: 'analytics.view',     label: 'View analytics' },
      { key: 'analytics.export',   label: 'Export data' },
    ],
  },
  {
    group: 'Settings',
    key: 'settings',
    icon: '⚙️',
    perms: [
      { key: 'settings.view',      label: 'View settings' },
      { key: 'settings.edit',      label: 'Edit settings' },
      { key: 'settings.billing',   label: 'Manage billing' },
      { key: 'settings.api_keys',  label: 'Manage API keys' },
    ],
  },
  {
    group: 'Content',
    key: 'content',
    icon: '📝',
    perms: [
      { key: 'content.view',       label: 'View content' },
      { key: 'content.create',     label: 'Create content' },
      { key: 'content.edit',       label: 'Edit content' },
      { key: 'content.delete',     label: 'Delete content' },
      { key: 'content.publish',    label: 'Publish content' },
    ],
  },
]

const ALL_PERMS = PERMISSION_GROUPS.flatMap(g => g.perms.map(p => p.key))

// ─── Initial roles ─────────────────────────────────────────────────────────
const INIT_ROLES = [
  {
    id: 1,
    name: 'Super Admin',
    description: 'Full unrestricted access to all features, settings, and data.',
    color: 'red',
    icon: Crown,
    users: 2,
    system: true,
    permissions: new Set(ALL_PERMS),
  },
  {
    id: 2,
    name: 'Admin',
    description: 'Manage users, orders, products, and most settings. Cannot delete system configs.',
    color: 'purple',
    icon: Shield,
    users: 5,
    system: false,
    permissions: new Set(ALL_PERMS.filter(p => !p.includes('settings.billing') && !p.includes('settings.api'))),
  },
  {
    id: 3,
    name: 'Manager',
    description: 'Oversee day-to-day operations. Manage orders, products, and view analytics.',
    color: 'blue',
    icon: Star,
    users: 11,
    system: false,
    permissions: new Set([
      'dashboard.view','dashboard.export',
      'users.view',
      'orders.view','orders.create','orders.edit','orders.refund',
      'products.view','products.create','products.edit',
      'analytics.view','analytics.export',
      'content.view','content.create','content.edit',
    ]),
  },
  {
    id: 4,
    name: 'Editor',
    description: 'Create and manage content, view orders and users. No delete or billing access.',
    color: 'green',
    icon: Zap,
    users: 18,
    system: false,
    permissions: new Set([
      'dashboard.view',
      'users.view',
      'orders.view',
      'products.view','products.edit',
      'content.view','content.create','content.edit','content.publish',
    ]),
  },
  {
    id: 5,
    name: 'Support',
    description: 'Handle customer support. View users, orders, and issue refunds.',
    color: 'orange',
    icon: Users,
    users: 24,
    system: false,
    permissions: new Set([
      'dashboard.view',
      'users.view',
      'orders.view','orders.edit','orders.refund',
      'products.view',
      'analytics.view',
      'content.view',
    ]),
  },
  {
    id: 6,
    name: 'Viewer',
    description: 'Read-only access to dashboard, orders, and analytics. No edits allowed.',
    color: 'gray',
    icon: Eye,
    users: 8,
    system: false,
    permissions: new Set([
      'dashboard.view',
      'users.view',
      'orders.view',
      'products.view',
      'analytics.view',
      'content.view',
    ]),
  },
]

const COLORS = {
  red:    { bg: 'bg-red-100 dark:bg-red-900/40',     icon: 'text-red-600 dark:text-red-400',     badge: 'bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800',    dot: 'bg-red-500' },
  purple: { bg: 'bg-violet-100 dark:bg-violet-900/40', icon: 'text-violet-600 dark:text-violet-400', badge: 'bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800', dot: 'bg-violet-500' },
  blue:   { bg: 'bg-blue-100 dark:bg-blue-900/40',   icon: 'text-blue-600 dark:text-blue-400',   badge: 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800',   dot: 'bg-blue-500' },
  green:  { bg: 'bg-green-100 dark:bg-green-900/40', icon: 'text-green-600 dark:text-green-400', badge: 'bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800', dot: 'bg-green-500' },
  orange: { bg: 'bg-orange-100 dark:bg-orange-900/40', icon: 'text-orange-600 dark:text-orange-400', badge: 'bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800', dot: 'bg-orange-500' },
  gray:   { bg: 'bg-gray-100 dark:bg-gray-700',      icon: 'text-gray-600 dark:text-gray-400',   badge: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700',   dot: 'bg-gray-400' },
}

const COLOR_OPTS = Object.keys(COLORS)

// ─── Perm checkbox ─────────────────────────────────────────────────────────
function PermCheck({ checked, onChange, disabled }) {
  return (
    <button
      onClick={!disabled ? onChange : undefined}
      disabled={disabled}
      className={cn(
        'w-5 h-5 rounded flex items-center justify-center border transition-colors',
        disabled && 'opacity-40 cursor-not-allowed',
        checked
          ? 'bg-primary-600 border-primary-600'
          : 'border-gray-300 dark:border-gray-600 hover:border-primary-400 bg-white dark:bg-gray-800'
      )}
    >
      {checked && <Check size={11} className="text-white" strokeWidth={3} />}
    </button>
  )
}

// ─── Role card ─────────────────────────────────────────────────────────────
function RoleCard({ role, onEdit, onDelete, onDuplicate, onSelect, selected }) {
  const c = COLORS[role.color]
  const RoleIcon = role.icon
  const permCount = role.permissions.size

  return (
    <div
      onClick={() => onSelect(role)}
      className={cn(
        'card p-4 cursor-pointer transition-all hover:shadow-elevated',
        selected?.id === role.id && 'ring-2 ring-primary-500 ring-offset-2 dark:ring-offset-gray-900'
      )}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', c.bg)}>
            <RoleIcon size={18} className={c.icon} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="font-semibold text-sm text-gray-900 dark:text-gray-100">{role.name}</p>
              {role.system && (
                <span className="text-[10px] font-bold bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-1.5 py-0.5 rounded">
                  SYSTEM
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className={cn('text-[11px] px-2 py-0.5 rounded-full font-medium', c.badge)}>
                {permCount} permissions
              </span>
            </div>
          </div>
        </div>
        <Dropdown
          trigger={
            <button
              onClick={e => e.stopPropagation()}
              className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <MoreHorizontal size={14} />
            </button>
          }
          align="right"
          items={[
            { icon: Edit2, label: 'Edit role', onClick: (e) => { e?.stopPropagation?.(); onEdit(role) } },
            { icon: Copy, label: 'Duplicate', onClick: (e) => { e?.stopPropagation?.(); onDuplicate(role) } },
            { type: 'divider' },
            { icon: Trash2, label: 'Delete role', danger: true, disabled: role.system, onClick: (e) => { e?.stopPropagation?.(); onDelete(role) } },
          ]}
        />
      </div>

      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-3">{role.description}</p>

      <div className="flex items-center justify-between text-xs text-gray-400">
        <div className="flex items-center gap-1.5">
          <Users size={12} />
          <span>{role.users} user{role.users !== 1 ? 's' : ''}</span>
        </div>
        <div className="flex gap-1">
          {PERMISSION_GROUPS.slice(0, 5).map(g => {
            const groupPerms = g.perms.map(p => p.key)
            const has = groupPerms.some(pk => role.permissions.has(pk))
            return (
              <div key={g.key} title={g.group} className={cn(
                'w-4 h-4 rounded flex items-center justify-center text-[9px]',
                has ? 'bg-primary-100 dark:bg-primary-900/40' : 'bg-gray-100 dark:bg-gray-700'
              )}>
                {g.icon}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// ─── Permission matrix for selected role ───────────────────────────────────
function PermMatrix({ role, editable, onChange }) {
  const [collapsed, setCollapsed] = useState({})

  const toggleGroup = (key) => setCollapsed(c => ({ ...c, [key]: !c[key] }))
  const togglePerm = (permKey) => {
    if (!editable) return
    const next = new Set(role.permissions)
    next.has(permKey) ? next.delete(permKey) : next.add(permKey)
    onChange(next)
  }
  const toggleGroupAll = (group) => {
    if (!editable) return
    const keys = group.perms.map(p => p.key)
    const allOn = keys.every(k => role.permissions.has(k))
    const next = new Set(role.permissions)
    keys.forEach(k => allOn ? next.delete(k) : next.add(k))
    onChange(next)
  }

  return (
    <div className="space-y-2">
      {PERMISSION_GROUPS.map(group => {
        const keys = group.perms.map(p => p.key)
        const allOn = keys.every(k => role.permissions.has(k))
        const someOn = keys.some(k => role.permissions.has(k))
        const isOpen = !collapsed[group.key]

        return (
          <div key={group.key} className="border border-gray-100 dark:border-gray-700 rounded-xl overflow-hidden">
            <div
              onClick={() => toggleGroup(group.key)}
              className="flex items-center justify-between px-4 py-2.5 bg-gray-50 dark:bg-gray-800/60 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors select-none"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-sm">{group.icon}</span>
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">{group.group}</p>
                <span className="text-xs text-gray-400">
                  {keys.filter(k => role.permissions.has(k)).length}/{keys.length}
                </span>
              </div>
              <div className="flex items-center gap-3">
                {editable && (
                  <button
                    onClick={e => { e.stopPropagation(); toggleGroupAll(group) }}
                    className={cn(
                      'text-xs font-medium px-2 py-0.5 rounded-full transition-colors',
                      allOn
                        ? 'text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30'
                        : 'text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-950/30'
                    )}
                  >
                    {allOn ? 'Revoke all' : 'Grant all'}
                  </button>
                )}
                {isOpen ? <ChevronUp size={14} className="text-gray-400" /> : <ChevronDown size={14} className="text-gray-400" />}
              </div>
            </div>

            {isOpen && (
              <div className="divide-y divide-gray-50 dark:divide-gray-800">
                {group.perms.map(perm => (
                  <div key={perm.key} className="flex items-center justify-between px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        'w-1.5 h-1.5 rounded-full',
                        role.permissions.has(perm.key) ? 'bg-green-500' : 'bg-gray-200 dark:bg-gray-600'
                      )} />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{perm.label}</span>
                    </div>
                    <PermCheck
                      checked={role.permissions.has(perm.key)}
                      onChange={() => togglePerm(perm.key)}
                      disabled={!editable || role.system}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

// ─── Role modal (create / edit) ────────────────────────────────────────────
function RoleModal({ open, onClose, initial, onSave }) {
  const [name, setName] = useState(initial?.name || '')
  const [desc, setDesc] = useState(initial?.description || '')
  const [color, setColor] = useState(initial?.color || 'blue')
  const [perms, setPerms] = useState(initial?.permissions ? new Set(initial.permissions) : new Set())

  const isEdit = !!initial?.id

  const handleSave = () => {
    if (!name.trim()) return
    onSave({ name: name.trim(), description: desc.trim(), color, permissions: perms })
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? `Edit Role — ${initial.name}` : 'Create New Role'}
      size="lg"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} disabled={!name.trim()}>
            {isEdit ? 'Save changes' : 'Create role'}
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Role name"
            required
            placeholder="e.g. Moderator"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Color</label>
            <div className="flex gap-2 flex-wrap">
              {COLOR_OPTS.map(c => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={cn(
                    'w-8 h-8 rounded-full border-2 transition-all',
                    COLORS[c].dot,
                    color === c ? 'border-gray-900 dark:border-white scale-110' : 'border-transparent'
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        <Textarea
          label="Description"
          placeholder="Describe what this role can do…"
          value={desc}
          onChange={e => setDesc(e.target.value)}
          rows={2}
        />

        <div>
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Permissions</p>
          <PermMatrix
            role={{ permissions: perms }}
            editable={true}
            onChange={setPerms}
          />
        </div>
      </div>
    </Modal>
  )
}

// ─── Main page ─────────────────────────────────────────────────────────────
export default function UserRoles() {
  const toast = useToast()
  const [roles, setRoles] = useState(() => INIT_ROLES.map(r => ({ ...r, permissions: new Set(r.permissions) })))
  const [selected, setSelected] = useState(INIT_ROLES[0])
  const [editRole, setEditRole] = useState(null)
  const [createOpen, setCreateOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const selectedFull = roles.find(r => r.id === selected?.id) || roles[0]

  const handleCreate = ({ name, description, color, permissions }) => {
    const newRole = {
      id: Date.now(),
      name, description, color,
      icon: Shield,
      users: 0,
      system: false,
      permissions,
    }
    setRoles(r => [...r, newRole])
    setSelected(newRole)
    toast.success(`Role "${name}" created`)
  }

  const handleEdit = ({ name, description, color, permissions }) => {
    setRoles(r => r.map(role =>
      role.id === editRole.id ? { ...role, name, description, color, permissions } : role
    ))
    setSelected(prev => prev?.id === editRole.id ? { ...prev, name, description, color, permissions } : prev)
    toast.success(`Role "${name}" updated`)
    setEditRole(null)
  }

  const handleDelete = () => {
    setRoles(r => r.filter(role => role.id !== deleteTarget.id))
    if (selected?.id === deleteTarget.id) setSelected(roles.find(r => r.id !== deleteTarget.id))
    toast.error(`Role "${deleteTarget.name}" deleted`)
    setDeleteTarget(null)
  }

  const handleDuplicate = (role) => {
    const dup = {
      ...role,
      id: Date.now(),
      name: `${role.name} (Copy)`,
      system: false,
      users: 0,
      permissions: new Set(role.permissions),
    }
    setRoles(r => [...r, dup])
    setSelected(dup)
    toast.success(`Duplicated "${role.name}"`)
  }

  const totalUsers = roles.reduce((s, r) => s + r.users, 0)

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Breadcrumb items={[{ label: 'Users', href: '/users' }, { label: 'Roles & Permissions' }]} />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">Roles & Permissions</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {roles.length} roles · {totalUsers} total users
          </p>
        </div>
        <Button leftIcon={Plus} onClick={() => setCreateOpen(true)}>Create Role</Button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Roles',    value: roles.length,                              sub: `${roles.filter(r => r.system).length} system` },
          { label: 'Total Users',   value: totalUsers,                                sub: 'across all roles' },
          { label: 'Permissions',   value: ALL_PERMS.length,                          sub: `${PERMISSION_GROUPS.length} modules` },
          { label: 'Custom Roles',  value: roles.filter(r => !r.system).length,       sub: 'user-defined' },
        ].map(s => (
          <div key={s.label} className="card py-3 px-4">
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{s.value}</p>
            <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mt-0.5">{s.label}</p>
            <p className="text-xs text-gray-400 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Roles list */}
        <div className="space-y-3">
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide px-1">
            All Roles
          </p>
          {roles.map(role => (
            <RoleCard
              key={role.id}
              role={role}
              selected={selectedFull}
              onSelect={setSelected}
              onEdit={setEditRole}
              onDelete={setDeleteTarget}
              onDuplicate={handleDuplicate}
            />
          ))}
        </div>

        {/* Permission detail */}
        <div className="xl:col-span-2 space-y-4">
          {selectedFull && (
            <>
              {/* Role detail header */}
              <div className="card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    {(() => {
                      const c = COLORS[selectedFull.color]
                      const RoleIcon = selectedFull.icon
                      return (
                        <div className={cn('w-14 h-14 rounded-2xl flex items-center justify-center', c.bg)}>
                          <RoleIcon size={24} className={c.icon} />
                        </div>
                      )
                    })()}
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">{selectedFull.name}</h2>
                        {selectedFull.system && (
                          <span className="text-xs font-bold bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded">
                            SYSTEM
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{selectedFull.description}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                        <span className="flex items-center gap-1"><Users size={12} /> {selectedFull.users} users</span>
                        <span className="flex items-center gap-1"><Lock size={12} /> {selectedFull.permissions.size} permissions</span>
                      </div>
                    </div>
                  </div>
                  {!selectedFull.system && (
                    <Button
                      size="sm"
                      variant="outline"
                      leftIcon={Edit2}
                      onClick={() => setEditRole(selectedFull)}
                    >
                      Edit
                    </Button>
                  )}
                </div>

                {/* Permission coverage bar */}
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1.5">
                    <span>Permission coverage</span>
                    <span className="font-medium">{Math.round((selectedFull.permissions.size / ALL_PERMS.length) * 100)}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary-500 rounded-full transition-all duration-500"
                      style={{ width: `${(selectedFull.permissions.size / ALL_PERMS.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Permission matrix */}
              <div className="card p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-gray-200">Permissions</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {selectedFull.system ? 'System roles cannot be modified' : 'Click to toggle individual permissions'}
                    </p>
                  </div>
                  <span className="text-xs bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300 px-2.5 py-1 rounded-full font-medium">
                    {selectedFull.permissions.size} / {ALL_PERMS.length} granted
                  </span>
                </div>
                <PermMatrix
                  role={selectedFull}
                  editable={!selectedFull.system}
                  onChange={(newPerms) => {
                    setRoles(rs => rs.map(r => r.id === selectedFull.id ? { ...r, permissions: newPerms } : r))
                  }}
                />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Create modal */}
      {createOpen && (
        <RoleModal
          open={createOpen}
          onClose={() => setCreateOpen(false)}
          onSave={handleCreate}
        />
      )}

      {/* Edit modal */}
      {editRole && (
        <RoleModal
          open={!!editRole}
          onClose={() => setEditRole(null)}
          initial={editRole}
          onSave={handleEdit}
        />
      )}

      {/* Delete confirm */}
      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        type="danger"
        title={`Delete "${deleteTarget?.name}"?`}
        message={`${deleteTarget?.users} user${deleteTarget?.users !== 1 ? 's' : ''} currently have this role. They will need to be reassigned.`}
        confirmText="Delete role"
      />
    </div>
  )
}
