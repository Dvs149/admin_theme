import { useState, useMemo, useEffect } from 'react'
import {
  AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts'
import {
  Server, Cpu, HardDrive, Activity, Wifi, RefreshCw, Plus,
  CheckCircle2, AlertTriangle, XCircle, Database, Cloud, Globe, Zap
} from 'lucide-react'
import { useToast } from '../../context/ToastContext'

// ── Data ─────────────────────────────────────────────────────────────────────
const ACCENT = '#00e5b0'

const TOOLTIP = {
  contentStyle: { background: '#081528', border: '1px solid rgba(0,180,255,.2)', borderRadius: 10, color: '#cde8f8', fontSize: 11 },
  itemStyle: { color: '#cde8f8' },
  labelStyle: { color: '#4a7a9b' },
}

const REGIONS = ['us-east-1', 'us-west-2', 'eu-central-1', 'ap-south-1', 'sa-east-1']
const TYPES = ['Web', 'API', 'Database', 'Cache', 'Worker', 'Load Balancer']

const SERVERS = Array.from({ length: 14 }, (_, i) => {
  const cpu = Math.round(8 + Math.random() * 88)
  const mem = Math.round(20 + Math.random() * 75)
  const status = cpu > 90 ? 'critical' : cpu > 75 ? 'warning' : 'healthy'
  return {
    id: `srv-${String(i + 1).padStart(2, '0')}`,
    name: `${TYPES[i % TYPES.length].toLowerCase().replace(' ', '-')}-${String(i + 1).padStart(2, '0')}`,
    type: TYPES[i % TYPES.length],
    region: REGIONS[i % REGIONS.length],
    cpu, mem,
    disk: Math.round(30 + Math.random() * 60),
    uptime: (99 + Math.random()).toFixed(2),
    status,
  }
})

const STATUS_CFG = {
  healthy:  { color: '#00e896', bg: 'rgba(0,232,150,.1)',  border: 'rgba(0,232,150,.25)',  label: 'Healthy',  icon: CheckCircle2 },
  warning:  { color: '#f59e0b', bg: 'rgba(245,158,11,.1)', border: 'rgba(245,158,11,.25)', label: 'Warning',  icon: AlertTriangle },
  critical: { color: '#ff2d55', bg: 'rgba(255,45,85,.1)',  border: 'rgba(255,45,85,.25)',  label: 'Critical', icon: XCircle },
}

const SERVICES = [
  { name: 'API Gateway',     icon: Globe,    status: 'operational', latency: 42 },
  { name: 'PostgreSQL',      icon: Database, status: 'operational', latency: 8 },
  { name: 'Redis Cache',     icon: Zap,      status: 'operational', latency: 2 },
  { name: 'Object Storage',  icon: Cloud,    status: 'degraded',    latency: 180 },
  { name: 'Message Queue',   icon: Activity, status: 'operational', latency: 14 },
  { name: 'CDN Edge',        icon: Wifi,     status: 'operational', latency: 28 },
]

const SVC_CFG = {
  operational: { color: '#00e896', label: 'Operational' },
  degraded:    { color: '#f59e0b', label: 'Degraded' },
  down:        { color: '#ff2d55', label: 'Down' },
}

const genTraffic = () => Array.from({ length: 24 }, (_, i) => ({
  h: `${i}:00`,
  in: Math.round(200 + Math.sin(i * 0.5) * 120 + Math.random() * 60),
  out: Math.round(140 + Math.sin(i * 0.45) * 90 + Math.random() * 40),
}))

function SectionLabel({ children }) {
  return <div className="text-[9px] font-black tracking-[.25em] mb-3" style={{ color: '#2c5472' }}>{children}</div>
}

function Bar({ value, color }) {
  const c = value > 90 ? '#ff2d55' : value > 75 ? '#f59e0b' : color
  return (
    <div className="v2-track h-1.5 w-full">
      <div className="h-1.5 rounded transition-all duration-700"
        style={{ width: `${value}%`, background: `linear-gradient(90deg,${c}80,${c})`, boxShadow: `0 0 6px ${c}60` }} />
    </div>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function InfrastructureV2() {
  const toast = useToast()
  const [servers, setServers] = useState(SERVERS)
  const [filter, setFilter] = useState('all')
  const [traffic, setTraffic] = useState(genTraffic)

  useEffect(() => {
    const t = setInterval(() => setTraffic(genTraffic), 4000)
    return () => clearInterval(t)
  }, [])

  const filtered = useMemo(
    () => filter === 'all' ? servers : servers.filter(s => s.status === filter),
    [servers, filter]
  )

  function refresh() {
    setServers(prev => prev.map(s => {
      const cpu = Math.round(8 + Math.random() * 88)
      return { ...s, cpu, mem: Math.round(20 + Math.random() * 75), status: cpu > 90 ? 'critical' : cpu > 75 ? 'warning' : 'healthy' }
    }))
    toast.success('Metrics refreshed')
  }

  const avgCpu = Math.round(servers.reduce((s, x) => s + x.cpu, 0) / servers.length)
  const avgMem = Math.round(servers.reduce((s, x) => s + x.mem, 0) / servers.length)
  const stats = [
    { label: 'Servers Online', value: `${servers.filter(s => s.status !== 'critical').length}/${servers.length}`, color: '#00e896', icon: Server },
    { label: 'Avg CPU Load',   value: `${avgCpu}%`, color: '#00c8ff', icon: Cpu },
    { label: 'Avg Memory',     value: `${avgMem}%`, color: '#8b5cf6', icon: HardDrive },
    { label: 'Network I/O',    value: '1.4 Gb/s', color: '#f59e0b', icon: Activity },
  ]

  return (
    <div className="p-5 space-y-4 v2-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[9px] font-black tracking-[.2em] mb-1" style={{ color: '#2c5472' }}>SYSTEM</div>
          <h1 className="text-2xl font-black text-white">Infrastructure</h1>
          <p className="text-sm mt-0.5" style={{ color: '#4a7a9b' }}>{servers.length} instances across {REGIONS.length} regions</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={refresh} className="flex items-center gap-1.5 px-3 h-9 rounded-xl text-xs font-semibold v2-btn-ghost">
            <RefreshCw size={13} /> Refresh
          </button>
          <button onClick={() => toast.info('Provision new instance')} className="flex items-center gap-1.5 px-4 h-9 rounded-xl text-sm font-bold v2-btn">
            <Plus size={14} /> Provision
          </button>
        </div>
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
        {/* Network traffic chart */}
        <div className="col-span-2 v2-card v2-card-teal p-4">
          <div className="flex items-center justify-between mb-3">
            <SectionLabel>NETWORK TRAFFIC — LAST 24H</SectionLabel>
            <div className="flex items-center gap-4">
              {[['#00e5b0', 'Inbound'], ['#00c8ff', 'Outbound']].map(([c, l]) => (
                <div key={l} className="flex items-center gap-1.5 text-[10px]">
                  <span className="w-3 h-0.5 inline-block rounded" style={{ background: c, boxShadow: `0 0 4px ${c}` }} />
                  <span style={{ color: '#4a7a9b' }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={traffic} margin={{ top: 5, right: 5, left: -12, bottom: 0 }}>
              <defs>
                {[['inG', '#00e5b0'], ['outG', '#00c8ff']].map(([id, c]) => (
                  <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={c} stopOpacity={0.25} />
                    <stop offset="95%" stopColor={c} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,100,180,.1)" />
              <XAxis dataKey="h" tick={{ fill: '#2c5472', fontSize: 9 }} axisLine={false} tickLine={false} interval={3} />
              <YAxis tick={{ fill: '#2c5472', fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}M`} />
              <Tooltip {...TOOLTIP} formatter={v => [`${v} Mb/s`, '']} />
              <Area type="monotone" dataKey="in" name="Inbound" stroke="#00e5b0" fill="url(#inG)" strokeWidth={2} dot={false} style={{ filter: 'drop-shadow(0 0 4px rgba(0,229,176,.5))' }} />
              <Area type="monotone" dataKey="out" name="Outbound" stroke="#00c8ff" fill="url(#outG)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Service health */}
        <div className="v2-card v2-card-green p-4">
          <SectionLabel>SERVICE HEALTH</SectionLabel>
          <div className="space-y-2.5">
            {SERVICES.map(svc => {
              const cfg = SVC_CFG[svc.status]
              return (
                <div key={svc.name} className="flex items-center gap-2.5 p-2 rounded-lg" style={{ background: 'rgba(0,20,50,.4)' }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: `${cfg.color}15`, border: `1px solid ${cfg.color}25` }}>
                    <svc.icon size={14} style={{ color: cfg.color }} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-white truncate">{svc.name}</div>
                    <div className="text-[10px]" style={{ color: '#4a7a9b' }}>{svc.latency}ms latency</div>
                  </div>
                  <span className="w-2 h-2 rounded-full v2-pulse-dot shrink-0" style={{ background: cfg.color, boxShadow: `0 0 6px ${cfg.color}` }} />
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Server list */}
      <div className="v2-card p-4">
        <div className="flex items-center justify-between mb-3">
          <SectionLabel>COMPUTE INSTANCES</SectionLabel>
          <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: 'rgba(0,30,70,.6)', border: '1px solid rgba(0,140,220,.12)' }}>
            {['all', 'healthy', 'warning', 'critical'].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className="px-2.5 h-6 rounded-lg text-[10px] font-bold capitalize transition-all"
                style={filter === f ? { background: `${ACCENT}25`, color: ACCENT } : { color: '#4a7a9b' }}>
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto v2-scroll">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[10px] font-black tracking-wider" style={{ color: '#2c5472' }}>
                <th className="pb-2 pl-1">INSTANCE</th>
                <th className="pb-2">TYPE</th>
                <th className="pb-2">REGION</th>
                <th className="pb-2 w-32">CPU</th>
                <th className="pb-2 w-32">MEMORY</th>
                <th className="pb-2">UPTIME</th>
                <th className="pb-2 pr-1">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => {
                const cfg = STATUS_CFG[s.status]
                return (
                  <tr key={s.id} className="border-t" style={{ borderColor: 'rgba(0,100,180,.08)' }}>
                    <td className="py-2.5 pl-1">
                      <div className="font-mono text-xs font-bold text-white">{s.name}</div>
                      <div className="text-[10px]" style={{ color: '#2c5472' }}>{s.id}</div>
                    </td>
                    <td className="py-2.5"><span className="text-xs" style={{ color: '#6b9dbf' }}>{s.type}</span></td>
                    <td className="py-2.5"><span className="font-mono text-[11px]" style={{ color: '#4a7a9b' }}>{s.region}</span></td>
                    <td className="py-2.5 pr-3">
                      <div className="flex items-center gap-2">
                        <Bar value={s.cpu} color="#00c8ff" />
                        <span className="font-mono text-[11px] w-8 text-right" style={{ color: '#cde8f8' }}>{s.cpu}%</span>
                      </div>
                    </td>
                    <td className="py-2.5 pr-3">
                      <div className="flex items-center gap-2">
                        <Bar value={s.mem} color="#8b5cf6" />
                        <span className="font-mono text-[11px] w-8 text-right" style={{ color: '#cde8f8' }}>{s.mem}%</span>
                      </div>
                    </td>
                    <td className="py-2.5"><span className="font-mono text-[11px]" style={{ color: '#00e896' }}>{s.uptime}%</span></td>
                    <td className="py-2.5 pr-1">
                      <span className="inline-flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-full"
                        style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.border}` }}>
                        <cfg.icon size={10} /> {cfg.label}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
