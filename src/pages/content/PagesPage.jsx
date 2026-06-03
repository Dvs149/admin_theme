import { useState } from 'react'
import {
  Plus, Edit2, Trash2, Eye, MoreHorizontal, Globe, Lock,
  Copy, ExternalLink, FileText, Clock, CheckCircle, Layout
} from 'lucide-react'
import Breadcrumb from '../../components/ui/Breadcrumb'
import Card, { StatCard } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { ConfirmModal } from '../../components/ui/Modal'
import Dropdown from '../../components/ui/Dropdown'
import Avatar from '../../components/ui/Avatar'
import { useToast } from '../../context/ToastContext'
import { formatDate } from '../../utils/helpers'
import { cn } from '../../utils/cn'

const INIT_PAGES = [
  { id: 1,  title: 'Home',                 slug: '/',              template: 'Landing',   author: 'Divyesh Lunagariya', status: 'published', visibility: 'public',  updated: '2026-05-20', views: 48320, locked: false },
  { id: 2,  title: 'About Us',             slug: '/about',         template: 'Standard',  author: 'Divyesh Lunagariya', status: 'published', visibility: 'public',  updated: '2026-05-15', views: 12450, locked: false },
  { id: 3,  title: 'Pricing',              slug: '/pricing',       template: 'Pricing',   author: 'Priya Sharma',       status: 'published', visibility: 'public',  updated: '2026-05-22', views: 31870, locked: false },
  { id: 4,  title: 'Contact',              slug: '/contact',       template: 'Standard',  author: 'Divyesh Lunagariya', status: 'published', visibility: 'public',  updated: '2026-05-10', views: 8940,  locked: false },
  { id: 5,  title: 'Privacy Policy',       slug: '/privacy',       template: 'Legal',     author: 'Raj Patel',          status: 'published', visibility: 'public',  updated: '2026-04-01', views: 3210,  locked: true  },
  { id: 6,  title: 'Terms of Service',     slug: '/terms',         template: 'Legal',     author: 'Raj Patel',          status: 'published', visibility: 'public',  updated: '2026-04-01', views: 2890,  locked: true  },
  { id: 7,  title: 'Cookie Policy',        slug: '/cookies',       template: 'Legal',     author: 'Raj Patel',          status: 'published', visibility: 'public',  updated: '2026-04-01', views: 1120,  locked: true  },
  { id: 8,  title: 'Features',             slug: '/features',      template: 'Features',  author: 'Sneha Mehta',        status: 'published', visibility: 'public',  updated: '2026-05-18', views: 19650, locked: false },
  { id: 9,  title: 'Documentation',        slug: '/docs',          template: 'Docs',      author: 'Arjun Verma',        status: 'published', visibility: 'public',  updated: '2026-05-25', views: 22300, locked: false },
  { id: 10, title: 'Changelog',            slug: '/changelog',     template: 'Standard',  author: 'Divyesh Lunagariya', status: 'published', visibility: 'public',  updated: '2026-05-28', views: 7840,  locked: false },
  { id: 11, title: 'Coming Soon — v3.0',   slug: '/v3',            template: 'Landing',   author: 'Divyesh Lunagariya', status: 'draft',     visibility: 'private', updated: '2026-05-29', views: 0,     locked: false },
  { id: 12, title: 'Internal Roadmap',     slug: '/roadmap-internal', template: 'Standard', author: 'Priya Sharma',    status: 'draft',     visibility: 'private', updated: '2026-05-27', views: 0,     locked: false },
  { id: 13, title: 'Enterprise Landing',   slug: '/enterprise',    template: 'Landing',   author: 'Sneha Mehta',        status: 'draft',     visibility: 'public',  updated: '2026-05-30', views: 0,     locked: false },
  { id: 14, title: 'Status Page',          slug: '/status',        template: 'Status',    author: 'Arjun Verma',        status: 'published', visibility: 'public',  updated: '2026-05-30', views: 4450,  locked: false },
]

const TEMPLATES = ['Landing', 'Standard', 'Pricing', 'Legal', 'Features', 'Docs', 'Status']
const TEMPLATE_COLORS = {
  Landing:  'bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300',
  Standard: 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400',
  Pricing:  'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300',
  Legal:    'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400',
  Features: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
  Docs:     'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300',
  Status:   'bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300',
}

export default function PagesPage() {
  const toast = useToast()
  const [pages, setPages] = useState(INIT_PAGES)
  const [statusFilter, setStatusFilter] = useState('all')
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filtered = statusFilter === 'all' ? pages : pages.filter(p => p.status === statusFilter)

  const handleDelete = () => {
    setPages(p => p.filter(x => x.id !== deleteTarget.id))
    toast.error(`"${deleteTarget.title}" deleted`)
    setDeleteTarget(null)
  }

  const published = pages.filter(p => p.status === 'published').length
  const totalViews = pages.reduce((s, p) => s + p.views, 0)

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Breadcrumb items={[{ label: 'Content' }, { label: 'Pages' }]} />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">Pages</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{pages.length} pages · {published} published</p>
        </div>
        <Button leftIcon={Plus} onClick={() => toast.info('Open page builder')}>New Page</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Pages',   value: pages.length,   icon: Layout,       iconColor: 'primary' },
          { label: 'Published',     value: published,      icon: CheckCircle,  iconColor: 'success' },
          { label: 'Drafts',        value: pages.length - published, icon: Clock, iconColor: 'warning' },
          { label: 'Total Views',   value: totalViews.toLocaleString(), icon: Eye, iconColor: 'info' },
        ].map(s => (
          <StatCard key={s.label} title={s.label} value={s.value} icon={s.icon} iconColor={s.iconColor} />
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-1 border-b border-gray-200 dark:border-gray-700">
        {[['all', 'All Pages'], ['published', 'Published'], ['draft', 'Drafts']].map(([v, l]) => (
          <button key={v} onClick={() => setStatusFilter(v)}
            className={cn(
              'px-4 py-2.5 text-sm font-medium border-b-2 transition-colors',
              statusFilter === v
                ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            )}>
            {l}
            <span className={cn('ml-1.5 text-xs px-1.5 py-0.5 rounded-full',
              statusFilter === v ? 'bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400' : 'bg-gray-100 dark:bg-gray-700 text-gray-500'
            )}>
              {v === 'all' ? pages.length : pages.filter(p => p.status === v).length}
            </span>
          </button>
        ))}
      </div>

      {/* Pages table */}
      <Card padding={false}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
                {['Page Title', 'Slug', 'Template', 'Author', 'Visibility', 'Views', 'Last Updated', ''].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              {filtered.map(page => (
                <tr key={page.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors group">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      {page.locked && <Lock size={12} className="text-gray-400 shrink-0" />}
                      <div>
                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{page.title}</p>
                        <span className={cn('text-[10px] font-medium px-1.5 py-0.5 rounded-full',
                          page.status === 'published'
                            ? 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-500'
                        )}>
                          {page.status === 'published' ? 'Published' : 'Draft'}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <code className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded">
                      {page.slug}
                    </code>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', TEMPLATE_COLORS[page.template])}>
                      {page.template}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <Avatar name={page.author} size="xs" />
                      <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                        {page.author.split(' ')[0]}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className={cn('flex items-center gap-1 text-xs',
                      page.visibility === 'public' ? 'text-green-600 dark:text-green-400' : 'text-gray-400'
                    )}>
                      {page.visibility === 'public' ? <Globe size={12} /> : <Lock size={12} />}
                      <span className="capitalize">{page.visibility}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-sm text-gray-500 dark:text-gray-400">
                    {page.views > 0 ? page.views.toLocaleString() : '—'}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-gray-400 whitespace-nowrap">
                    {formatDate(page.updated)}
                  </td>
                  <td className="px-4 py-3.5">
                    <Dropdown
                      trigger={<button className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><MoreHorizontal size={15} /></button>}
                      align="right"
                      items={[
                        { icon: Eye,         label: 'Preview',    onClick: () => toast.info(`Previewing: ${page.title}`) },
                        { icon: Edit2,       label: 'Edit',       onClick: () => toast.info(`Editing: ${page.title}`) },
                        { icon: Copy,        label: 'Duplicate',  onClick: () => toast.success(`Duplicated: ${page.title}`) },
                        { icon: ExternalLink, label: 'Open live', onClick: () => toast.info(`Opening: ${page.slug}`) },
                        { type: 'divider' },
                        { icon: Trash2, label: 'Delete', danger: true, disabled: page.locked, onClick: () => setDeleteTarget(page) },
                      ]}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        type="danger"
        title="Delete page?"
        message={`"${deleteTarget?.title}" will be permanently deleted and its URL will stop working.`}
        confirmText="Delete page"
      />
    </div>
  )
}
