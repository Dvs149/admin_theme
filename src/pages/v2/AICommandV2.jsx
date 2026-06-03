import { useState, useEffect } from 'react'
import {
  Brain, Zap, Activity, TrendingUp, CheckCircle,
  Play, Pause, RefreshCw, Settings, ArrowUpRight,
  Cpu, Database, Clock, BarChart2
} from 'lucide-react'
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts'
import { cn } from '../../utils/cn'

const MODELS = [
  { name: 'GPT-5 Turbo',  version: 'v5.2', reqs: '1.24M', latency: '124ms', uptime: '99.9%', accuracy: 98.7, color: '#00c8ff',  status: 'active' },
  { name: 'DALL-E 3',     version: 'v3.1', reqs: '342K',  latency: '890ms', uptime: '99.7%', accuracy: 96.4, color: '#8b5cf6',  status: 'active' },
  { name: 'Whisper AI',   version: 'v2.4', reqs: '187K',  latency: '210ms', uptime: '99.8%', accuracy: 97.8, color: '#00e5b0',  status: 'active' },
  { name: 'Claude 3.5',   version: 'v3.5', reqs: '521K',  latency: '145ms', uptime: '99.6%', accuracy: 95.2, color: '#f59e0b',  status: 'active' },
  { name: 'Gemini Pro',   version: 'v2.0', reqs: '218K',  latency: '178ms', uptime: '98.9%', accuracy: 96.1, color: '#e879f9',  status: 'idle' },
  { name: 'Stable Diff.', version: 'v3.0', reqs: '95K',   latency: '1.2s',  uptime: '99.1%', accuracy: 94.5, color: '#f97316',  status: 'active' },
]

const genReqData = () => Array.from({ length: 24 }, (_, i) => ({
  h: `${i}:00`,
  gpt: Math.round(40000 + Math.sin(i * 0.5) * 20000 + Math.random() * 8000),
  dalle: Math.round(12000 + Math.sin(i * 0.4) * 6000 + Math.random() * 3000),
  claude: Math.round(18000 + Math.sin(i * 0.6) * 9000 + Math.random() * 4000),
}))

const PIPELINE = [
  { label: 'Text Generation',  count: 124580, color: '#00c8ff', pct: 48 },
  { label: 'Image Generation', count:  42340, color: '#8b5cf6', pct: 16 },
  { label: 'Speech-to-Text',   count:  38910, color: '#00e5b0', pct: 15 },
  { label: 'Embeddings',       count:  31200, color: '#f59e0b', pct: 12 },
  { label: 'Classification',   count:  22480, color: '#e879f9', pct:  9 },
]

const TOOLTIP = {
  contentStyle: { background: '#081528', border: '1px solid rgba(0,180,255,.2)', borderRadius: 10, color: '#cde8f8', fontSize: 11 },
  itemStyle: { color: '#cde8f8' },
  labelStyle: { color: '#4a7a9b' },
}

function SectionLabel({ children }) {
  return <div className="text-[9px] font-black tracking-[.25em] mb-3" style={{ color: '#2c5472' }}>{children}</div>
}

function CircularGauge({ value, color, label, size = 80 }) {
  const r = 32, circ = 2 * Math.PI * r
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox="0 0 72 72" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="36" cy="36" r={r} fill="none" stroke="rgba(0,60,120,.4)" strokeWidth="5" />
          <circle cx="36" cy="36" r={r} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round"
            strokeDasharray={circ} strokeDashoffset={circ - (value / 100) * circ}
            style={{ filter: `drop-shadow(0 0 6px ${color})`, transition: 'stroke-dashoffset 1.5s ease' }} />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-black font-mono" style={{ color }}>{value}%</span>
        </div>
      </div>
      <span className="text-[9px] tracking-widest font-semibold" style={{ color: '#2c5472' }}>{label}</span>
    </div>
  )
}

export default function AICommandV2() {
  const [reqData] = useState(genReqData)
  const [totalReqs, setTotalReqs] = useState(2450000)
  const [activeModels, setActiveModels] = useState(5)
  const [queueLen, setQueueLen] = useState(1248)

  useEffect(() => {
    const id = setInterval(() => {
      setTotalReqs(v => v + Math.round(Math.random() * 120))
      setQueueLen(v => Math.max(800, Math.min(2000, v + Math.round((Math.random() - 0.48) * 80))))
    }, 2000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="p-5 space-y-4 v2-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[9px] font-black tracking-[.2em] mb-1" style={{ color: '#2c5472' }}>ARTIFICIAL INTELLIGENCE</div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            AI Command Center
            <span className="text-xs font-black px-2 py-0.5 rounded-full"
              style={{ background: 'rgba(139,92,246,.2)', color: '#a78bfa', border: '1px solid rgba(139,92,246,.35)' }}>
              NEW
            </span>
          </h1>
          <p className="text-sm mt-0.5" style={{ color: '#4a7a9b' }}>Manage, monitor and optimize all AI models in real-time</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold v2-btn-ghost">
            <Settings size={13} /> Configure
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold v2-btn">
            <Zap size={13} /> Deploy Model
          </button>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Total Requests',  value: (totalReqs / 1e6).toFixed(2) + 'M', change: '+23.1%', color: '#00c8ff', icon: BarChart2 },
          { label: 'Active Models',   value: activeModels,                         change: '+1 today', color: '#8b5cf6', icon: Brain },
          { label: 'Avg Success Rate',value: '99.1%',                              change: '+0.3%',    color: '#00e896', icon: CheckCircle },
          { label: 'Request Queue',   value: queueLen.toLocaleString(),            change: 'real-time', color: '#f59e0b', icon: Activity },
        ].map(k => (
          <div key={k.label} className="v2-card p-4" style={{ borderColor: `${k.color}22` }}>
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: `${k.color}18`, border: `1px solid ${k.color}30` }}>
                <k.icon size={16} style={{ color: k.color, filter: `drop-shadow(0 0 5px ${k.color})` }} />
              </div>
              <span className="text-[10px] font-bold flex items-center gap-0.5" style={{ color: '#00e896' }}>
                <ArrowUpRight size={11} />{k.change}
              </span>
            </div>
            <div className="text-xl font-black font-mono text-white v2-number-in"
              style={{ textShadow: `0 0 18px ${k.color}45` }}>{k.value}</div>
            <div className="text-[11px] mt-0.5" style={{ color: '#4a7a9b' }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Request volume + Pipeline */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 v2-card v2-card-cyan p-4">
          <SectionLabel>REQUEST VOLUME — LAST 24H</SectionLabel>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={reqData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
              <defs>
                {[['gptG','#00c8ff'],['dalleG','#8b5cf6'],['claudeG','#f59e0b']].map(([id,c]) => (
                  <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor={c} stopOpacity={0.25} />
                    <stop offset="95%" stopColor={c} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,100,180,.1)" />
              <XAxis dataKey="h" tick={{ fill: '#2c5472', fontSize: 9 }} axisLine={false} tickLine={false} interval={3} />
              <YAxis tick={{ fill: '#2c5472', fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
              <Tooltip {...TOOLTIP} formatter={v => [v.toLocaleString(), '']} />
              <Area type="monotone" dataKey="gpt"   name="GPT-5" stroke="#00c8ff" fill="url(#gptG)"   strokeWidth={2} dot={false} style={{ filter: 'drop-shadow(0 0 4px rgba(0,200,255,.5))' }} />
              <Area type="monotone" dataKey="claude" name="Claude" stroke="#f59e0b" fill="url(#claudeG)" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="dalle"  name="DALL-E" stroke="#8b5cf6" fill="url(#dalleG)"  strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 mt-2">
            {[['#00c8ff','GPT-5'],['#f59e0b','Claude'],['#8b5cf6','DALL-E']].map(([c,l]) => (
              <div key={l} className="flex items-center gap-1.5 text-[10px]">
                <span className="w-3 h-0.5 inline-block rounded" style={{ background: c, boxShadow: `0 0 4px ${c}` }} />
                <span style={{ color: '#4a7a9b' }}>{l}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="v2-card v2-card-purple p-4">
          <SectionLabel>REQUEST PIPELINE</SectionLabel>
          <div className="space-y-3">
            {PIPELINE.map(p => (
              <div key={p.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span style={{ color: '#cde8f8' }}>{p.label}</span>
                  <span className="font-black font-mono" style={{ color: p.color }}>{p.pct}%</span>
                </div>
                <div className="v2-track h-1.5">
                  <div className="h-1.5 rounded" style={{ width: `${p.pct}%`, background: `linear-gradient(90deg,${p.color}80,${p.color})`, boxShadow: `0 0 8px ${p.color}50` }} />
                </div>
                <div className="text-[9px] mt-0.5" style={{ color: '#2c5472' }}>{p.count.toLocaleString()} req/day</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Model cards */}
      <div>
        <SectionLabel>DEPLOYED MODELS</SectionLabel>
        <div className="grid grid-cols-3 gap-3">
          {MODELS.map(m => (
            <div key={m.name} className="v2-card p-4 group cursor-pointer" style={{ borderColor: `${m.color}22` }}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: `${m.color}18`, border: `1px solid ${m.color}30` }}>
                    <Brain size={16} style={{ color: m.color, filter: `drop-shadow(0 0 5px ${m.color})` }} />
                  </div>
                  <div>
                    <div className="text-xs font-black text-white leading-tight">{m.name}</div>
                    <div className="text-[9px]" style={{ color: '#2c5472' }}>{m.version}</div>
                  </div>
                </div>
                <span className="flex items-center gap-1 text-[9px] font-black px-1.5 py-0.5 rounded-full"
                  style={m.status === 'active'
                    ? { background: 'rgba(0,232,150,.12)', color: '#00e896', border: '1px solid rgba(0,232,150,.2)' }
                    : { background: 'rgba(100,100,100,.1)',   color: '#4a7a9b', border: '1px solid rgba(100,100,100,.15)' }}>
                  <span className="w-1 h-1 rounded-full inline-block"
                    style={{ background: m.status === 'active' ? '#00e896' : '#4a7a9b' }} />
                  {m.status.toUpperCase()}
                </span>
              </div>

              <div className="mb-2">
                <div className="flex justify-between text-[11px] mb-1">
                  <span style={{ color: '#4a7a9b' }}>Accuracy</span>
                  <span className="font-black font-mono" style={{ color: m.color }}>{m.accuracy}%</span>
                </div>
                <div className="v2-track h-1">
                  <div className="h-1 rounded" style={{ width: `${m.accuracy}%`, background: `linear-gradient(90deg,${m.color}70,${m.color})`, boxShadow: `0 0 6px ${m.color}50` }} />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1.5 mt-3">
                {[
                  { label: 'Requests', val: m.reqs },
                  { label: 'Latency',  val: m.latency },
                  { label: 'Uptime',   val: m.uptime },
                ].map(s => (
                  <div key={s.label} className="text-center py-1.5 rounded-lg" style={{ background: 'rgba(0,30,70,.5)', border: '1px solid rgba(0,100,180,.1)' }}>
                    <div className="text-[9px] font-black" style={{ color: m.color }}>{s.val}</div>
                    <div className="text-[8px]" style={{ color: '#2c5472' }}>{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex gap-1.5 mt-3">
                <button className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[10px] font-semibold transition-all v2-btn-ghost hover:opacity-80"
                  style={{ color: m.color }}>
                  <Play size={10} /> Run
                </button>
                <button className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[10px] font-semibold transition-all v2-btn-ghost">
                  <BarChart2 size={10} /> Stats
                </button>
                <button className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[10px] font-semibold transition-all v2-btn-ghost">
                  <Settings size={10} /> Config
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
