import { useState, useMemo } from 'react'
import {
  Plus, Search, Edit2, Trash2, Eye, MoreHorizontal,
  LayoutGrid, List, BookOpen, Star, Clock, TrendingUp,
  FileText, X, Tag, Image, File
} from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../utils/cn'

// ── Data ─────────────────────────────────────────────────────────────────────
const CATEGORIES = ['Technology','Design','Business','Marketing','Development','Security','Product']

const POSTS = [
  { id:1,  title:'Building Scalable Admin Dashboards with React and Tailwind CSS', slug:'building-scalable-admin-dashboards', category:'Development', author:'Divyesh Lunagariya', status:'published', views:12480, comments:34, featured:true,  date:'2026-05-20', tags:['react','tailwind','ui'],      excerpt:'A comprehensive guide to building modern admin dashboards using the latest React patterns.' },
  { id:2,  title:'The Complete Guide to Dark Mode in Modern Web Apps',             slug:'dark-mode-modern-web-apps',          category:'Design',       author:'Sneha Mehta',        status:'published', views:9340,  comments:21, featured:true,  date:'2026-05-18', tags:['design','dark-mode','css'],   excerpt:'Everything you need to know about implementing dark mode across large-scale web applications.' },
  { id:3,  title:'API Security Best Practices for 2026',                           slug:'api-security-best-practices-2026',   category:'Security',     author:'Raj Patel',          status:'published', views:7820,  comments:18, featured:false, date:'2026-05-15', tags:['security','api','backend'],   excerpt:'Protect your APIs with rate limiting, JWT management, and input validation.' },
  { id:4,  title:'Product Roadmap Planning: A Framework for Growing Teams',        slug:'product-roadmap-planning-framework', category:'Product',      author:'Priya Sharma',       status:'published', views:5670,  comments:12, featured:false, date:'2026-05-12', tags:['product','roadmap'],          excerpt:'How to build a roadmap that aligns engineering with business goals.' },
  { id:5,  title:'Micro-Frontend Architecture: When and How to Use It',            slug:'micro-frontend-architecture',        category:'Development',  author:'Arjun Verma',        status:'published', views:4290,  comments:9,  featured:false, date:'2026-05-10', tags:['architecture','frontend'],    excerpt:'A practical overview of micro-frontend patterns and trade-offs.' },
  { id:6,  title:'Designing Accessible Forms: Beyond WCAG Compliance',            slug:'designing-accessible-forms',         category:'Design',       author:'Divyesh Lunagariya', status:'draft',     views:0,     comments:0,  featured:false, date:'2026-05-28', tags:['accessibility','forms','ux'], excerpt:"Accessibility goes beyond WCAG checklists. Here's how to design forms for everyone." },
  { id:7,  title:'The ROI of Design Systems: A Business Case',                     slug:'roi-of-design-systems',              category:'Business',     author:'Priya Sharma',       status:'draft',     views:0,     comments:0,  featured:false, date:'2026-05-26', tags:['design-system','business'],   excerpt:'How to quantify the value of a design system and present to stakeholders.' },
  { id:8,  title:'Content Marketing Playbook for SaaS Startups',                  slug:'content-marketing-playbook-saas',    category:'Marketing',    author:'Sneha Mehta',        status:'scheduled', views:0,     comments:0,  featured:false, date:'2026-06-02', tags:['marketing','saas','content'], excerpt:'A step-by-step playbook from zero to 10,000 monthly readers.' },
  { id:9,  title:'Database Indexing Strategies for High-Traffic Apps',             slug:'database-indexing-strategies',       category:'Technology',   author:'Arjun Verma',        status:'published', views:3150,  comments:7,  featured:false, date:'2026-05-08', tags:['database','performance'],     excerpt:'How to choose the right indexes and reduce query latency at scale.' },
  { id:10, title:'Remote Team Culture: Lessons from 3 Years of Async-First Work', slug:'remote-team-culture-async',          category:'Business',     author:'Raj Patel',          status:'published', views:6810,  comments:28, featured:false, date:'2026-05-05', tags:['remote','culture','async'],   excerpt:'Practical lessons on building strong team culture across time zones.' },
  { id:11, title:'Monitoring and Observability for Node.js Microservices',        slug:'monitoring-nodejs-microservices',    category:'Technology',   author:'Divyesh Lunagariya', status:'draft',     views:0,     comments:0,  featured:false, date:'2026-05-29', tags:['nodejs','monitoring'],        excerpt:'Set up observability for Node.js services using OpenTelemetry.' },
  { id:12, title:'Stripe Integration Deep Dive: Subscriptions and Webhooks',       slug:'stripe-integration-subscriptions',   category:'Development',  author:'Raj Patel',          status:'scheduled', views:0,     comments:0,  featured:false, date:'2026-06-05', tags:['stripe','payments'],          excerpt:'A thorough walkthrough of Stripe subscriptions and webhooks.' },
]

const MEDIA = [
  { id:1, name:'hero-banner.png',    type:'image', size:'2.4 MB', dim:'1920×1080', date:'2026-05-20' },
  { id:2, name:'dashboard-v2.jpg',   type:'image', size:'1.8 MB', dim:'1440×900',  date:'2026-05-18' },
  { id:3, name:'api-guide.pdf',      type:'doc',   size:'840 KB', dim:null,        date:'2026-05-15' },
  { id:4, name:'team-photo.jpg',     type:'image', size:'3.1 MB', dim:'2400×1600', date:'2026-05-12' },
  { id:5, name:'brand-kit.zip',      type:'doc',   size:'12 MB',  dim:null,        date:'2026-05-10' },
  { id:6, name:'product-demo.mp4',   type:'video', size:'48 MB',  dim:'1920×1080', date:'2026-05-08' },
  { id:7, name:'logo-v3.svg',        type:'image', size:'24 KB',  dim:'512×512',   date:'2026-05-05' },
  { id:8, name:'release-notes.pdf',  type:'doc',   size:'320 KB', dim:null,        date:'2026-05-01' },
]

const STATUS_CFG = {
  published: { color:'#00e896', bg:'rgba(0,232,150,.1)',  border:'rgba(0,232,150,.25)',  label:'Published' },
  draft:     { color:'#6b9dbf', bg:'rgba(107,157,191,.08)', border:'rgba(107,157,191,.18)', label:'Draft' },
  scheduled: { color:'#f59e0b', bg:'rgba(245,158,11,.1)', border:'rgba(245,158,11,.25)', label:'Scheduled' },
}

const CAT_COLORS = {
  Technology:'#00c8ff', Design:'#8b5cf6', Business:'#f59e0b',
  Marketing:'#e879f9',  Development:'#00e5b0', Security:'#ff2d55', Product:'#00e896',
}

function StatusPill({ status }) {
  const cfg = STATUS_CFG[status] || STATUS_CFG.draft
  return (
    <span className="text-[9px] font-black px-2 py-0.5 rounded-full"
      style={{ color:cfg.color, background:cfg.bg, border:`1px solid ${cfg.border}` }}>
      {cfg.label}
    </span>
  )
}

function RowMenu({ onView, onEdit, onDelete }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative">
      <button onClick={() => setOpen(v=>!v)} className="p-1.5 rounded-lg v2-btn-ghost">
        <MoreHorizontal size={14} style={{ color:'#4a7a9b' }} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-1 w-36 rounded-xl z-30 py-1 overflow-hidden"
            style={{ background:'#0a1525', border:'1px solid rgba(0,140,220,.2)', boxShadow:'0 12px 40px rgba(0,0,0,.6)' }}>
            {[
              { icon:Eye,   label:'View',   action:onView,  color:'#00c8ff' },
              { icon:Edit2, label:'Edit',   action:onEdit,  color:'#8b5cf6' },
            ].map(item => (
              <button key={item.label} onClick={() => { item.action(); setOpen(false) }}
                className="flex items-center gap-2 px-3 py-2 w-full text-xs font-semibold hover:bg-[rgba(0,80,180,.12)] transition-colors"
                style={{ color:'#cde8f8' }}>
                <item.icon size={11} style={{ color:item.color }} />{item.label}
              </button>
            ))}
            <div className="mx-3 my-1 h-px" style={{ background:'rgba(0,140,220,.1)' }} />
            <button onClick={() => { onDelete(); setOpen(false) }}
              className="flex items-center gap-2 px-3 py-2 w-full text-xs font-semibold hover:bg-[rgba(255,45,85,.08)]"
              style={{ color:'#ff2d55' }}>
              <Trash2 size={11} style={{ color:'#ff2d55' }} />Delete
            </button>
          </div>
        </>
      )}
    </div>
  )
}

const TABS = ['Posts','Media']

export default function ContentV2() {
  const toast = useToast()
  const [tab, setTab]             = useState('Posts')
  const [search, setSearch]       = useState('')
  const [statFilter, setStat]     = useState('all')
  const [catFilter, setCat]       = useState('all')
  const [view, setView]           = useState('list')
  const [page, setPage]           = useState(1)
  const perPage = view === 'grid' ? 9 : 8

  const filtered = useMemo(() => {
    let d = [...POSTS]
    if (search)              d = d.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.author.toLowerCase().includes(search.toLowerCase()))
    if (statFilter !== 'all') d = d.filter(p => p.status === statFilter)
    if (catFilter !== 'all')  d = d.filter(p => p.category === catFilter)
    return d
  }, [search, statFilter, catFilter])

  const paginated = filtered.slice((page-1)*perPage, page*perPage)
  const pages = Math.ceil(filtered.length / perPage)

  const stats = [
    { label:'Total Posts', value:POSTS.length,                              color:'#00c8ff', icon:FileText },
    { label:'Published',   value:POSTS.filter(p=>p.status==='published').length, color:'#00e896', icon:BookOpen },
    { label:'Draft',       value:POSTS.filter(p=>p.status==='draft').length,     color:'#6b9dbf', icon:Edit2 },
    { label:'Scheduled',   value:POSTS.filter(p=>p.status==='scheduled').length, color:'#f59e0b', icon:Clock },
  ]

  return (
    <div className="p-5 space-y-4 v2-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[9px] font-black tracking-[.2em] mb-1" style={{ color:'#2c5472' }}>CMS</div>
          <h1 className="text-2xl font-black text-white">Content Management</h1>
          <p className="text-sm mt-0.5" style={{ color:'#4a7a9b' }}>Manage posts, pages, and media assets</p>
        </div>
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold v2-btn">
          <Plus size={14} /> New Post
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {stats.map(s => (
          <div key={s.label} className="v2-card p-4 flex items-center gap-3" style={{ borderColor:`${s.color}22` }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background:`${s.color}18`, border:`1px solid ${s.color}30` }}>
              <s.icon size={18} style={{ color:s.color, filter:`drop-shadow(0 0 5px ${s.color})` }} />
            </div>
            <div>
              <div className="text-xl font-black font-mono text-white" style={{ textShadow:`0 0 16px ${s.color}40` }}>{s.value}</div>
              <div className="text-[10px] font-semibold" style={{ color:'#4a7a9b' }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 p-1 rounded-xl w-fit"
        style={{ background:'rgba(0,30,70,.6)', border:'1px solid rgba(0,140,220,.12)' }}>
        {TABS.map(t => (
          <button key={t} onClick={() => { setTab(t); setPage(1) }}
            className="px-4 py-1.5 rounded-lg text-xs font-bold transition-all"
            style={tab===t ? { background:'rgba(0,200,255,.18)', color:'#00c8ff', border:'1px solid rgba(0,200,255,.3)' } : { color:'#4a7a9b' }}>
            {t}
          </button>
        ))}
      </div>

      {/* Posts tab */}
      {tab === 'Posts' && (
        <>
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <div className="relative">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color:'#2c5472' }} />
                <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
                  placeholder="Search posts…" className="pl-9 pr-3 h-9 text-sm w-48 v2-input" />
              </div>
              <select value={statFilter} onChange={e => { setStat(e.target.value); setPage(1) }}
                className="h-9 px-3 text-xs rounded-xl v2-input appearance-none">
                <option value="all">All Status</option>
                {Object.entries(STATUS_CFG).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
              <select value={catFilter} onChange={e => { setCat(e.target.value); setPage(1) }}
                className="h-9 px-3 text-xs rounded-xl v2-input appearance-none">
                <option value="all">All Categories</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {(search || statFilter !== 'all' || catFilter !== 'all') && (
                <button onClick={() => { setSearch(''); setStat('all'); setCat('all'); setPage(1) }}
                  className="h-9 px-3 text-xs font-semibold rounded-xl v2-btn-ghost flex items-center gap-1.5">
                  <X size={12} /> Clear
                </button>
              )}
            </div>
            <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background:'rgba(0,30,70,.6)', border:'1px solid rgba(0,140,220,.12)' }}>
              {[['list',List],['grid',LayoutGrid]].map(([v,Icon]) => (
                <button key={v} onClick={() => { setView(v); setPage(1) }}
                  className="w-8 h-7 rounded-lg flex items-center justify-center transition-all"
                  style={view===v ? { background:'rgba(0,200,255,.18)', border:'1px solid rgba(0,200,255,.3)' } : {}}>
                  <Icon size={14} style={{ color:view===v?'#00c8ff':'#4a7a9b' }} />
                </button>
              ))}
            </div>
          </div>

          {/* List view */}
          {view === 'list' && (
            <div className="v2-card overflow-hidden p-0">
              <table className="w-full">
                <thead>
                  <tr style={{ borderBottom:'1px solid rgba(0,140,220,.1)', background:'rgba(0,20,50,.4)' }}>
                    {['TITLE','CATEGORY','STATUS','VIEWS','DATE',''].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-[9px] font-black tracking-[.18em]" style={{ color:'#2c5472' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((p, ri) => {
                    const catColor = CAT_COLORS[p.category] || '#6b9dbf'
                    return (
                      <tr key={p.id} className="transition-colors"
                        style={{ borderBottom:'1px solid rgba(0,80,150,.07)', background:ri%2===0?'transparent':'rgba(0,20,50,.2)' }}
                        onMouseEnter={e => e.currentTarget.style.background='rgba(0,80,180,.07)'}
                        onMouseLeave={e => e.currentTarget.style.background=ri%2===0?'transparent':'rgba(0,20,50,.2)'}>
                        <td className="px-4 py-3.5 max-w-xs">
                          <div className="flex items-start gap-2">
                            {p.featured && <Star size={11} fill="#f59e0b" style={{ color:'#f59e0b', flexShrink:0, marginTop:2 }} />}
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-white truncate">{p.title}</div>
                              <div className="text-[10px] mt-0.5 truncate" style={{ color:'#4a7a9b' }}>by {p.author}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="text-[9px] font-black px-1.5 py-0.5 rounded"
                            style={{ background:`${catColor}15`, color:catColor, border:`1px solid ${catColor}25` }}>
                            {p.category}
                          </span>
                        </td>
                        <td className="px-4 py-3.5"><StatusPill status={p.status} /></td>
                        <td className="px-4 py-3.5 text-xs font-black font-mono"
                          style={{ color: p.views > 5000 ? '#00e896' : '#cde8f8' }}>
                          {p.views > 0 ? p.views.toLocaleString() : '—'}
                        </td>
                        <td className="px-4 py-3.5 text-xs whitespace-nowrap" style={{ color:'#6b9dbf' }}>{p.date}</td>
                        <td className="px-4 py-3.5">
                          <RowMenu
                            onView={() => toast.info(`Viewing "${p.title}"`)}
                            onEdit={() => toast.info(`Editing "${p.title}"`)}
                            onDelete={() => toast.error(`Deleted "${p.title}"`)} />
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Grid view */}
          {view === 'grid' && (
            <div className="grid grid-cols-3 gap-4">
              {paginated.map(p => {
                const catColor = CAT_COLORS[p.category] || '#6b9dbf'
                return (
                  <div key={p.id} className="v2-card p-4 flex flex-col" style={{ borderColor:`${catColor}18` }}>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex-1 min-w-0">
                        {p.featured && (
                          <div className="flex items-center gap-1 mb-1">
                            <Star size={10} fill="#f59e0b" style={{ color:'#f59e0b' }} />
                            <span className="text-[8px] font-black" style={{ color:'#f59e0b' }}>FEATURED</span>
                          </div>
                        )}
                        <h3 className="text-xs font-black text-white leading-snug line-clamp-2">{p.title}</h3>
                      </div>
                      <StatusPill status={p.status} />
                    </div>
                    <p className="text-[10px] leading-relaxed mb-3 line-clamp-2" style={{ color:'#4a7a9b' }}>{p.excerpt}</p>
                    <div className="flex items-center gap-1.5 mb-3 flex-wrap">
                      <span className="text-[9px] font-black px-1.5 py-0.5 rounded"
                        style={{ background:`${catColor}15`, color:catColor, border:`1px solid ${catColor}25` }}>
                        {p.category}
                      </span>
                      {p.tags.slice(0,2).map(t => (
                        <span key={t} className="text-[9px] px-1.5 py-0.5 rounded"
                          style={{ background:'rgba(0,80,180,.12)', color:'#4a7a9b', border:'1px solid rgba(0,140,220,.12)' }}>
                          #{t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto flex items-center justify-between text-[10px]" style={{ color:'#4a7a9b' }}>
                      <span>{p.author.split(' ')[0]}</span>
                      <div className="flex items-center gap-2">
                        {p.views > 0 && <span className="font-bold" style={{ color:'#00e896' }}>{p.views.toLocaleString()} views</span>}
                        <span>{p.date}</span>
                      </div>
                    </div>
                    <div className="flex gap-1.5 mt-3">
                      <button onClick={() => toast.info(`Viewing "${p.title}"`)}
                        className="flex-1 py-1.5 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 v2-btn-ghost">
                        <Eye size={10} /> View
                      </button>
                      <button onClick={() => toast.info(`Editing "${p.title}"`)}
                        className="flex-1 py-1.5 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 v2-btn">
                        <Edit2 size={10} /> Edit
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Pagination */}
          {pages > 1 && (
            <div className="flex items-center justify-between">
              <span className="text-xs" style={{ color:'#2c5472' }}>
                {(page-1)*perPage+1}–{Math.min(page*perPage, filtered.length)} of <span style={{ color:'#6b9dbf', fontWeight:700 }}>{filtered.length}</span>
              </span>
              <div className="flex items-center gap-1">
                <button onClick={() => setPage(p=>Math.max(1,p-1))} disabled={page===1}
                  className="w-7 h-7 rounded-lg text-xs v2-btn-ghost disabled:opacity-30 flex items-center justify-center font-bold">‹</button>
                {Array.from({length:Math.min(5,pages)},(_,i)=>{
                  const pg = pages<=5?i+1:page<=3?i+1:page>=pages-2?pages-4+i:page-2+i
                  return <button key={i} onClick={()=>setPage(pg)}
                    className="w-7 h-7 rounded-lg text-xs font-bold transition-all"
                    style={pg===page?{background:'rgba(0,200,255,.18)',color:'#00c8ff',border:'1px solid rgba(0,200,255,.35)'}:{color:'#4a7a9b'}}>{pg}</button>
                })}
                <button onClick={() => setPage(p=>Math.min(pages,p+1))} disabled={page===pages}
                  className="w-7 h-7 rounded-lg text-xs v2-btn-ghost disabled:opacity-30 flex items-center justify-center font-bold">›</button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Media tab */}
      {tab === 'Media' && (
        <div className="space-y-3">
          <div className="grid grid-cols-4 gap-3">
            {MEDIA.map(m => (
              <div key={m.id} className="v2-card p-3 group cursor-pointer">
                <div className="h-20 rounded-xl mb-2 flex items-center justify-center"
                  style={{ background: m.type==='image'?'rgba(0,200,255,.08)':m.type==='video'?'rgba(139,92,246,.08)':'rgba(245,158,11,.08)',
                    border: `1px solid ${m.type==='image'?'rgba(0,200,255,.15)':m.type==='video'?'rgba(139,92,246,.15)':'rgba(245,158,11,.15)'}` }}>
                  {m.type==='image' ? <Image size={28} style={{ color:'#00c8ff', opacity:.6 }} />
                   : m.type==='video' ? <Eye size={28} style={{ color:'#8b5cf6', opacity:.6 }} />
                   : <File size={28} style={{ color:'#f59e0b', opacity:.6 }} />}
                </div>
                <div className="text-[10px] font-bold text-white truncate">{m.name}</div>
                <div className="flex items-center justify-between mt-0.5">
                  <span className="text-[9px]" style={{ color:'#4a7a9b' }}>{m.size}</span>
                  {m.dim && <span className="text-[9px]" style={{ color:'#2c5472' }}>{m.dim}</span>}
                </div>
                <div className="text-[9px] mt-0.5" style={{ color:'#2c5472' }}>{m.date}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
