import { useState, useEffect, useRef } from 'react'
import {
  Activity, Server, Database, Wifi, Shield, Cpu,
  AlertTriangle, CheckCircle, RefreshCw, Pause, Play, ArrowUpRight
} from 'lucide-react'
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts'
import { cn } from '../../utils/cn'

const TOOLTIP = {
  contentStyle: { background: '#081528', border: '1px solid rgba(0,180,255,.2)', borderRadius: 10, color: '#cde8f8', fontSize: 11 },
  itemStyle: { color: '#cde8f8' },
  labelStyle: { color: '#4a7a9b' },
}

const LOG_POOL = [
  { level: 'info',    msg: 'API request processed successfully',       src: 'api-gateway' },
  { level: 'success', msg: 'Database backup completed — 2.4 GB',       src: 'db-service' },
  { level: 'info',    msg: 'Cache hit rate: 99.2% — optimal',          src: 'cache-layer' },
  { level: 'warn',    msg: 'Memory usage at 88% on worker-03',         src: 'infra-monitor' },
  { level: 'info',    msg: 'New user registration completed',           src: 'auth-service' },
  { level: 'success', msg: 'SSL certificate renewed successfully',      src: 'tls-manager' },
  { level: 'info',    msg: 'CDN edge node synced — 14 regions',        src: 'cdn-service' },
  { level: 'warn',    msg: 'Rate limit approaching on endpoint /v2/ai', src: 'rate-limiter' },
  { level: 'info',    msg: 'Model inference completed in 124ms',        src: 'ai-engine' },
  { level: 'success', msg: 'Health check passed — all 12 services',    src: 'orchestrator' },
  { level: 'error',   msg: 'Connection timeout on replica-set-02',      src: 'db-cluster' },
  { level: 'info',    msg: 'Scheduled job executed: report-gen',        src: 'task-scheduler' },
  { level: 'success', msg: 'Deploy v2.4.2 rolled out to 100%',         src: 'deploy-agent' },
  { level: 'info',    msg: 'Payment processed — $1,240.00',             src: 'billing-svc' },
  { level: 'warn',    msg: 'Disk usage at 78% on storage-01',          src: 'storage-monitor' },
]

const SERVERS = [
  { id: 'US-EAST-1',  region: 'Virginia, USA',  cpu: 42, mem: 68, status: 'healthy', color: '#00e896' },
  { id: 'EU-WEST-1',  region: 'Frankfurt, DE',  cpu: 38, mem: 72, status: 'healthy', color: '#00e896' },
  { id: 'AP-SOUTH-1', region: 'Mumbai, IN',     cpu: 61, mem: 55, status: 'healthy', color: '#00e896' },
  { id: 'US-WEST-2',  region: 'Oregon, USA',    cpu: 29, mem: 44, status: 'healthy', color: '#00e896' },
  { id: 'EU-NORTH-1', region: 'Stockholm, SE',  cpu: 88, mem: 79, status: 'warning', color: '#f59e0b' },
  { id: 'AP-EAST-1',  region: 'Tokyo, JP',      cpu: 45, mem: 60, status: 'healthy', color: '#00e896' },
]

function genSlice(base, amp) { return { t: Date.now(), v: Math.max(0, base + (Math.random() - 0.5) * amp) } }

export default function LiveMonitorV2() {
  const MAX_PTS = 40
  const [paused, setPaused] = useState(false)
  const [cpuHist,  setCpuHist]  = useState(() => Array.from({ length: MAX_PTS }, () => genSlice(42, 20)))
  const [memHist,  setMemHist]  = useState(() => Array.from({ length: MAX_PTS }, () => genSlice(68, 14)))
  const [netHist,  setNetHist]  = useState(() => Array.from({ length: MAX_PTS }, () => genSlice(78, 18)))
  const [logs, setLogs] = useState(() => LOG_POOL.slice(0, 8).map((l, i) => ({ ...l, id: i, ts: `00:0${i}:00` })))
  const [alerts, setAlerts] = useState(2)
  const logId = useRef(100)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      setCpuHist(h => [...h.slice(1), genSlice(42, 22)])
      setMemHist(h => [...h.slice(1), genSlice(68, 14)])
      setNetHist(h => [...h.slice(1), genSlice(78, 18)])
      // random new log entry
      const entry = LOG_POOL[Math.floor(Math.random() * LOG_POOL.length)]
      const now = new Date()
      setLogs(l => [{
        ...entry,
        id: logId.current++,
        ts: now.toLocaleTimeString('en-US', { hour12: false }),
      }, ...l.slice(0, 19)])
    }, 1800)
    return () => clearInterval(id)
  }, [paused])

  const logColor = { info: '#00c8ff', success: '#00e896', warn: '#f59e0b', error: '#ff2d55' }
  const logBg    = { info: 'rgba(0,200,255,.06)', success: 'rgba(0,232,150,.06)', warn: 'rgba(245,158,11,.06)', error: 'rgba(255,45,85,.07)' }

  function SectionLabel({ children }) {
    return <div className="text-[9px] font-black tracking-[.25em] mb-3" style={{ color: '#2c5472' }}>{children}</div>
  }

  const chartData = cpuHist.map((c, i) => ({ i, cpu: +c.v.toFixed(1), mem: +memHist[i].v.toFixed(1), net: +netHist[i].v.toFixed(1) }))

  return (
    <div className="p-5 space-y-4 v2-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[9px] font-black tracking-[.2em] mb-1" style={{ color: '#2c5472' }}>REAL-TIME OPERATIONS</div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            Live Monitor
            <span className="flex items-center gap-1.5 text-[10px] font-black px-2 py-0.5 rounded-full"
              style={{ background: 'rgba(0,232,150,.12)', color: '#00e896', border: '1px solid rgba(0,232,150,.25)' }}>
              <span className="w-1.5 h-1.5 rounded-full v2-pulse-dot" style={{ background: '#00e896', display: 'inline-block' }} />
              LIVE
            </span>
          </h1>
          <p className="text-sm mt-0.5" style={{ color: '#4a7a9b' }}>
            Real-time infrastructure telemetry · Updates every 1.8s
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs px-2.5 py-1.5 rounded-xl font-semibold"
            style={{ background: 'rgba(255,45,85,.1)', color: '#ff2d55', border: '1px solid rgba(255,45,85,.2)' }}>
            {alerts} Active Alerts
          </span>
          <button onClick={() => setPaused(v => !v)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold v2-btn-ghost">
            {paused ? <><Play size={13} /> Resume</> : <><Pause size={13} /> Pause</>}
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold v2-btn">
            <RefreshCw size={13} className={!paused ? 'animate-spin' : ''} style={{ animationDuration: '3s' }} /> Syncing
          </button>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'CPU Usage',    value: cpuHist.at(-1).v.toFixed(1) + '%', color: '#00c8ff', icon: Cpu,      change: 'real-time' },
          { label: 'Memory Usage', value: memHist.at(-1).v.toFixed(1) + '%', color: '#8b5cf6', icon: Database, change: 'real-time' },
          { label: 'Network I/O',  value: netHist.at(-1).v.toFixed(1) + '%', color: '#f59e0b', icon: Wifi,     change: 'real-time' },
          { label: 'Active Alerts',value: alerts,                              color: '#ff2d55', icon: AlertTriangle, change: 'critical' },
        ].map(k => (
          <div key={k.label} className="v2-card p-4" style={{ borderColor: `${k.color}22` }}>
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: `${k.color}18`, border: `1px solid ${k.color}30` }}>
                <k.icon size={16} style={{ color: k.color, filter: `drop-shadow(0 0 5px ${k.color})` }} />
              </div>
              <span className="text-[9px] font-black px-1.5 py-0.5 rounded-full"
                style={{ background: `${k.color}12`, color: k.color, border: `1px solid ${k.color}25` }}>
                {k.change}
              </span>
            </div>
            <div className="text-xl font-black font-mono text-white"
              style={{ textShadow: `0 0 18px ${k.color}45` }}>{k.value}</div>
            <div className="text-[11px] mt-0.5" style={{ color: '#4a7a9b' }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Live charts */}
      <div className="v2-card v2-card-cyan p-4">
        <div className="flex items-center justify-between mb-3">
          <SectionLabel>SYSTEM PERFORMANCE — LIVE</SectionLabel>
          <div className="flex items-center gap-3">
            {[['#00c8ff','CPU'],['#8b5cf6','Memory'],['#f59e0b','Network']].map(([c,l]) => (
              <div key={l} className="flex items-center gap-1.5 text-[10px]">
                <span className="w-3 h-0.5 inline-block rounded" style={{ background: c, boxShadow: `0 0 4px ${c}` }} />
                <span style={{ color: '#4a7a9b' }}>{l}</span>
              </div>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
            <defs>
              {[['cG','#00c8ff'],['mG','#8b5cf6'],['nG','#f59e0b']].map(([id,c]) => (
                <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={c} stopOpacity={0.25} />
                  <stop offset="95%" stopColor={c} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <XAxis dataKey="i" hide />
            <YAxis domain={[0, 100]} tick={{ fill: '#2c5472', fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} width={32} />
            <Tooltip {...TOOLTIP} formatter={v => [`${v}%`, '']} />
            <Area type="monotone" dataKey="net" name="Network" stroke="#f59e0b" fill="url(#nG)" strokeWidth={1.5} dot={false} isAnimationActive={false} />
            <Area type="monotone" dataKey="mem" name="Memory"  stroke="#8b5cf6" fill="url(#mG)" strokeWidth={1.5} dot={false} isAnimationActive={false} />
            <Area type="monotone" dataKey="cpu" name="CPU"     stroke="#00c8ff" fill="url(#cG)" strokeWidth={2}   dot={false} isAnimationActive={false}
              style={{ filter: 'drop-shadow(0 0 4px rgba(0,200,255,.5))' }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Server grid + Log stream */}
      <div className="grid grid-cols-2 gap-4">
        {/* Server clusters */}
        <div className="v2-card p-4">
          <SectionLabel>SERVER CLUSTER STATUS</SectionLabel>
          <div className="grid grid-cols-2 gap-2">
            {SERVERS.map(s => (
              <div key={s.id} className="p-3 rounded-xl transition-all"
                style={{ background: 'rgba(0,20,50,.55)', border: `1px solid ${s.color}20` }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black text-white">{s.id}</span>
                  <span className="w-2 h-2 rounded-full"
                    style={{ background: s.color, boxShadow: `0 0 6px ${s.color}` }} />
                </div>
                <div className="text-[9px] mb-2" style={{ color: '#2c5472' }}>{s.region}</div>
                <div className="space-y-1.5">
                  {[['CPU', s.cpu, '#00c8ff'],['MEM', s.mem, s.color]].map(([l, v, c]) => (
                    <div key={l}>
                      <div className="flex justify-between text-[8px] mb-0.5">
                        <span style={{ color: '#2c5472' }}>{l}</span>
                        <span className="font-black" style={{ color: c }}>{v}%</span>
                      </div>
                      <div className="v2-track h-0.5">
                        <div className="h-0.5 rounded" style={{ width: `${v}%`, background: c, boxShadow: `0 0 4px ${c}60` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live log stream */}
        <div className="v2-card p-4 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <SectionLabel>LIVE LOG STREAM</SectionLabel>
            <span className="flex items-center gap-1 text-[9px] font-black" style={{ color: '#00e896' }}>
              <span className="w-1.5 h-1.5 rounded-full v2-pulse-dot" style={{ background: '#00e896', display: 'inline-block' }} />
              {paused ? 'PAUSED' : 'STREAMING'}
            </span>
          </div>
          <div className="flex-1 space-y-1 overflow-y-auto v2-scroll max-h-64"
            style={{ fontFamily: 'monospace' }}>
            {logs.map(log => (
              <div key={log.id} className="flex items-start gap-2 px-2 py-1.5 rounded-lg text-[10px] v2-fade-in"
                style={{ background: logBg[log.level] }}>
                <span className="shrink-0 font-black" style={{ color: logColor[log.level] }}>
                  {log.level.toUpperCase()}
                </span>
                <span className="flex-1 leading-relaxed" style={{ color: '#6b9dbf' }}>{log.msg}</span>
                <span className="shrink-0" style={{ color: '#2c5472' }}>{log.ts}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
