import { useState } from 'react'
import {
  Plus, Trash2, Edit2, Eye, Download, Share2, Bell, Settings, Star, Heart,
  Copy, Check, X
} from 'lucide-react'
import Card, { CardHeader } from '../../components/ui/Card'
import Button, { IconButton } from '../../components/ui/Button'
import Badge, { StatusBadge } from '../../components/ui/Badge'
import Avatar, { AvatarGroup } from '../../components/ui/Avatar'
import Alert from '../../components/ui/Alert'
import Progress, { CircularProgress } from '../../components/ui/Progress'
import Tabs from '../../components/ui/Tabs'
import Accordion from '../../components/ui/Accordion'
import Tooltip from '../../components/ui/Tooltip'
import Modal, { ConfirmModal, Drawer } from '../../components/ui/Modal'
import Breadcrumb from '../../components/ui/Breadcrumb'
import Spinner from '../../components/ui/Spinner'
import Toggle from '../../components/ui/Toggle'
import { CardSkeleton, TableSkeleton } from '../../components/ui/Skeleton'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../utils/cn'

// ── Syntax highlighter ──────────────────────────────────────────────────────
function escHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function highlight(code) {
  const strings = []
  let s = escHtml(code)

  // stash strings so other passes can't corrupt them
  s = s.replace(/(&quot;[^&\n]*?&quot;)/g, (m) => {
    strings.push(m); return `\x00S${strings.length - 1}\x00`
  })

  s = s
    .replace(/(&lt;\/?[A-Z][A-Za-z0-9.]*)/g, '<span style="color:#61afef">$1</span>')
    .replace(/(&lt;\/?[a-z][a-z0-9-]*)/g, '<span style="color:#e06c75">$1</span>')
    .replace(/\b(import|from|export|default|function|const|let|var|return|true|false|null|undefined)\b/g,
      '<span style="color:#c678dd">$1</span>')
    .replace(/\b([a-z][a-zA-Z0-9]*)(?==(?!=))/g, '<span style="color:#d19a66">$1</span>')
    .replace(/(\/\/[^\n]*)/g, '<span style="color:#5c6370;font-style:italic">$1</span>')

  // restore strings
  s = s.replace(/\x00S(\d+)\x00/g, (_, i) =>
    `<span style="color:#98c379">${strings[+i]}</span>`)

  return s
}

// ── Code snippets ────────────────────────────────────────────────────────────
const SNIPPETS = {
  'btn-primary':   { label: 'Button — Primary',   code: `<Button variant="primary">Primary</Button>` },
  'btn-secondary': { label: 'Button — Secondary', code: `<Button variant="secondary">Secondary</Button>` },
  'btn-success':   { label: 'Button — Success',   code: `<Button variant="success">Success</Button>` },
  'btn-danger':    { label: 'Button — Danger',    code: `<Button variant="danger">Danger</Button>` },
  'btn-warning':   { label: 'Button — Warning',   code: `<Button variant="warning">Warning</Button>` },
  'btn-outline':   { label: 'Button — Outline',   code: `<Button variant="outline">Outline</Button>` },
  'btn-ghost':     { label: 'Button — Ghost',     code: `<Button variant="ghost">Ghost</Button>` },
  'btn-link':      { label: 'Button — Link',      code: `<Button variant="link">Link</Button>` },
  'btn-white':     { label: 'Button — White',     code: `<Button variant="white">White</Button>` },
  'btn-xs': { label: 'Button — XS', code: `<Button size="xs">XS</Button>` },
  'btn-sm': { label: 'Button — SM', code: `<Button size="sm">SM</Button>` },
  'btn-md': { label: 'Button — MD', code: `<Button size="md">MD</Button>` },
  'btn-lg': { label: 'Button — LG', code: `<Button size="lg">LG</Button>` },
  'btn-xl': { label: 'Button — XL', code: `<Button size="xl">XL</Button>` },
  'btn-loading':  { label: 'Button — Loading',    code: `<Button loading>Loading</Button>` },
  'btn-disabled': { label: 'Button — Disabled',   code: `<Button disabled>Disabled</Button>` },
  'btn-withicon': { label: 'Button — With Icon',  code: `import { Plus } from 'lucide-react'\n\n<Button leftIcon={Plus}>\n  With Icon\n</Button>` },
  'btn-download': { label: 'Button — Download',   code: `import { Download } from 'lucide-react'\n\n<Button rightIcon={Download} variant="outline">\n  Download\n</Button>` },
  'btn-featured': { label: 'Button — Featured',   code: `import { Star } from 'lucide-react'\n\n<Button leftIcon={Star} variant="warning" size="sm">\n  Featured\n</Button>` },
  'iconbtn-plus':     { label: 'IconButton — Plus',     code: `import { Plus } from 'lucide-react'\n\n<IconButton icon={Plus} variant="ghost" />` },
  'iconbtn-edit':     { label: 'IconButton — Edit',     code: `import { Edit2 } from 'lucide-react'\n\n<IconButton icon={Edit2} variant="ghost" />` },
  'iconbtn-trash':    { label: 'IconButton — Trash',    code: `import { Trash2 } from 'lucide-react'\n\n<IconButton icon={Trash2} variant="ghost" />` },
  'iconbtn-eye':      { label: 'IconButton — Eye',      code: `import { Eye } from 'lucide-react'\n\n<IconButton icon={Eye} variant="ghost" />` },
  'iconbtn-download': { label: 'IconButton — Download', code: `import { Download } from 'lucide-react'\n\n<IconButton icon={Download} variant="ghost" />` },
  'iconbtn-share':    { label: 'IconButton — Share',    code: `import { Share2 } from 'lucide-react'\n\n<IconButton icon={Share2} variant="ghost" />` },
  'iconbtn-bell':     { label: 'IconButton — Bell',     code: `import { Bell } from 'lucide-react'\n\n<IconButton icon={Bell} variant="ghost" />` },
  'iconbtn-settings': { label: 'IconButton — Settings', code: `import { Settings } from 'lucide-react'\n\n<IconButton icon={Settings} variant="ghost" />` },
  'iconbtn-star':     { label: 'IconButton — Star',     code: `import { Star } from 'lucide-react'\n\n<IconButton icon={Star} variant="ghost" />` },
  'iconbtn-heart':    { label: 'IconButton — Heart',    code: `import { Heart } from 'lucide-react'\n\n<IconButton icon={Heart} variant="ghost" />` },
  'iconbtn-primary':  { label: 'IconButton — Primary',  code: `import { Plus } from 'lucide-react'\n\n<IconButton\n  icon={Plus}\n  variant="primary"\n  size="sm"\n  className="rounded-full"\n/>` },
  'iconbtn-danger':   { label: 'IconButton — Danger',   code: `import { Trash2 } from 'lucide-react'\n\n<IconButton\n  icon={Trash2}\n  variant="ghost"\n  size="sm"\n  className="text-red-600 hover:bg-red-50"\n/>` },
  'badge-default':  { label: 'Badge — Default',  code: `<Badge variant="default">Default</Badge>` },
  'badge-primary':  { label: 'Badge — Primary',  code: `<Badge variant="primary">Primary</Badge>` },
  'badge-success':  { label: 'Badge — Success',  code: `<Badge variant="success">Success</Badge>` },
  'badge-danger':   { label: 'Badge — Danger',   code: `<Badge variant="danger">Danger</Badge>` },
  'badge-warning':  { label: 'Badge — Warning',  code: `<Badge variant="warning">Warning</Badge>` },
  'badge-info':     { label: 'Badge — Info',     code: `<Badge variant="info">Info</Badge>` },
  'badge-purple':   { label: 'Badge — Purple',   code: `<Badge variant="purple">Purple</Badge>` },
  'badge-pink':     { label: 'Badge — Pink',     code: `<Badge variant="pink">Pink</Badge>` },
  'badge-outline':  { label: 'Badge — Outline',  code: `<Badge variant="outline">Outline</Badge>` },
  'badge-dot-default': { label: 'Badge — Dot Default', code: `<Badge variant="default" dot>Default</Badge>` },
  'badge-dot-primary': { label: 'Badge — Dot Primary', code: `<Badge variant="primary" dot>Primary</Badge>` },
  'badge-dot-success': { label: 'Badge — Dot Success', code: `<Badge variant="success" dot>Success</Badge>` },
  'badge-dot-danger':  { label: 'Badge — Dot Danger',  code: `<Badge variant="danger" dot>Danger</Badge>` },
  'badge-dot-warning': { label: 'Badge — Dot Warning', code: `<Badge variant="warning" dot>Warning</Badge>` },
  'badge-dot-info':    { label: 'Badge — Dot Info',    code: `<Badge variant="info" dot>Info</Badge>` },
  'badge-sm': { label: 'Badge — Small',  code: `<Badge size="sm">Small</Badge>` },
  'badge-md': { label: 'Badge — Medium', code: `<Badge size="md" variant="primary">Medium</Badge>` },
  'badge-lg': { label: 'Badge — Large',  code: `<Badge size="lg" variant="success">Large</Badge>` },
  'status-active':     { label: 'StatusBadge — Active',     code: `<StatusBadge status="active" />` },
  'status-inactive':   { label: 'StatusBadge — Inactive',   code: `<StatusBadge status="inactive" />` },
  'status-pending':    { label: 'StatusBadge — Pending',    code: `<StatusBadge status="pending" />` },
  'status-banned':     { label: 'StatusBadge — Banned',     code: `<StatusBadge status="banned" />` },
  'status-verified':   { label: 'StatusBadge — Verified',   code: `<StatusBadge status="verified" />` },
  'status-draft':      { label: 'StatusBadge — Draft',      code: `<StatusBadge status="draft" />` },
  'status-published':  { label: 'StatusBadge — Published',  code: `<StatusBadge status="published" />` },
  'status-cancelled':  { label: 'StatusBadge — Cancelled',  code: `<StatusBadge status="cancelled" />` },
  'status-completed':  { label: 'StatusBadge — Completed',  code: `<StatusBadge status="completed" />` },
  'status-processing': { label: 'StatusBadge — Processing', code: `<StatusBadge status="processing" />` },
  'status-shipped':    { label: 'StatusBadge — Shipped',    code: `<StatusBadge status="shipped" />` },
  'card-basic':    { label: 'Card — Basic',    code: `<Card hover>\n  <CardHeader\n    title="Basic Card"\n    description="With hover effect"\n  />\n  <p className="text-sm text-gray-500">\n    This is a basic card component.\n  </p>\n</Card>` },
  'card-accent':   { label: 'Card — Accent',   code: `<Card className="border-l-4 border-l-primary-500">\n  <CardHeader\n    title="Accent Card"\n    description="Colored left border"\n  />\n</Card>` },
  'card-gradient': { label: 'Card — Gradient', code: `<Card className={\n  "bg-gradient-to-br from-primary-500\n  to-purple-600 border-0 text-white"\n}>\n  <h3 className="font-semibold text-lg">Gradient Card</h3>\n  <p className="text-sm opacity-80 mt-1">Beautiful gradient.</p>\n  <Button variant="white" size="sm" className="mt-4">\n    Learn more\n  </Button>\n</Card>` },
  'card-skeleton': { label: 'CardSkeleton',    code: `import { CardSkeleton } from '../../components/ui/Skeleton'\n\n<CardSkeleton />` },
  'card-empty':    { label: 'Card — Empty',    code: `<Card>\n  <div className="text-center py-4">\n    <div className="w-12 h-12 bg-gray-100 rounded-2xl\n      flex items-center justify-center mx-auto mb-3">\n      <Plus size={24} className="text-gray-400" />\n    </div>\n    <p className="font-medium text-sm">Add new item</p>\n    <p className="text-xs text-gray-400 mt-1">\n      Click to create a new entry\n    </p>\n  </div>\n</Card>` },
  'alert-info':    { label: 'Alert — Info',    code: `<Alert variant="info" title="Information">\n  This is an informational alert message.\n</Alert>` },
  'alert-success': { label: 'Alert — Success', code: `<Alert variant="success" title="Success">\n  Your changes have been saved successfully.\n</Alert>` },
  'alert-warning': { label: 'Alert — Warning', code: `<Alert variant="warning" title="Warning" onClose={() => {}}>\n  Please review before proceeding.\n</Alert>` },
  'alert-error':   { label: 'Alert — Error',   code: `<Alert variant="error" title="Error" onClose={() => {}}>\n  Something went wrong. Please try again.\n</Alert>` },
  'progress-primary': { label: 'Progress — Primary', code: `<Progress\n  value={72}\n  label="Storage used"\n  showValue\n  color="primary"\n/>` },
  'progress-warning': { label: 'Progress — Warning', code: `<Progress\n  value={45}\n  label="CPU Usage"\n  showValue\n  color="warning"\n/>` },
  'progress-success': { label: 'Progress — Success', code: `<Progress\n  value={28}\n  label="Memory"\n  showValue\n  color="success"\n  size="sm"\n/>` },
  'progress-danger':  { label: 'Progress — Danger',  code: `<Progress\n  value={90}\n  label="Bandwidth"\n  showValue\n  color="danger"\n  size="lg"\n/>` },
  'circular-sm': { label: 'CircularProgress — SM', code: `<CircularProgress value={72} color="primary">\n  <span className="text-xs font-bold">72%</span>\n</CircularProgress>` },
  'circular-md': { label: 'CircularProgress — MD', code: `<CircularProgress value={45} color="warning" size={100}>\n  <span className="text-sm font-bold">45%</span>\n</CircularProgress>` },
  'circular-lg': { label: 'CircularProgress — LG', code: `<CircularProgress\n  value={88}\n  color="success"\n  size={120}\n  strokeWidth={10}\n>\n  <div className="text-center">\n    <p className="text-lg font-bold">88%</p>\n    <p className="text-[10px] text-gray-400">Done</p>\n  </div>\n</CircularProgress>` },
  'spinner-xs':   { label: 'Spinner — XS',   code: `<Spinner size="xs" />` },
  'spinner-sm':   { label: 'Spinner — SM',   code: `<Spinner size="sm" />` },
  'spinner-md':   { label: 'Spinner — MD',   code: `<Spinner size="md" />` },
  'spinner-lg':   { label: 'Spinner — LG',   code: `<Spinner size="lg" />` },
  'spinner-xl':   { label: 'Spinner — XL',   code: `<Spinner size="xl" />` },
  'spinner-gray': { label: 'Spinner — Gray', code: `<Spinner size="md" color="gray" />` },
  'toast-success': { label: 'Toast — Success', code: `import { useToast } from '../../context/ToastContext'\n\nconst toast = useToast()\n\n<Button\n  size="sm"\n  variant="success"\n  onClick={() => toast.success('Action completed successfully!')}\n>\n  Success toast\n</Button>` },
  'toast-error':   { label: 'Toast — Error',   code: `import { useToast } from '../../context/ToastContext'\n\nconst toast = useToast()\n\n<Button\n  size="sm"\n  variant="danger"\n  onClick={() => toast.error('Something went wrong!', { title: 'Error' })}\n>\n  Error toast\n</Button>` },
  'toast-warning': { label: 'Toast — Warning', code: `import { useToast } from '../../context/ToastContext'\n\nconst toast = useToast()\n\n<Button\n  size="sm"\n  variant="warning"\n  onClick={() => toast.warning('Please check your input.', { title: 'Warning' })}\n>\n  Warning toast\n</Button>` },
  'toast-info':    { label: 'Toast — Info',    code: `import { useToast } from '../../context/ToastContext'\n\nconst toast = useToast()\n\n<Button\n  size="sm"\n  variant="secondary"\n  onClick={() => toast.info('System update available.', { title: 'Info' })}\n>\n  Info toast\n</Button>` },
  'modal':   { label: 'Modal',          code: `const [open, setOpen] = useState(false)\n\n<Button onClick={() => setOpen(true)}>Open Modal</Button>\n\n<Modal\n  open={open}\n  onClose={() => setOpen(false)}\n  title="Example Modal"\n  footer={\n    <>\n      <Button variant="outline" onClick={() => setOpen(false)}>\n        Cancel\n      </Button>\n      <Button onClick={() => setOpen(false)}>Save</Button>\n    </>\n  }\n>\n  <p className="text-sm text-gray-600">Modal body content here.</p>\n</Modal>` },
  'confirm': { label: 'ConfirmModal',   code: `const [open, setOpen] = useState(false)\n\n<Button variant="danger" onClick={() => setOpen(true)}>\n  Delete item\n</Button>\n\n<ConfirmModal\n  open={open}\n  onClose={() => setOpen(false)}\n  type="danger"\n  title="Delete this item?"\n  message="This action cannot be undone."\n  confirmText="Yes, delete"\n  onConfirm={() => setOpen(false)}\n/>` },
  'drawer':  { label: 'Drawer',         code: `const [open, setOpen] = useState(false)\n\n<Button variant="outline" onClick={() => setOpen(true)}>\n  Open Drawer\n</Button>\n\n<Drawer\n  open={open}\n  onClose={() => setOpen(false)}\n  title="Side Panel"\n>\n  <p className="text-sm text-gray-600">Drawer content here.</p>\n</Drawer>` },
  'avatar-xs':  { label: 'Avatar — XS',      code: `<Avatar name="Sarah Johnson" size="xs" />` },
  'avatar-sm':  { label: 'Avatar — SM',      code: `<Avatar name="Sarah Johnson" size="sm" />` },
  'avatar-md':  { label: 'Avatar — MD',      code: `<Avatar name="Sarah Johnson" size="md" />` },
  'avatar-lg':  { label: 'Avatar — LG',      code: `<Avatar name="Sarah Johnson" size="lg" />` },
  'avatar-xl':  { label: 'Avatar — XL',      code: `<Avatar name="Sarah Johnson" size="xl" />` },
  'avatar-2xl': { label: 'Avatar — 2XL',     code: `<Avatar name="Sarah Johnson" size="2xl" />` },
  'avatar-online':  { label: 'Avatar — Online',  code: `<Avatar name="Online User" size="md" status="online" />` },
  'avatar-away':    { label: 'Avatar — Away',    code: `<Avatar name="Away User" size="md" status="away" />` },
  'avatar-busy':    { label: 'Avatar — Busy',    code: `<Avatar name="Busy User" size="md" status="busy" />` },
  'avatar-offline': { label: 'Avatar — Offline', code: `<Avatar name="Offline User" size="md" status="offline" />` },
  'avatar-group':   { label: 'AvatarGroup',      code: `<AvatarGroup\n  users={[\n    { name: "Alice" },\n    { name: "Bob" },\n    { name: "Carol" },\n    { name: "Dave" },\n    { name: "Eve" },\n  ]}\n  max={4}\n  size="md"\n/>` },
  'accordion': { label: 'Accordion', code: `<Accordion\n  items={[\n    {\n      title: "What is AdminPanel?",\n      children: "A modern admin dashboard.",\n      defaultOpen: true,\n    },\n    {\n      title: "How do I customize?",\n      children: "Go to Settings → Theme.",\n    },\n    {\n      title: "Mobile-friendly?",\n      children: "Yes! Fully responsive.",\n      badge: "Yes",\n    },\n  ]}\n/>` },
  'table-skeleton': { label: 'TableSkeleton', code: `import { TableSkeleton } from '../../components/ui/Skeleton'\n\n<TableSkeleton rows={4} cols={5} />` },
  'tooltip-top':    { label: 'Tooltip — Top',    code: `<Tooltip content="Top tooltip" position="top">\n  <Button variant="outline" size="sm">top</Button>\n</Tooltip>` },
  'tooltip-bottom': { label: 'Tooltip — Bottom', code: `<Tooltip content="Bottom tooltip" position="bottom">\n  <Button variant="outline" size="sm">bottom</Button>\n</Tooltip>` },
  'tooltip-left':   { label: 'Tooltip — Left',   code: `<Tooltip content="Left tooltip" position="left">\n  <Button variant="outline" size="sm">left</Button>\n</Tooltip>` },
  'tooltip-right':  { label: 'Tooltip — Right',  code: `<Tooltip content="Right tooltip" position="right">\n  <Button variant="outline" size="sm">right</Button>\n</Tooltip>` },
  'tabs-line': { label: 'Tabs — Line', code: `<Tabs\n  variant="line"\n  tabs={[\n    {\n      key: "overview",\n      label: "Overview",\n      content: <p>Overview content</p>,\n    },\n    {\n      key: "analytics",\n      label: "Analytics",\n      count: 5,\n      content: <p>Analytics content</p>,\n    },\n  ]}\n/>` },
  'tabs-pill': { label: 'Tabs — Pill', code: `<Tabs\n  variant="pill"\n  tabs={[\n    { key: "active",   label: "Active",   content: null },\n    { key: "pending",  label: "Pending",  content: null },\n    { key: "archived", label: "Archived", content: null },\n  ]}\n/>` },
  'toggle-sm':       { label: 'Toggle — Small',    code: `const [on, setOn] = useState(true)\n\n<Toggle\n  checked={on}\n  onChange={setOn}\n  label="Small toggle"\n  size="sm"\n/>` },
  'toggle-md':       { label: 'Toggle — Medium',   code: `const [on, setOn] = useState(true)\n\n<Toggle\n  checked={on}\n  onChange={setOn}\n  label="Medium toggle"\n  description="Default size"\n  size="md"\n/>` },
  'toggle-lg':       { label: 'Toggle — Large',    code: `const [on, setOn] = useState(true)\n\n<Toggle\n  checked={on}\n  onChange={setOn}\n  label="Large toggle"\n  size="lg"\n/>` },
  'toggle-disabled': { label: 'Toggle — Disabled', code: `<Toggle\n  checked={false}\n  onChange={() => {}}\n  label="Disabled toggle"\n  disabled\n  size="md"\n/>` },
}

// ── Clickable component wrapper ───────────────────────────────────────────────
function W({ id, sel, onSel, children }) {
  const active = sel === id
  return (
    <div
      onClick={e => { e.stopPropagation(); onSel(active ? null : id) }}
      title="Click to view code"
      className={cn(
        'relative group cursor-pointer w-fit rounded-lg transition-all ring-offset-1',
        active
          ? 'ring-2 ring-primary-500 ring-offset-white dark:ring-offset-gray-900'
          : 'hover:ring-2 hover:ring-primary-300 dark:hover:ring-primary-700'
      )}
    >
      {children}
      <span className="absolute -top-2 -right-1 z-10 hidden group-hover:flex items-center gap-0.5 text-[9px] font-semibold bg-primary-600 text-white px-1.5 py-0.5 rounded pointer-events-none whitespace-nowrap">
        &lt;/&gt;
      </span>
    </div>
  )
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
      {/* title bar */}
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
          <button
            onClick={copy}
            className={cn(
              'flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg transition-all font-medium',
              copied ? 'bg-green-600 text-white' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
            )}
          >
            {copied ? <><Check size={11} /> Copied!</> : <><Copy size={11} /> Copy</>}
          </button>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-700 text-gray-400 transition-colors">
            <X size={14} />
          </button>
        </div>
      </div>
      {/* code */}
      <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto overflow-y-auto max-h-[72vh] text-[#abb2bf] scrollbar-thin">
        <code dangerouslySetInnerHTML={{ __html: highlight(snippet.code) }} />
      </pre>
    </div>
  )
}

// ── Main page ────────────────────────────────────────────────────────────────
export default function ComponentsPage() {
  const toast = useToast()
  const [modal, setModal] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [toggleSm, setToggleSm] = useState(true)
  const [toggleMd, setToggleMd] = useState(true)
  const [toggleLg, setToggleLg] = useState(true)
  const [activeTab, setActiveTab] = useState('buttons')
  const [sel, setSel] = useState(null)

  const tabs = [
    { key: 'buttons',  label: 'Buttons',        count: 9 },
    { key: 'badges',   label: 'Badges & Status', count: 12 },
    { key: 'cards',    label: 'Cards' },
    { key: 'feedback', label: 'Feedback' },
    { key: 'overlays', label: 'Modals & Drawers' },
    { key: 'data',     label: 'Data Display' },
    { key: 'misc',     label: 'Misc' },
  ]

  const Section = ({ title, children }) => (
    <div className="space-y-3">
      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{title}</h3>
      {children}
    </div>
  )

  const p = { sel, onSel: setSel } // shorthand props for W

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <Breadcrumb items={[{ label: 'Components' }]} />
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">Component Library</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Click any component to see its JSX code</p>
      </div>

      <div className="flex gap-4 items-start">
        {/* ── Demo panel ── */}
        <Card padding={false} className="flex-1 min-w-0">
          <div className="px-5 pt-4">
            <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl w-fit flex-wrap gap-y-1">
              {tabs.map(t => (
                <button key={t.key} onClick={() => { setActiveTab(t.key); setSel(null) }}
                  className={cn('px-3 py-1.5 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5',
                    activeTab === t.key
                      ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300')}>
                  {t.label}
                  {t.count && <span className="bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300 rounded-full px-1.5 text-[10px]">{t.count}</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="p-5 space-y-8">
            {/* BUTTONS */}
            {activeTab === 'buttons' && (
              <>
                <Section title="Button Variants">
                  <div className="flex flex-wrap gap-2">
                    {['primary','secondary','success','danger','warning','outline','ghost','link','white'].map(v => (
                      <W key={v} id={`btn-${v}`} {...p}>
                        <Button variant={v} size="md" className="capitalize">{v}</Button>
                      </W>
                    ))}
                  </div>
                </Section>
                <Section title="Button Sizes">
                  <div className="flex flex-wrap items-center gap-2">
                    {['xs','sm','md','lg','xl'].map(s => (
                      <W key={s} id={`btn-${s}`} {...p}>
                        <Button size={s} className="uppercase">{s}</Button>
                      </W>
                    ))}
                  </div>
                </Section>
                <Section title="Button States">
                  <div className="flex flex-wrap gap-2">
                    <W id="btn-loading"  {...p}><Button loading>Loading</Button></W>
                    <W id="btn-disabled" {...p}><Button disabled>Disabled</Button></W>
                    <W id="btn-withicon" {...p}><Button leftIcon={Plus}>With Icon</Button></W>
                    <W id="btn-download" {...p}><Button rightIcon={Download} variant="outline">Download</Button></W>
                    <W id="btn-featured" {...p}><Button leftIcon={Star} variant="warning" size="sm">Featured</Button></W>
                  </div>
                </Section>
                <Section title="Icon Buttons">
                  <div className="flex flex-wrap gap-2">
                    {[
                      [Plus, 'iconbtn-plus'], [Edit2, 'iconbtn-edit'], [Trash2, 'iconbtn-trash'],
                      [Eye, 'iconbtn-eye'], [Download, 'iconbtn-download'], [Share2, 'iconbtn-share'],
                      [Bell, 'iconbtn-bell'], [Settings, 'iconbtn-settings'], [Star, 'iconbtn-star'],
                      [Heart, 'iconbtn-heart'],
                    ].map(([Icon, id]) => (
                      <W key={id} id={id} {...p}><IconButton icon={Icon} variant="ghost" /></W>
                    ))}
                    <W id="iconbtn-primary" {...p}><IconButton icon={Plus} variant="primary" size="sm" className="rounded-full" /></W>
                    <W id="iconbtn-danger"  {...p}><IconButton icon={Trash2} variant="ghost" size="sm" className="text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30" /></W>
                  </div>
                </Section>
              </>
            )}

            {/* BADGES */}
            {activeTab === 'badges' && (
              <>
                <Section title="Badge Variants">
                  <div className="flex flex-wrap gap-2">
                    {['default','primary','success','danger','warning','info','purple','pink','outline'].map(v => (
                      <W key={v} id={`badge-${v}`} {...p}>
                        <Badge variant={v} className="capitalize">{v}</Badge>
                      </W>
                    ))}
                  </div>
                </Section>
                <Section title="With Dot Indicator">
                  <div className="flex flex-wrap gap-2">
                    {['default','primary','success','danger','warning','info'].map(v => (
                      <W key={v} id={`badge-dot-${v}`} {...p}>
                        <Badge variant={v} dot className="capitalize">{v}</Badge>
                      </W>
                    ))}
                  </div>
                </Section>
                <Section title="Badge Sizes">
                  <div className="flex flex-wrap items-center gap-2">
                    <W id="badge-sm" {...p}><Badge size="sm">Small</Badge></W>
                    <W id="badge-md" {...p}><Badge size="md" variant="primary">Medium</Badge></W>
                    <W id="badge-lg" {...p}><Badge size="lg" variant="success">Large</Badge></W>
                  </div>
                </Section>
                <Section title="Status Badges">
                  <div className="flex flex-wrap gap-2">
                    {['active','inactive','pending','banned','verified','draft','published','cancelled','completed','processing','shipped'].map(s => (
                      <W key={s} id={`status-${s}`} {...p}><StatusBadge status={s} /></W>
                    ))}
                  </div>
                </Section>
              </>
            )}

            {/* CARDS */}
            {activeTab === 'cards' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <W id="card-basic" {...p} className="w-full">
                  <Card hover>
                    <CardHeader title="Basic Card" description="With hover effect" />
                    <p className="text-sm text-gray-500 dark:text-gray-400">Basic card component with hover animation.</p>
                  </Card>
                </W>
                <W id="card-accent" {...p} className="w-full">
                  <Card className="border-l-4 border-l-primary-500">
                    <CardHeader title="Accent Card" description="With colored left border" />
                    <p className="text-sm text-gray-500 dark:text-gray-400">Primary colored left border for accent.</p>
                  </Card>
                </W>
                <W id="card-gradient" {...p} className="w-full">
                  <Card className="bg-gradient-to-br from-primary-500 to-purple-600 border-0 text-white">
                    <h3 className="font-semibold text-lg">Gradient Card</h3>
                    <p className="text-sm opacity-80 mt-1">Beautiful gradient background card.</p>
                    <Button variant="white" size="sm" className="mt-4">Learn more</Button>
                  </Card>
                </W>
                <W id="card-skeleton" {...p} className="w-full"><CardSkeleton /></W>
                <W id="card-skeleton" {...p} className="w-full"><CardSkeleton /></W>
                <W id="card-empty" {...p} className="w-full">
                  <Card>
                    <div className="text-center py-4">
                      <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-2xl flex items-center justify-center mx-auto mb-3">
                        <Plus size={24} className="text-gray-400" />
                      </div>
                      <p className="font-medium text-gray-700 dark:text-gray-300 text-sm">Add new item</p>
                      <p className="text-xs text-gray-400 mt-1">Click to create a new entry</p>
                    </div>
                  </Card>
                </W>
              </div>
            )}

            {/* FEEDBACK */}
            {activeTab === 'feedback' && (
              <div className="space-y-5">
                <Section title="Alerts">
                  <div className="space-y-3">
                    <W id="alert-info"    {...p} className="w-full"><Alert variant="info"    title="Information">This is an informational alert message.</Alert></W>
                    <W id="alert-success" {...p} className="w-full"><Alert variant="success" title="Success">Your changes have been saved successfully.</Alert></W>
                    <W id="alert-warning" {...p} className="w-full"><Alert variant="warning" title="Warning" onClose={() => {}}>Please review before proceeding.</Alert></W>
                    <W id="alert-error"   {...p} className="w-full"><Alert variant="error"   title="Error"   onClose={() => {}}>Something went wrong. Please try again.</Alert></W>
                  </div>
                </Section>
                <Section title="Progress Bars">
                  <div className="space-y-3 max-w-md">
                    <W id="progress-primary" {...p} className="w-full"><Progress value={72} label="Storage used" showValue color="primary" /></W>
                    <W id="progress-warning" {...p} className="w-full"><Progress value={45} label="CPU Usage"    showValue color="warning" /></W>
                    <W id="progress-success" {...p} className="w-full"><Progress value={28} label="Memory"       showValue color="success" size="sm" /></W>
                    <W id="progress-danger"  {...p} className="w-full"><Progress value={90} label="Bandwidth"    showValue color="danger"  size="lg" /></W>
                  </div>
                </Section>
                <Section title="Circular Progress">
                  <div className="flex flex-wrap gap-4">
                    <W id="circular-sm" {...p}><CircularProgress value={72} color="primary"><span className="text-xs font-bold">72%</span></CircularProgress></W>
                    <W id="circular-md" {...p}><CircularProgress value={45} color="warning" size={100}><span className="text-sm font-bold">45%</span></CircularProgress></W>
                    <W id="circular-lg" {...p}><CircularProgress value={88} color="success" size={120} strokeWidth={10}><div className="text-center"><p className="text-lg font-bold text-gray-900 dark:text-gray-100">88%</p><p className="text-[10px] text-gray-400">Done</p></div></CircularProgress></W>
                  </div>
                </Section>
                <Section title="Loaders">
                  <div className="flex flex-wrap items-center gap-4">
                    {['xs','sm','md','lg','xl'].map(s => (
                      <W key={s} id={`spinner-${s}`} {...p}><Spinner size={s} /></W>
                    ))}
                    <W id="spinner-gray" {...p}><Spinner size="md" color="gray" /></W>
                  </div>
                </Section>
                <Section title="Toasts">
                  <div className="flex flex-wrap gap-2">
                    <W id="toast-success" {...p}><Button size="sm" variant="success"   onClick={() => toast.success('Action completed successfully!')}>Success toast</Button></W>
                    <W id="toast-error"   {...p}><Button size="sm" variant="danger"    onClick={() => toast.error('Something went wrong!', { title: 'Error' })}>Error toast</Button></W>
                    <W id="toast-warning" {...p}><Button size="sm" variant="warning"   onClick={() => toast.warning('Please check your input.', { title: 'Warning' })}>Warning toast</Button></W>
                    <W id="toast-info"    {...p}><Button size="sm" variant="secondary" onClick={() => toast.info('System update available.', { title: 'Info' })}>Info toast</Button></W>
                  </div>
                </Section>
              </div>
            )}

            {/* OVERLAYS */}
            {activeTab === 'overlays' && (
              <Section title="Modals & Drawers">
                <div className="flex flex-wrap gap-3">
                  <W id="modal"   {...p}><Button onClick={() => setModal(true)}>Open Modal</Button></W>
                  <W id="confirm" {...p}><Button variant="danger" onClick={() => setConfirm(true)}>Confirm Dialog</Button></W>
                  <W id="drawer"  {...p}><Button variant="outline" onClick={() => setDrawer(true)}>Open Drawer</Button></W>
                </div>
                <Modal open={modal} onClose={() => setModal(false)} title="Example Modal"
                  footer={<><Button variant="outline" onClick={() => setModal(false)}>Cancel</Button><Button onClick={() => { setModal(false); toast.success('Saved!') }}>Save</Button></>}>
                  <div className="space-y-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Fully accessible modal with keyboard trap and overlay click to close.</p>
                    <Alert variant="info">Press <kbd className="text-xs bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded px-1.5 py-0.5">Esc</kbd> to close.</Alert>
                  </div>
                </Modal>
                <ConfirmModal open={confirm} onClose={() => setConfirm(false)} type="danger"
                  title="Delete this item?" message="This action cannot be undone."
                  confirmText="Yes, delete" cancelText="Cancel"
                  onConfirm={() => { setConfirm(false); toast.error('Item deleted') }} />
                <Drawer open={drawer} onClose={() => setDrawer(false)} title="Side Panel">
                  <div className="space-y-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Slide-in drawer panel. Perfect for filters and detail views.</p>
                    <Button className="w-full" onClick={() => setDrawer(false)}>Close drawer</Button>
                  </div>
                </Drawer>
              </Section>
            )}

            {/* DATA DISPLAY */}
            {activeTab === 'data' && (
              <div className="space-y-5">
                <Section title="Avatars">
                  <div className="flex flex-wrap items-center gap-3">
                    {['xs','sm','md','lg','xl','2xl'].map(s => (
                      <W key={s} id={`avatar-${s}`} {...p}><Avatar name="Sarah Johnson" size={s} /></W>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <W id="avatar-online"  {...p}><Avatar name="Online User"  size="md" status="online" /></W>
                    <W id="avatar-away"    {...p}><Avatar name="Away User"    size="md" status="away" /></W>
                    <W id="avatar-busy"    {...p}><Avatar name="Busy User"    size="md" status="busy" /></W>
                    <W id="avatar-offline" {...p}><Avatar name="Offline User" size="md" status="offline" /></W>
                  </div>
                  <W id="avatar-group" {...p}>
                    <AvatarGroup users={[...Array(7)].map((_, i) => ({ name: `User ${i}` }))} max={4} size="md" />
                  </W>
                </Section>
                <Section title="Accordion">
                  <div className="max-w-lg">
                    <W id="accordion" {...p} className="w-full">
                      <Accordion items={[
                        { title: 'What is AdminPanel?',           children: 'A modern enterprise admin dashboard.', defaultOpen: true },
                        { title: 'How do I customize the theme?', children: 'Navigate to Settings → Theme.' },
                        { title: 'Is it mobile-friendly?',        children: 'Yes! Fully responsive.', badge: 'Yes' },
                        { title: 'What charts library is used?',  children: 'We use Recharts for all charts.' },
                      ]} />
                    </W>
                  </div>
                </Section>
                <Section title="Table Skeleton">
                  <W id="table-skeleton" {...p} className="w-full"><TableSkeleton rows={4} cols={5} /></W>
                </Section>
              </div>
            )}

            {/* MISC */}
            {activeTab === 'misc' && (
              <div className="space-y-5">
                <Section title="Tooltips">
                  <div className="flex flex-wrap gap-4">
                    {['top','bottom','left','right'].map(pos => (
                      <W key={pos} id={`tooltip-${pos}`} {...p}>
                        <Tooltip content={`${pos} tooltip`} position={pos}>
                          <Button variant="outline" size="sm">{pos}</Button>
                        </Tooltip>
                      </W>
                    ))}
                  </div>
                </Section>
                <Section title="Tabs Variants">
                  <div className="space-y-6 max-w-lg">
                    <div>
                      <p className="text-xs text-gray-400 mb-2">Line variant</p>
                      <W id="tabs-line" {...p} className="w-full">
                        <Tabs variant="line" tabs={[
                          { key: 'a', label: 'Overview',  content: <p className="text-sm text-gray-600 dark:text-gray-400">Overview content.</p> },
                          { key: 'b', label: 'Analytics', count: 5, content: <p className="text-sm text-gray-600 dark:text-gray-400">Analytics content.</p> },
                          { key: 'c', label: 'Settings',  content: <p className="text-sm text-gray-600 dark:text-gray-400">Settings content.</p> },
                        ]} />
                      </W>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-2">Pill variant</p>
                      <W id="tabs-pill" {...p} className="w-full">
                        <Tabs variant="pill" tabs={[
                          { key: 'x', label: 'Active',   content: null },
                          { key: 'y', label: 'Pending',  content: null },
                          { key: 'z', label: 'Archived', content: null },
                        ]} />
                      </W>
                    </div>
                  </div>
                </Section>
                <Section title="Toggle Sizes">
                  <div className="space-y-3 max-w-sm">
                    <W id="toggle-sm"       {...p} className="w-full"><Toggle checked={toggleSm} onChange={setToggleSm} label="Small toggle"    size="sm" /></W>
                    <W id="toggle-md"       {...p} className="w-full"><Toggle checked={toggleMd} onChange={setToggleMd} label="Medium toggle"   description="Default size" size="md" /></W>
                    <W id="toggle-lg"       {...p} className="w-full"><Toggle checked={toggleLg} onChange={setToggleLg} label="Large toggle"    size="lg" /></W>
                    <W id="toggle-disabled" {...p} className="w-full"><Toggle checked={false}    onChange={() => {}}    label="Disabled toggle" disabled size="md" /></W>
                  </div>
                </Section>
              </div>
            )}
          </div>
        </Card>

        {/* ── Code panel ── */}
        {sel && SNIPPETS[sel] && (
          <div className="w-72 xl:w-[360px] shrink-0 sticky top-20">
            <CodePanel id={sel} onClose={() => setSel(null)} />
          </div>
        )}
      </div>
    </div>
  )
}
