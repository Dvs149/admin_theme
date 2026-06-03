import { useState, useMemo } from 'react'
import {
  Plus, Search, Filter, Edit2, Trash2, Eye, MoreHorizontal,
  ChevronUp, ChevronDown, LayoutGrid, List, BookOpen, Star,
  Clock, TrendingUp, FileText, X, Tag
} from 'lucide-react'
import Breadcrumb from '../../components/ui/Breadcrumb'
import Card, { CardHeader, StatCard } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Badge, { StatusBadge } from '../../components/ui/Badge'
import Avatar from '../../components/ui/Avatar'
import Pagination from '../../components/ui/Pagination'
import Dropdown from '../../components/ui/Dropdown'
import { ConfirmModal } from '../../components/ui/Modal'
import { useToast } from '../../context/ToastContext'
import { formatDate } from '../../utils/helpers'
import { cn } from '../../utils/cn'

const CATEGORIES = ['Technology', 'Design', 'Business', 'Marketing', 'Development', 'Security', 'Product']
const AUTHORS = ['Divyesh Lunagariya', 'Raj Patel', 'Priya Sharma', 'Sneha Mehta', 'Arjun Verma']

const POSTS = [
  { id: 1,  title: 'Building Scalable Admin Dashboards with React and Tailwind CSS', slug: 'building-scalable-admin-dashboards', category: 'Development', author: 'Divyesh Lunagariya', status: 'published', views: 12480, comments: 34, featured: true,  date: '2026-05-20', tags: ['react', 'tailwind', 'ui'], excerpt: 'A comprehensive guide to building modern, performant admin dashboards using the latest React patterns and Tailwind CSS utility classes.' },
  { id: 2,  title: 'The Complete Guide to Dark Mode in Modern Web Apps', slug: 'dark-mode-modern-web-apps', category: 'Design', author: 'Sneha Mehta', status: 'published', views: 9340, comments: 21, featured: true,  date: '2026-05-18', tags: ['design', 'dark-mode', 'css'], excerpt: 'Everything you need to know about implementing and managing dark mode across large-scale web applications.' },
  { id: 3,  title: 'API Security Best Practices for 2026', slug: 'api-security-best-practices-2026', category: 'Security', author: 'Raj Patel', status: 'published', views: 7820, comments: 18, featured: false, date: '2026-05-15', tags: ['security', 'api', 'backend'], excerpt: 'Protect your APIs with these battle-tested security practices including rate limiting, JWT management, and input validation.' },
  { id: 4,  title: 'Product Roadmap Planning: A Framework for Growing Teams', slug: 'product-roadmap-planning-framework', category: 'Product', author: 'Priya Sharma', status: 'published', views: 5670, comments: 12, featured: false, date: '2026-05-12', tags: ['product', 'roadmap', 'planning'], excerpt: 'How to build a product roadmap that aligns engineering capacity with business goals for fast-growing teams.' },
  { id: 5,  title: 'Micro-Frontend Architecture: When and How to Use It', slug: 'micro-frontend-architecture', category: 'Development', author: 'Arjun Verma', status: 'published', views: 4290, comments: 9,  featured: false, date: '2026-05-10', tags: ['architecture', 'frontend', 'react'], excerpt: 'A practical overview of micro-frontend patterns, trade-offs, and when they actually make sense for your project.' },
  { id: 6,  title: 'Designing Accessible Forms: Beyond WCAG Compliance', slug: 'designing-accessible-forms', category: 'Design', author: 'Divyesh Lunagariya', status: 'draft', views: 0, comments: 0, featured: false, date: '2026-05-28', tags: ['accessibility', 'forms', 'ux'], excerpt: "Accessibility goes beyond WCAG checklists. Here's how to design forms that work for everyone." },
  { id: 7,  title: 'The ROI of Design Systems: A Business Case', slug: 'roi-of-design-systems', category: 'Business', author: 'Priya Sharma', status: 'draft', views: 0, comments: 0, featured: false, date: '2026-05-26', tags: ['design-system', 'business', 'roi'], excerpt: 'How to quantify the value of a design system investment and present it to non-technical stakeholders.' },
  { id: 8,  title: 'Content Marketing Playbook for SaaS Startups', slug: 'content-marketing-playbook-saas', category: 'Marketing', author: 'Sneha Mehta', status: 'scheduled', views: 0, comments: 0, featured: false, date: '2026-06-02', tags: ['marketing', 'saas', 'content'], excerpt: 'A step-by-step playbook for building a content marketing engine from zero to 10,000 monthly readers.' },
  { id: 9,  title: 'Database Indexing Strategies for High-Traffic Apps', slug: 'database-indexing-strategies', category: 'Technology', author: 'Arjun Verma', status: 'published', views: 3150, comments: 7, featured: false, date: '2026-05-08', tags: ['database', 'performance', 'sql'], excerpt: 'How to choose the right indexes for your database and dramatically reduce query latency at scale.' },
  { id: 10, title: 'Remote Team Culture: Lessons from 3 Years of Async-First Work', slug: 'remote-team-culture-async', category: 'Business', author: 'Raj Patel', status: 'published', views: 6810, comments: 28, featured: false, date: '2026-05-05', tags: ['remote', 'culture', 'async'], excerpt: 'Practical lessons on building strong team culture when your team spans 4 time zones.' },
  { id: 11, title: 'Monitoring and Observability for Node.js Microservices', slug: 'monitoring-nodejs-microservices', category: 'Technology', author: 'Divyesh Lunagariya', status: 'draft', views: 0, comments: 0, featured: false, date: '2026-05-29', tags: ['nodejs', 'monitoring', 'devops'], excerpt: 'Set up comprehensive observability for your Node.js services using OpenTelemetry and Grafana.' },
  { id: 12, title: 'Stripe Integration Deep Dive: Subscriptions and Webhooks', slug: 'stripe-integration-subscriptions', category: 'Development', author: 'Raj Patel', status: 'scheduled', views: 0, comments: 0, featured: false, date: '2026-06-05', tags: ['stripe', 'payments', 'webhooks'], excerpt: 'A thorough walkthrough of Stripe subscriptions, webhook event handling, and edge case management.' },
]

const STATUS_MAP = {
  published: { label: 'Published', variant: 'success' },
  draft:     { label: 'Draft',     variant: 'default' },
  scheduled: { label: 'Scheduled', variant: 'warning' },
}

const CAT_COLORS = {
  Technology:  'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300',
  Design:      'bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300',
  Business:    'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300',
  Marketing:   'bg-pink-50 dark:bg-pink-950/40 text-pink-700 dark:text-pink-300',
  Development: 'bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300',
  Security:    'bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300',
  Product:     'bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-300',
}

export default function PostsPage() {
  const toast = useToast()
  const [posts, setPosts] = useState(POSTS)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [catFilter, setCatFilter] = useState('all')
  const [view, setView] = useState('list')
  const [sort, setSort] = useState({ key: 'date', dir: 'desc' })
  const [page, setPage] = useState(1)
  const [perPage] = useState(8)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filtered = useMemo(() => {
    let d = [...posts]
    if (search) d = d.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.author.toLowerCase().includes(search.toLowerCase()))
    if (statusFilter !== 'all') d = d.filter(p => p.status === statusFilter)
    if (catFilter !== 'all') d = d.filter(p => p.category === catFilter)
    d.sort((a, b) => {
      let av = a[sort.key], bv = b[sort.key]
      if (typeof av === 'number') return sort.dir === 'asc' ? av - bv : bv - av
      return sort.dir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av))
    })
    return d
  }, [posts, search, statusFilter, catFilter, sort])

  const paginated = filtered.slice((page - 1) * perPage, page * perPage)
  const toggleSort = (key) => setSort(s => ({ key, dir: s.key === key ? (s.dir === 'asc' ? 'desc' : 'asc') : 'desc' }))
  const SortIcon = ({ k }) => sort.key === k
    ? (sort.dir === 'asc' ? <ChevronUp size={12} className="text-primary-500" /> : <ChevronDown size={12} className="text-primary-500" />)
    : <ChevronDown size={12} className="text-gray-300" />

  const handleDelete = () => {
    setPosts(p => p.filter(x => x.id !== deleteTarget.id))
    toast.error(`"${deleteTarget.title}" deleted`)
    setDeleteTarget(null)
  }

  const stats = {
    total: posts.length,
    published: posts.filter(p => p.status === 'published').length,
    drafts: posts.filter(p => p.status === 'draft').length,
    views: posts.reduce((s, p) => s + p.views, 0),
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Breadcrumb items={[{ label: 'Content' }, { label: 'Posts' }]} />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">Posts</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{stats.total} posts · {stats.published} published</p>
        </div>
        <Button leftIcon={Plus} onClick={() => toast.info('Open post editor')}>New Post</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Posts',  value: stats.total,     icon: FileText,   iconColor: 'primary' },
          { label: 'Published',    value: stats.published, icon: BookOpen,   iconColor: 'success' },
          { label: 'Drafts',       value: stats.drafts,    icon: Clock,      iconColor: 'warning' },
          { label: 'Total Views',  value: stats.views.toLocaleString(), icon: TrendingUp, iconColor: 'info' },
        ].map(s => (
          <StatCard key={s.label} title={s.label} value={s.value} icon={s.icon} iconColor={s.iconColor} />
        ))}
      </div>

      {/* Toolbar */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex flex-wrap gap-2 items-center">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
                placeholder="Search posts…"
                className="pl-9 pr-3 h-9 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 w-52" />
            </div>
            <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1) }}
              className="h-9 px-3 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
            </select>
            <select value={catFilter} onChange={e => { setCatFilter(e.target.value); setPage(1) }}
              className="h-9 px-3 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="all">All Categories</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {(search || statusFilter !== 'all' || catFilter !== 'all') && (
              <button onClick={() => { setSearch(''); setStatusFilter('all'); setCatFilter('all') }}
                className="flex items-center gap-1 text-xs text-gray-500 hover:text-red-500 transition-colors">
                <X size={12} /> Clear
              </button>
            )}
          </div>
          <div className="flex items-center gap-1.5 border border-gray-200 dark:border-gray-700 rounded-xl p-0.5">
            {[{ v: 'list', Icon: List }, { v: 'grid', Icon: LayoutGrid }].map(({ v, Icon }) => (
              <button key={v} onClick={() => setView(v)}
                className={cn('p-1.5 rounded-lg transition-colors', view === v ? 'bg-primary-600 text-white' : 'text-gray-400 hover:text-gray-600')}>
                <Icon size={15} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* List view */}
      {view === 'list' && (
        <Card padding={false}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
                  {[['title','Title'],['category','Category'],['author','Author'],['status','Status'],['views','Views'],['date','Date']].map(([k, l]) => (
                    <th key={k} onClick={() => toggleSort(k)}
                      className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide cursor-pointer hover:text-gray-700 dark:hover:text-gray-200 select-none whitespace-nowrap">
                      <span className="inline-flex items-center gap-1">{l}<SortIcon k={k} /></span>
                    </th>
                  ))}
                  <th className="px-4 py-3 w-12" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                {paginated.length === 0 ? (
                  <tr><td colSpan={7} className="py-16 text-center text-sm text-gray-400">No posts found</td></tr>
                ) : paginated.map(post => (
                  <tr key={post.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="px-4 py-3.5 max-w-xs">
                      <div className="flex items-start gap-2">
                        {post.featured && <Star size={13} className="text-amber-400 mt-0.5 shrink-0 fill-amber-400" />}
                        <div>
                          <p className="text-sm font-medium text-gray-800 dark:text-gray-200 line-clamp-1">{post.title}</p>
                          <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{post.excerpt}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', CAT_COLORS[post.category])}>
                        {post.category}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <Avatar name={post.author} size="xs" />
                        <span className="text-xs text-gray-600 dark:text-gray-400 whitespace-nowrap">
                          {post.author.split(' ')[0]}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={cn('text-xs font-medium px-2 py-1 rounded-full',
                        post.status === 'published' ? 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300' :
                        post.status === 'draft'     ? 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400' :
                                                      'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300'
                      )}>
                        {STATUS_MAP[post.status].label}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">
                      {post.views > 0 ? post.views.toLocaleString() : '—'}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-gray-400 whitespace-nowrap">{formatDate(post.date)}</td>
                    <td className="px-4 py-3.5">
                      <Dropdown
                        trigger={<button className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><MoreHorizontal size={15} /></button>}
                        align="right"
                        items={[
                          { icon: Eye,   label: 'Preview',     onClick: () => toast.info(`Previewing: ${post.title}`) },
                          { icon: Edit2, label: 'Edit',        onClick: () => toast.info(`Editing: ${post.title}`) },
                          { type: 'divider' },
                          { icon: Trash2, label: 'Delete', danger: true, onClick: () => setDeleteTarget(post) },
                        ]}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-4 border-t border-gray-100 dark:border-gray-700 flex justify-end">
            <Pagination page={page} total={filtered.length} perPage={perPage} onChange={setPage} />
          </div>
        </Card>
      )}

      {/* Grid view */}
      {view === 'grid' && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {paginated.map(post => (
              <div key={post.id} className="card p-4 flex flex-col gap-3 hover:shadow-elevated transition-shadow group">
                <div className="flex items-start justify-between gap-2">
                  <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', CAT_COLORS[post.category])}>
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1">
                    {post.featured && <Star size={12} className="text-amber-400 fill-amber-400" />}
                    <Dropdown
                      trigger={<button className="p-1 rounded-lg text-gray-300 group-hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><MoreHorizontal size={14} /></button>}
                      align="right"
                      items={[
                        { icon: Eye, label: 'Preview', onClick: () => toast.info(`Previewing`) },
                        { icon: Edit2, label: 'Edit', onClick: () => toast.info(`Editing`) },
                        { type: 'divider' },
                        { icon: Trash2, label: 'Delete', danger: true, onClick: () => setDeleteTarget(post) },
                      ]}
                    />
                  </div>
                </div>
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 leading-snug line-clamp-2">{post.title}</p>
                <p className="text-xs text-gray-400 line-clamp-2 flex-1">{post.excerpt}</p>
                <div className="flex flex-wrap gap-1">
                  {post.tags.slice(0, 2).map(t => (
                    <span key={t} className="text-[10px] px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded">{t}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-1.5">
                    <Avatar name={post.author} size="xs" />
                    <span className="text-xs text-gray-500">{post.author.split(' ')[0]}</span>
                  </div>
                  <span className={cn('text-[10px] font-medium px-1.5 py-0.5 rounded-full',
                    post.status === 'published' ? 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300' :
                    post.status === 'draft'     ? 'bg-gray-100 dark:bg-gray-700 text-gray-500' :
                                                  'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300'
                  )}>{STATUS_MAP[post.status].label}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-end">
            <Pagination page={page} total={filtered.length} perPage={perPage} onChange={setPage} />
          </div>
        </>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        type="danger"
        title="Delete post?"
        message={`"${deleteTarget?.title}" will be permanently deleted.`}
        confirmText="Delete post"
      />
    </div>
  )
}
