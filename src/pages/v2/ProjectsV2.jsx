import { useState, useMemo } from 'react'
import {
  Plus, Search, MoreHorizontal, Layers, CheckCircle2, Clock,
  AlertTriangle, TrendingUp, Calendar, Users, Flag, X,
  LayoutGrid, List, Star, GitBranch, Circle
} from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../utils/cn'

// ── Data ─────────────────────────────────────────────────────────────────────
const MEMBERS = [
  { name: 'Divyesh Lunagariya', idx: 0 },
  { name: 'Raj Patel',          idx: 1 },
  { name: 'Priya Sharma',       idx: 2 },
  { name: 'Sneha Mehta',        idx: 3 },
  { name: 'Arjun Verma',        idx: 4 },
  { name: 'Emma Wilson',        idx: 5 },
]

const AV_COLORS = [
  ['#0060ff','#00b8ff'],['#6d28d9','#a78bfa'],['#047857','#00e5b0'],
  ['#b45309','#f59e0b'],['#9d174d','#e879f9'],['#0369a1','#38bdf8'],
]

const PROJECTS = [
  { id:1,  name:'AI Command Center v2',     key:'AICC',  status:'active',    priority:'high',   progress:78, tasks:48, done:37, due:'2026-06-15', team:[0,1,2,3], color:'#00c8ff', desc:'Next-gen AI operations dashboard with real-time monitoring.', starred:true  },
  { id:2,  name:'Mobile App Redesign',      key:'MOBL',  status:'active',    priority:'high',   progress:62, tasks:34, done:21, due:'2026-06-22', team:[3,4,5], color:'#8b5cf6', desc:'Complete overhaul of the iOS and Android client apps.',       starred:true  },
  { id:3,  name:'Payment Gateway Migration',key:'PAYG',  status:'active',    priority:'medium', progress:45, tasks:28, done:13, due:'2026-07-01', team:[1,4], color:'#00e5b0', desc:'Migrate from legacy processor to Stripe Connect.',             starred:false },
  { id:4,  name:'Data Warehouse Setup',     key:'DWHS',  status:'planning',  priority:'medium', progress:18, tasks:42, done:8,  due:'2026-07-20', team:[1,4,5], color:'#f59e0b', desc:'Build a centralised analytics data warehouse on Snowflake.', starred:false },
  { id:5,  name:'Security Audit Q2',        key:'SECA',  status:'active',    priority:'high',   progress:88, tasks:20, done:18, due:'2026-06-08', team:[0,1], color:'#ff2d55', desc:'Comprehensive penetration testing and compliance review.',    starred:false },
  { id:6,  name:'Marketing Site Refresh',   key:'MKTG',  status:'review',    priority:'low',    progress:94, tasks:16, done:15, due:'2026-06-05', team:[2,3], color:'#e879f9', desc:'New landing pages and SEO optimisation for the public site.',  starred:false },
  { id:7,  name:'Internal Design System',   key:'DSGN',  status:'active',    priority:'medium', progress:71, tasks:52, done:37, due:'2026-06-30', team:[3,2,0], color:'#00e896', desc:'Unified component library across all product surfaces.',       starred:true  },
  { id:8,  name:'Legacy DB Decommission',   key:'LGCY',  status:'completed', priority:'low',    progress:100,tasks:24, done:24, due:'2026-05-20', team:[1], color:'#6b9dbf', desc:'Sunset the old MySQL cluster after full migration.',           starred:false },
  { id:9,  name:'Customer Portal v3',       key:'CPTL',  status:'planning',  priority:'high',   progress:12, tasks:60, done:7,  due:'2026-08-10', team:[0,2,4,5], color:'#00c8ff', desc:'Self-service portal with billing, support, and analytics.', starred:false },
]

const STATUS_CFG = {
  planning:  { color:'#f59e0b', bg:'rgba(245,158,11,.1)', border:'rgba(245,158,11,.25)', label:'Planning'  },
  active:    { color:'#00c8ff', bg:'rgba(0,200,255,.1)',  border:'rgba(0,200,255,.25)',  label:'Active'    },
  review:    { color:'#8b5cf6', bg:'rgba(139,92,246,.1)', border:'rgba(139,92,246,.25)', label:'In Review' },
  completed: { color:'#00e896', bg:'rgba(0,232,150,.1)',  border:'rgba(0,232,150,.25)',  label:'Completed' },
}

const PRIORITY_CFG = {
  high:   { color:'#ff2d55', label:'High' },
  medium: { color:'#f59e0b', label:'Medium' },
  low:    { color:'#6b9dbf', label:'Low' },
}

const KANBAN_COLS = [
  { key:'planning',  label:'PLANNING'  },
  { key:'active',    label:'IN PROGRESS' },
  { key:'review',    label:'IN REVIEW' },
  { key:'completed', label:'COMPLETED' },
]

// ── Helpers ───────────────────────────────────────────────────────────────────
function Avatar({ idx, name, size = 24 }) {
  const [from, to] = AV_COLORS[idx % AV_COLORS.length]
  const ini = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
  return (
    <div className="rounded-full flex items-center justify-center font-black text-white shrink-0"
      style={{ width: size, height: size, fontSize: size * 0.38, background: `linear-gradient(135deg,${from},${to})`, boxShadow: `0 0 8px ${to}40`, border: '1.5px solid #06101e' }}
      title={name}>
      {ini}
    </div>
  )
}

function TeamStack({ team, max = 4 }) {
  const shown = team.slice(0, max)
  const extra = team.length - max
  return (
    <div className="flex items-center">
      {shown.map((m, i) => (
        <div key={i} style={{ marginLeft: i === 0 ? 0 : -8, zIndex: max - i }}>
          <Avatar idx={MEMBERS[m].idx} name={MEMBERS[m].name} />
        </div>
      ))}
      {extra > 0 && (
        <div className="rounded-full flex items-center justify-center text-[9px] font-black"
          style={{ width: 24, height: 24, marginLeft: -8, background: 'rgba(0,40,90,.9)', border: '1.5px solid #06101e', color: '#7ab3d0' }}>
          +{extra}
        </div>
      )}
    </div>
  )
}

function StatusPill({ status }) {
  const cfg = STATUS_CFG[status]
  return (
    <span className="text-[9px] font-black px-2 py-0.5 rounded-full"
      style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.border}` }}>
      {cfg.label}
    </span>
  )
}

function ProjectCard({ p, onToggleStar, onOpen }) {
  const cfg = STATUS_CFG[p.status]
  const prio = PRIORITY_CFG[p.priority]
  return (
    <div className="v2-card p-4 group cursor-pointer flex flex-col" style={{ borderColor: `${p.color}1e` }} onClick={() => onOpen(p)}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center font-mono text-[9px] font-black shrink-0"
            style={{ background: `${p.color}18`, border: `1px solid ${p.color}30`, color: p.color }}>
            {p.key}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-black text-white truncate">{p.name}</div>
            <StatusPill status={p.status} />
          </div>
        </div>
        <button onClick={e => { e.stopPropagation(); onToggleStar(p.id) }}
          className="p-1 rounded-lg transition-all shrink-0">
          <Star size={14} fill={p.starred ? '#f59e0b' : 'none'} style={{ color: p.starred ? '#f59e0b' : '#2c5472' }} />
        </button>
      </div>

      {/* Description */}
      <p className="text-[11px] leading-relaxed mb-3 line-clamp-2" style={{ color: '#4a7a9b' }}>{p.desc}</p>

      {/* Progress */}
      <div className="mb-3">
        <div className="flex justify-between text-[10px] mb-1">
          <span style={{ color: '#4a7a9b' }}>{p.done}/{p.tasks} tasks</span>
          <span className="font-black font-mono" style={{ color: p.color }}>{p.progress}%</span>
        </div>
        <div className="v2-track h-1.5">
          <div className="h-1.5 rounded transition-all duration-700"
            style={{ width: `${p.progress}%`, background: `linear-gradient(90deg,${p.color}80,${p.color})`, boxShadow: `0 0 8px ${p.color}60` }} />
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-1">
        <TeamStack team={p.team} />
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 text-[10px] font-bold" style={{ color: prio.color }}>
            <Flag size={9} /> {prio.label}
          </span>
          <span className="flex items-center gap-1 text-[10px]" style={{ color: '#4a7a9b' }}>
            <Calendar size={9} /> {p.due.slice(5)}
          </span>
        </div>
      </div>
    </div>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function ProjectsV2() {
  const toast = useToast()
  const [projects, setProjects] = useState(PROJECTS)
  const [search, setSearch]     = useState('')
  const [statFilter, setStat]   = useState('all')
  const [view, setView]         = useState('grid')
  const [detail, setDetail]     = useState(null)

  const filtered = useMemo(() => {
    let d = [...projects]
    if (search) d = d.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.key.toLowerCase().includes(search.toLowerCase()))
    if (statFilter !== 'all') d = d.filter(p => p.status === statFilter)
    return d
  }, [projects, search, statFilter])

  function toggleStar(id) {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, starred: !p.starred } : p))
  }

  const stats = [
    { label: 'Active Projects', value: projects.filter(p => p.status === 'active').length, color: '#00c8ff', icon: Layers },
    { label: 'Completed',       value: projects.filter(p => p.status === 'completed').length, color: '#00e896', icon: CheckCircle2 },
    { label: 'In Review',       value: projects.filter(p => p.status === 'review').length, color: '#8b5cf6', icon: Clock },
    { label: 'Avg Progress',    value: Math.round(projects.reduce((s,p)=>s+p.progress,0)/projects.length) + '%', color: '#f59e0b', icon: TrendingUp },
  ]

  return (
    <div className="p-5 space-y-4 v2-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[9px] font-black tracking-[.2em] mb-1" style={{ color: '#2c5472' }}>WORKSPACE</div>
          <h1 className="text-2xl font-black text-white">Projects</h1>
          <p className="text-sm mt-0.5" style={{ color: '#4a7a9b' }}>{projects.length} projects across all teams</p>
        </div>
        <button onClick={() => toast.info('New project')} className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold v2-btn">
          <Plus size={14} /> New Project
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {stats.map(s => (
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
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#2c5472' }} />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search projects…" className="pl-9 pr-3 h-9 text-sm w-52 v2-input" />
          </div>
          <select value={statFilter} onChange={e => setStat(e.target.value)}
            className="h-9 px-3 text-xs rounded-xl v2-input appearance-none">
            <option value="all">All Status</option>
            {Object.entries(STATUS_CFG).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
          {(search || statFilter !== 'all') && (
            <button onClick={() => { setSearch(''); setStat('all') }}
              className="h-9 px-3 text-xs font-semibold rounded-xl v2-btn-ghost flex items-center gap-1.5">
              <X size={12} /> Clear
            </button>
          )}
        </div>
        <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: 'rgba(0,30,70,.6)', border: '1px solid rgba(0,140,220,.12)' }}>
          {[['grid', LayoutGrid], ['board', GitBranch]].map(([v, Icon]) => (
            <button key={v} onClick={() => setView(v)}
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
          {filtered.map(p => (
            <ProjectCard key={p.id} p={p} onToggleStar={toggleStar} onOpen={setDetail} />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-3 v2-card py-16 text-center">
              <Layers size={28} className="mx-auto mb-3" style={{ color: '#2c5472' }} />
              <p className="font-bold text-white">No projects found</p>
              <p className="text-sm mt-1" style={{ color: '#4a7a9b' }}>Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      )}

      {/* Kanban board view */}
      {view === 'board' && (
        <div className="grid grid-cols-4 gap-3">
          {KANBAN_COLS.map(col => {
            const colProjects = filtered.filter(p => p.status === col.key)
            const cfg = STATUS_CFG[col.key]
            return (
              <div key={col.key} className="v2-card p-3 flex flex-col" style={{ minHeight: '400px' }}>
                <div className="flex items-center justify-between mb-3 px-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ background: cfg.color, boxShadow: `0 0 5px ${cfg.color}` }} />
                    <span className="text-[10px] font-black tracking-widest" style={{ color: '#4a7a9b' }}>{col.label}</span>
                  </div>
                  <span className="text-[10px] font-black px-1.5 rounded-full" style={{ background: cfg.bg, color: cfg.color }}>
                    {colProjects.length}
                  </span>
                </div>
                <div className="space-y-2 flex-1">
                  {colProjects.map(p => (
                    <div key={p.id} onClick={() => setDetail(p)}
                      className="p-3 rounded-xl cursor-pointer transition-all group"
                      style={{ background: 'rgba(0,20,50,.5)', border: `1px solid ${p.color}1e` }}
                      onMouseEnter={e => e.currentTarget.style.borderColor = `${p.color}40`}
                      onMouseLeave={e => e.currentTarget.style.borderColor = `${p.color}1e`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-[9px] font-black px-1.5 py-0.5 rounded"
                          style={{ background: `${p.color}18`, color: p.color }}>{p.key}</span>
                        {p.starred && <Star size={11} fill="#f59e0b" style={{ color: '#f59e0b' }} />}
                      </div>
                      <div className="text-xs font-bold text-white leading-tight mb-2">{p.name}</div>
                      <div className="v2-track h-1 mb-2">
                        <div className="h-1 rounded" style={{ width: `${p.progress}%`, background: p.color, boxShadow: `0 0 5px ${p.color}80` }} />
                      </div>
                      <div className="flex items-center justify-between">
                        <TeamStack team={p.team} max={3} />
                        <span className="text-[9px]" style={{ color: '#4a7a9b' }}>{p.done}/{p.tasks}</span>
                      </div>
                    </div>
                  ))}
                  {colProjects.length === 0 && (
                    <div className="text-center py-8 text-[10px]" style={{ color: '#1e3d55' }}>No projects</div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Detail modal */}
      {detail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDetail(null)} />
          <div className="relative z-10 w-full max-w-lg v2-card p-6 v2-slide-up" style={{ borderColor: `${detail.color}40` }}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center font-mono text-xs font-black"
                  style={{ background: `${detail.color}18`, border: `1px solid ${detail.color}30`, color: detail.color }}>
                  {detail.key}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-black text-white text-lg">{detail.name}</h3>
                    {detail.starred && <Star size={14} fill="#f59e0b" style={{ color: '#f59e0b' }} />}
                  </div>
                  <StatusPill status={detail.status} />
                </div>
              </div>
              <button onClick={() => setDetail(null)} className="w-8 h-8 rounded-xl flex items-center justify-center v2-btn-ghost">
                <X size={14} style={{ color: '#4a7a9b' }} />
              </button>
            </div>

            <p className="text-sm mb-5 leading-relaxed" style={{ color: '#6b9dbf' }}>{detail.desc}</p>

            {/* Progress */}
            <div className="mb-5">
              <div className="flex justify-between text-xs mb-1.5">
                <span style={{ color: '#4a7a9b' }}>Overall progress</span>
                <span className="font-black font-mono" style={{ color: detail.color }}>{detail.progress}%</span>
              </div>
              <div className="v2-track h-2.5">
                <div className="h-2.5 rounded transition-all duration-700"
                  style={{ width: `${detail.progress}%`, background: `linear-gradient(90deg,${detail.color}80,${detail.color})`, boxShadow: `0 0 10px ${detail.color}60` }} />
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-4 gap-2 mb-5">
              {[
                { label: 'Tasks',    val: detail.tasks },
                { label: 'Done',     val: detail.done,  color: '#00e896' },
                { label: 'Priority', val: PRIORITY_CFG[detail.priority].label, color: PRIORITY_CFG[detail.priority].color },
                { label: 'Due',      val: detail.due.slice(5) },
              ].map(s => (
                <div key={s.label} className="p-2.5 rounded-xl text-center" style={{ background: 'rgba(0,30,70,.5)', border: '1px solid rgba(0,100,180,.15)' }}>
                  <div className="text-sm font-black font-mono" style={{ color: s.color || '#fff' }}>{s.val}</div>
                  <div className="text-[9px] font-semibold mt-0.5" style={{ color: '#2c5472' }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Team */}
            <div className="mb-5">
              <div className="text-[9px] font-black tracking-widest mb-2" style={{ color: '#2c5472' }}>TEAM MEMBERS</div>
              <div className="flex flex-wrap gap-2">
                {detail.team.map(m => (
                  <div key={m} className="flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-full"
                    style={{ background: 'rgba(0,40,90,.6)', border: '1px solid rgba(0,140,220,.15)' }}>
                    <Avatar idx={MEMBERS[m].idx} name={MEMBERS[m].name} size={20} />
                    <span className="text-[10px] font-semibold" style={{ color: '#cde8f8' }}>{MEMBERS[m].name.split(' ')[0]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <button onClick={() => { toast.success(`Opened ${detail.name}`); setDetail(null) }}
                className="flex-1 py-2.5 rounded-xl text-xs font-black text-white v2-btn">
                Open Project
              </button>
              <button onClick={() => setDetail(null)} className="flex-1 py-2.5 rounded-xl text-xs font-bold v2-btn-ghost">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
