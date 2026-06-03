import { useState, useMemo } from 'react'
import {
  BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Cell
} from 'recharts'
import {
  FileText, Plus, Search, Download, Clock, CheckCircle2, Loader2,
  FileBarChart, FileSpreadsheet, FilePieChart, Star, MoreHorizontal
} from 'lucide-react'
import { useToast } from '../../context/ToastContext'

const ACCENT = '#e879f9'
const TOOLTIP = {
  contentStyle: { background: '#081528', border: '1px solid rgba(0,180,255,.2)', borderRadius: 10, color: '#cde8f8', fontSize: 11 },
  itemStyle: { color: '#cde8f8' },
  labelStyle: { color: '#4a7a9b' },
}

const TYPE_CFG = {
  financial: { color: '#00e896', icon: FileBarChart,   label: 'Financial' },
  sales:     { color: '#00c8ff', icon: FilePieChart,   label: 'Sales' },
  analytics: { color: '#8b5cf6', icon: FileSpreadsheet, label: 'Analytics' },
  ops:       { color: '#f59e0b', icon: FileText,        label: 'Operations' },
}

const ST_CFG = {
  ready:    { color: '#00e896', label: 'Ready',      icon: CheckCircle2 },
  running:  { color: '#00c8ff', label: 'Generating', icon: Loader2 },
  scheduled:{ color: '#f59e0b', label: 'Scheduled',  icon: Clock },
}

const REPORTS = [
  { id: 1, name: 'Q2 Financial Summary',      type: 'financial', status: 'ready',     size: '2.4 MB', date: '2026-05-30', author: 'Tony Stark',   starred: true },
  { id: 2, name: 'Monthly Sales Performance', type: 'sales',     status: 'ready',     size: '1.8 MB', date: '2026-05-29', author: 'Priya Sharma', starred: true },
  { id: 3, name: 'User Engagement Analytics', type: 'analytics', status: 'running',   size: '—',      date: '2026-05-31', author: 'Raj Patel',    starred: false },
  { id: 4, name: 'Infrastructure Costs',      type: 'ops',       status: 'ready',     size: '940 KB', date: '2026-05-28', author: 'Sneha Mehta',  starred: false },
  { id: 5, name: 'Weekly Revenue Breakdown',  type: 'financial', status: 'scheduled', size: '—',      date: '2026-06-02', author: 'Tony Stark',   starred: false },
  { id: 6, name: 'Conversion Funnel Report',  type: 'sales',     status: 'ready',     size: '1.2 MB', date: '2026-05-27', author: 'Arjun Verma',  starred: true },
  { id: 7, name: 'Churn & Retention Cohorts', type: 'analytics', status: 'ready',     size: '3.1 MB', date: '2026-05-26', author: 'Emma Wilson',  starred: false },
  { id: 8, name: 'Server Uptime Audit',       type: 'ops',       status: 'scheduled', size: '—',      date: '2026-06-05', author: 'Raj Patel',    starred: false },
]

const VOLUME = [
  { m: 'Jan', reports: 24 }, { m: 'Feb', reports: 31 }, { m: 'Mar', reports: 28 },
  { m: 'Apr', reports: 42 }, { m: 'May', reports: 56 }, { m: 'Jun', reports: 38 },
]
const BAR_COLORS = ['#8b5cf6', '#00c8ff', '#00e896', '#f59e0b', '#e879f9', '#00e5b0']

function SectionLabel({ children }) {
  return <div className="text-[9px] font-black tracking-[.25em] mb-3" style={{ color: '#2c5472' }}>{children}</div>
}

export default function ReportsV2() {
  const toast = useToast()
  const [reports, setReports] = useState(REPORTS)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')

  const filtered = useMemo(() => {
    let d = [...reports]
    if (search) d = d.filter(r => r.name.toLowerCase().includes(search.toLowerCase()))
    if (typeFilter !== 'all') d = d.filter(r => r.type === typeFilter)
    return d
  }, [reports, search, typeFilter])

  function toggleStar(id) {
    setReports(prev => prev.map(r => r.id === id ? { ...r, starred: !r.starred } : r))
  }

  const stats = [
    { label: 'Total Reports',   value: reports.length, color: '#e879f9', icon: FileText },
    { label: 'Ready',           value: reports.filter(r => r.status === 'ready').length, color: '#00e896', icon: CheckCircle2 },
    { label: 'Scheduled',       value: reports.filter(r => r.status === 'scheduled').length, color: '#f59e0b', icon: Clock },
    { label: 'Generated (Jun)', value: 38, color: '#00c8ff', icon: FileBarChart },
  ]

  return (
    <div className="p-5 space-y-4 v2-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[9px] font-black tracking-[.2em] mb-1" style={{ color: '#2c5472' }}>SYSTEM</div>
          <h1 className="text-2xl font-black text-white">Reports</h1>
          <p className="text-sm mt-0.5" style={{ color: '#4a7a9b' }}>Generate, schedule & export insights</p>
        </div>
        <button onClick={() => toast.info('New report builder')} className="flex items-center gap-1.5 px-4 h-9 rounded-xl text-sm font-bold v2-btn">
          <Plus size={14} /> New Report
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

      <div className="grid grid-cols-3 gap-4">
        {/* Volume chart */}
        <div className="col-span-2 v2-card p-4" style={{ borderColor: `${ACCENT}22` }}>
          <SectionLabel>REPORTS GENERATED — LAST 6 MONTHS</SectionLabel>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={VOLUME} margin={{ top: 5, right: 5, left: -14, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,100,180,.1)" vertical={false} />
              <XAxis dataKey="m" tick={{ fill: '#2c5472', fontSize: 9 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#2c5472', fontSize: 9 }} axisLine={false} tickLine={false} />
              <Tooltip {...TOOLTIP} cursor={{ fill: 'rgba(232,121,249,.06)' }} formatter={v => [`${v} reports`, '']} />
              <Bar dataKey="reports" radius={[6, 6, 0, 0]} maxBarSize={42}>
                {VOLUME.map((_, i) => <Cell key={i} fill={BAR_COLORS[i % BAR_COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Templates */}
        <div className="v2-card p-4" style={{ borderColor: `${ACCENT}22` }}>
          <SectionLabel>QUICK TEMPLATES</SectionLabel>
          <div className="space-y-2">
            {Object.entries(TYPE_CFG).map(([k, cfg]) => (
              <button key={k} onClick={() => toast.success(`Creating ${cfg.label} report`)}
                className="w-full flex items-center gap-2.5 p-2.5 rounded-xl transition-all group text-left"
                style={{ background: 'rgba(0,20,50,.4)', border: '1px solid rgba(0,100,180,.1)' }}>
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: `${cfg.color}15`, border: `1px solid ${cfg.color}25` }}>
                  <cfg.icon size={15} style={{ color: cfg.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-white">{cfg.label} Report</div>
                  <div className="text-[10px]" style={{ color: '#4a7a9b' }}>Pre-built template</div>
                </div>
                <Plus size={14} style={{ color: '#2c5472' }} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Report library */}
      <div className="v2-card p-4">
        <div className="flex items-center justify-between mb-3 gap-3 flex-wrap">
          <SectionLabel>REPORT LIBRARY</SectionLabel>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#2c5472' }} />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search reports…" className="pl-9 pr-3 h-8 text-sm w-48 v2-input" />
            </div>
            <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
              className="h-8 px-3 text-xs rounded-xl v2-input appearance-none">
              <option value="all">All Types</option>
              {Object.entries(TYPE_CFG).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
          </div>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[10px] font-black tracking-wider" style={{ color: '#2c5472' }}>
              <th className="pb-2 pl-1">REPORT</th>
              <th className="pb-2">TYPE</th>
              <th className="pb-2">AUTHOR</th>
              <th className="pb-2">DATE</th>
              <th className="pb-2">SIZE</th>
              <th className="pb-2">STATUS</th>
              <th className="pb-2 pr-1 text-right">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => {
              const t = TYPE_CFG[r.type], st = ST_CFG[r.status]
              return (
                <tr key={r.id} className="border-t" style={{ borderColor: 'rgba(0,100,180,.08)' }}>
                  <td className="py-2.5 pl-1">
                    <div className="flex items-center gap-2.5">
                      <button onClick={() => toggleStar(r.id)} className="shrink-0">
                        <Star size={13} fill={r.starred ? '#f59e0b' : 'none'} style={{ color: r.starred ? '#f59e0b' : '#2c5472' }} />
                      </button>
                      <span className="text-xs font-bold text-white">{r.name}</span>
                    </div>
                  </td>
                  <td className="py-2.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px]" style={{ color: t.color }}>
                      <t.icon size={12} /> {t.label}
                    </span>
                  </td>
                  <td className="py-2.5"><span className="text-[11px]" style={{ color: '#6b9dbf' }}>{r.author}</span></td>
                  <td className="py-2.5"><span className="font-mono text-[11px]" style={{ color: '#4a7a9b' }}>{r.date}</span></td>
                  <td className="py-2.5"><span className="font-mono text-[11px]" style={{ color: '#4a7a9b' }}>{r.size}</span></td>
                  <td className="py-2.5">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold" style={{ color: st.color }}>
                      <st.icon size={11} className={r.status === 'running' ? 'animate-spin' : ''} /> {st.label}
                    </span>
                  </td>
                  <td className="py-2.5 pr-1">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => r.status === 'ready' ? toast.success(`Downloading ${r.name}`) : toast.info('Report not ready')}
                        className="w-7 h-7 rounded-lg flex items-center justify-center v2-btn-ghost" disabled={r.status !== 'ready'}>
                        <Download size={13} style={{ opacity: r.status === 'ready' ? 1 : 0.35 }} />
                      </button>
                      <button onClick={() => toast.info('More options')} className="w-7 h-7 rounded-lg flex items-center justify-center v2-btn-ghost">
                        <MoreHorizontal size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="py-12 text-center">
                <FileText size={26} className="mx-auto mb-2" style={{ color: '#2c5472' }} />
                <p className="text-sm" style={{ color: '#4a7a9b' }}>No reports match your search</p>
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
