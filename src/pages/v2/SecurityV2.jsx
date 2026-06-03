import { useState, useMemo } from 'react'
import {
  Shield, ShieldAlert, Lock, Eye, Ban,
  Activity, Globe, UserCheck, KeyRound, Bug, CheckCircle2, XCircle, RefreshCw
} from 'lucide-react'
import { useToast } from '../../context/ToastContext'

const ACCENT = '#ff2d55'

const SEV_CFG = {
  critical: { color: '#ff2d55', bg: 'rgba(255,45,85,.1)',  label: 'Critical' },
  high:     { color: '#f59e0b', bg: 'rgba(245,158,11,.1)', label: 'High' },
  medium:   { color: '#00c8ff', bg: 'rgba(0,200,255,.1)',  label: 'Medium' },
  low:      { color: '#6b9dbf', bg: 'rgba(107,157,191,.1)',label: 'Low' },
}

const EVENTS = [
  { id: 1, type: 'Brute-force attempt blocked',     ip: '203.0.113.42',  loc: 'Unknown',         sev: 'critical', time: '2 min ago',  icon: Ban },
  { id: 2, type: 'New admin login',                 ip: '49.36.220.11',  loc: 'Mumbai, IN',      sev: 'low',      time: '14 min ago', icon: UserCheck },
  { id: 3, type: 'Suspicious API rate spike',       ip: '198.51.100.7',  loc: 'Frankfurt, DE',   sev: 'high',     time: '38 min ago', icon: Activity },
  { id: 4, type: 'Failed MFA challenge',            ip: '172.16.0.55',   loc: 'San Jose, US',    sev: 'medium',   time: '1 hr ago',   icon: KeyRound },
  { id: 5, type: 'Malware signature detected',      ip: '192.0.2.180',   loc: 'Unknown',         sev: 'critical', time: '2 hr ago',   icon: Bug },
  { id: 6, type: 'Permission escalation review',    ip: '10.0.4.21',     loc: 'Internal',        sev: 'medium',   time: '3 hr ago',   icon: Eye },
  { id: 7, type: 'TLS certificate renewed',         ip: '—',             loc: 'System',          sev: 'low',      time: '5 hr ago',   icon: Lock },
]

const CHECKS = [
  { label: 'Two-factor authentication', pass: true },
  { label: 'TLS 1.3 enforced',          pass: true },
  { label: 'WAF rules up to date',      pass: true },
  { label: 'Secrets rotation (90d)',    pass: false },
  { label: 'SOC 2 audit logging',       pass: true },
  { label: 'Dependency vulnerabilities',pass: false },
  { label: 'Zero-trust network policy', pass: true },
]

function SectionLabel({ children }) {
  return <div className="text-[9px] font-black tracking-[.25em] mb-3" style={{ color: '#2c5472' }}>{children}</div>
}

function ScoreRing({ value }) {
  const r = 52, circ = 2 * Math.PI * r
  const color = value >= 80 ? '#00e896' : value >= 60 ? '#f59e0b' : '#ff2d55'
  return (
    <div className="relative" style={{ width: 130, height: 130 }}>
      <svg width="130" height="130" className="-rotate-90">
        <circle cx="65" cy="65" r={r} fill="none" stroke="rgba(0,60,120,.4)" strokeWidth="8" />
        <circle cx="65" cy="65" r={r} fill="none" stroke={color} strokeWidth="8" strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={circ - (value / 100) * circ}
          style={{ filter: `drop-shadow(0 0 6px ${color})`, transition: 'stroke-dashoffset 1s ease' }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-black font-mono text-white" style={{ textShadow: `0 0 18px ${color}60` }}>{value}</span>
        <span className="text-[9px] font-bold tracking-wider" style={{ color: '#4a7a9b' }}>SCORE</span>
      </div>
    </div>
  )
}

export default function SecurityV2() {
  const toast = useToast()
  const [sevFilter, setSevFilter] = useState('all')
  const [checks, setChecks] = useState(CHECKS)

  const filtered = useMemo(
    () => sevFilter === 'all' ? EVENTS : EVENTS.filter(e => e.sev === sevFilter),
    [sevFilter]
  )
  const passed = checks.filter(c => c.pass).length
  const score = Math.round((passed / checks.length) * 100)

  const stats = [
    { label: 'Threats Blocked',  value: '1,284', color: '#ff2d55', icon: ShieldAlert },
    { label: 'Active Sessions',  value: 342,     color: '#00c8ff', icon: UserCheck },
    { label: 'Open Vulns',       value: checks.filter(c => !c.pass).length, color: '#f59e0b', icon: Bug },
    { label: 'Firewall Rules',   value: 218,     color: '#00e896', icon: Shield },
  ]

  return (
    <div className="p-5 space-y-4 v2-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[9px] font-black tracking-[.2em] mb-1" style={{ color: '#2c5472' }}>SYSTEM</div>
          <h1 className="text-2xl font-black text-white">Security</h1>
          <p className="text-sm mt-0.5" style={{ color: '#4a7a9b' }}>Threat monitoring & compliance posture</p>
        </div>
        <button onClick={() => toast.success('Security scan started')} className="flex items-center gap-1.5 px-4 h-9 rounded-xl text-sm font-bold v2-btn">
          <RefreshCw size={14} /> Run Scan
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
        {/* Security posture */}
        <div className="v2-card p-5 flex flex-col items-center justify-center" style={{ borderColor: `${ACCENT}22` }}>
          <SectionLabel>SECURITY POSTURE</SectionLabel>
          <ScoreRing value={score} />
          <div className="text-center mt-3">
            <div className="text-sm font-bold text-white">{score >= 80 ? 'Good standing' : score >= 60 ? 'Needs attention' : 'At risk'}</div>
            <div className="text-[11px] mt-0.5" style={{ color: '#4a7a9b' }}>{passed} of {checks.length} checks passing</div>
          </div>
        </div>

        {/* Compliance checks */}
        <div className="col-span-2 v2-card p-4">
          <SectionLabel>COMPLIANCE CHECKS</SectionLabel>
          <div className="grid grid-cols-2 gap-2">
            {checks.map((c, i) => (
              <button key={c.label} onClick={() => { setChecks(p => p.map((x, j) => j === i ? { ...x, pass: !x.pass } : x)); toast.info(c.pass ? `Flagged: ${c.label}` : `Resolved: ${c.label}`) }}
                className="flex items-center gap-2.5 p-2.5 rounded-xl text-left transition-all"
                style={{ background: 'rgba(0,20,50,.4)', border: `1px solid ${c.pass ? 'rgba(0,232,150,.15)' : 'rgba(255,45,85,.18)'}` }}>
                {c.pass
                  ? <CheckCircle2 size={16} style={{ color: '#00e896' }} className="shrink-0" />
                  : <XCircle size={16} style={{ color: '#ff2d55' }} className="shrink-0" />}
                <span className="text-xs font-semibold flex-1" style={{ color: c.pass ? '#cde8f8' : '#f87171' }}>{c.label}</span>
                <span className="text-[9px] font-black px-1.5 py-0.5 rounded"
                  style={{ background: c.pass ? 'rgba(0,232,150,.12)' : 'rgba(255,45,85,.12)', color: c.pass ? '#00e896' : '#ff2d55' }}>
                  {c.pass ? 'PASS' : 'FAIL'}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Threat feed */}
      <div className="v2-card p-4">
        <div className="flex items-center justify-between mb-3">
          <SectionLabel>LIVE THREAT FEED</SectionLabel>
          <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: 'rgba(0,30,70,.6)', border: '1px solid rgba(0,140,220,.12)' }}>
            {['all', 'critical', 'high', 'medium', 'low'].map(f => (
              <button key={f} onClick={() => setSevFilter(f)}
                className="px-2.5 h-6 rounded-lg text-[10px] font-bold capitalize transition-all"
                style={sevFilter === f ? { background: `${ACCENT}22`, color: ACCENT } : { color: '#4a7a9b' }}>
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          {filtered.map(e => {
            const cfg = SEV_CFG[e.sev]
            return (
              <div key={e.id} className="flex items-center gap-3 p-3 rounded-xl"
                style={{ background: 'rgba(0,20,50,.4)', border: `1px solid ${cfg.color}1e` }}>
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: cfg.bg, border: `1px solid ${cfg.color}30` }}>
                  <e.icon size={15} style={{ color: cfg.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-white">{e.type}</div>
                  <div className="flex items-center gap-3 text-[10px] mt-0.5" style={{ color: '#4a7a9b' }}>
                    <span className="font-mono">{e.ip}</span>
                    <span className="flex items-center gap-1"><Globe size={9} /> {e.loc}</span>
                  </div>
                </div>
                <span className="text-[9px] font-black px-2 py-0.5 rounded-full shrink-0"
                  style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.color}30` }}>
                  {cfg.label}
                </span>
                <span className="text-[10px] shrink-0 w-20 text-right" style={{ color: '#2c5472' }}>{e.time}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
