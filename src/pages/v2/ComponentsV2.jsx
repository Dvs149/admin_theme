import { useState } from 'react'
import {
  Zap, Check, Star, Heart, Download, Trash2, Bell,
  AlertTriangle, CheckCircle2, Info, X, Search, Code2
} from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import CodeModal from '../../components/v2/CodeModal'

const ACCENT = '#f59e0b'

function Panel({ title, children }) {
  return (
    <div className="v2-card p-4" style={{ borderColor: `${ACCENT}1e` }}>
      <div className="text-[9px] font-black tracking-[.25em] mb-4" style={{ color: '#2c5472' }}>{title}</div>
      <div className="space-y-3">{children}</div>
    </div>
  )
}

// Groups related variants; each child is individually clickable.
function Cell({ hint, children }) {
  return (
    <div className="rounded-xl p-3" style={{ background: 'rgba(0,20,50,.3)', border: '1px solid rgba(0,100,180,.08)' }}>
      {hint && <div className="text-[9px] font-semibold mb-2" style={{ color: '#2c5472' }}>{hint}</div>}
      {children}
    </div>
  )
}

// A full-width single component whose whole area reveals its code.
function Specimen({ name, code, onShow, children }) {
  return (
    <div onClick={() => onShow(name, code)}
      className="relative group rounded-xl p-3 cursor-pointer transition-all"
      style={{ background: 'rgba(0,20,50,.3)', border: '1px solid rgba(0,100,180,.08)' }}
      onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(0,200,255,.3)'}
      onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(0,100,180,.08)'}>
      <span className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 text-[9px] font-black px-1.5 py-0.5 rounded pointer-events-none"
        style={{ background: 'rgba(0,200,255,.15)', color: '#00c8ff', border: '1px solid rgba(0,200,255,.3)' }}>
        <Code2 size={10} /> CODE
      </span>
      {children}
    </div>
  )
}

const stop = e => e.stopPropagation()

function Swatch({ name, color, onClick }) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-1.5 transition-transform hover:scale-105" title={`View ${name} token`}>
      <div className="w-full h-12 rounded-xl" style={{ background: color, boxShadow: `0 0 16px ${color}55` }} />
      <span className="text-[9px] font-bold text-white">{name}</span>
      <span className="text-[8px] font-mono" style={{ color: '#4a7a9b' }}>{color}</span>
    </button>
  )
}

function Toggle({ on, onChange }) {
  return (
    <button onClick={e => { stop(e); onChange(!on) }} className="relative shrink-0"
      style={{ width: 40, height: 22, borderRadius: 11, background: on ? 'linear-gradient(90deg,#0080ff,#00c8ff)' : 'rgba(0,40,90,.7)', boxShadow: on ? '0 0 10px rgba(0,180,255,.5)' : 'none', border: '1px solid rgba(0,140,220,.2)' }}>
      <span className="absolute top-0.5 rounded-full bg-white transition-all" style={{ width: 16, height: 16, left: on ? 21 : 3 }} />
    </button>
  )
}

// ── code-string builders (one per variant) ──────────────────────────────────
const badgeCode = (l, c) => `<span className="text-[10px] font-black px-2.5 py-1 rounded-full"\n  style={{ color: '${c}', background: '${c}18',\n           border: '1px solid ${c}30' }}>\n  ${l}\n</span>`
const dotCode = c => `<span className="flex items-center gap-1.5 text-xs"\n  style={{ color: '#cde8f8' }}>\n  <span className="w-2 h-2 rounded-full v2-pulse-dot"\n    style={{ background: '${c}', boxShadow: '0 0 6px ${c}' }} />\n  Live\n</span>`
const avatarCode = (ini, bg) => `<div className="rounded-full flex items-center justify-center\n  font-black text-white text-[10px]"\n  style={{ width: 30, height: 30,\n           background: '${bg}',\n           border: '2px solid #06101e' }}>\n  ${ini}\n</div>`
const toggleCode = label => `const [on, setOn] = useState(false)\n\n<div className="flex items-center justify-between">\n  <span>${label}</span>\n  <button onClick={() => setOn(!on)} className="relative"\n    style={{ width: 40, height: 22, borderRadius: 11,\n      background: on\n        ? 'linear-gradient(90deg,#0080ff,#00c8ff)'\n        : 'rgba(0,40,90,.7)',\n      border: '1px solid rgba(0,140,220,.2)' }}>\n    <span className="absolute top-0.5 rounded-full bg-white"\n      style={{ width: 16, height: 16, left: on ? 21 : 3 }} />\n  </button>\n</div>`
const checkboxCode = checked => `<div className="w-5 h-5 rounded-md flex items-center justify-center"\n  style={{ background: ${checked ? "'linear-gradient(135deg,#0080ff,#00c8ff)'" : "'transparent'"},\n    border: ${checked ? "'none'" : "'1.5px solid rgba(0,140,220,.3)'"} }}>\n  ${checked ? '<Check size={13} className="text-white" />' : ''}\n</div>`
const meterCode = (c, v) => `<div className="flex justify-between text-[10px] mb-1">\n  <span style={{ color: '#4a7a9b' }}>Metric</span>\n  <span className="font-mono font-bold" style={{ color: '${c}' }}>${v}%</span>\n</div>\n<div className="v2-track h-1.5">\n  <div className="h-1.5 rounded"\n    style={{ width: '${v}%',\n      background: 'linear-gradient(90deg,${c}80,${c})',\n      boxShadow: '0 0 6px ${c}60' }} />\n</div>`
const colorCode = (name, c) => `// ${name} accent token\nconst ${name.toUpperCase()} = '${c}'\n\n<div style={{ background: '${c}',\n  boxShadow: '0 0 16px ${c}55' }} />`

const BADGES = [['Active', '#00c8ff'], ['Completed', '#00e896'], ['Pending', '#f59e0b'], ['Failed', '#ff2d55'], ['Review', '#8b5cf6']]
const DOTS = ['#00e896', '#f59e0b', '#ff2d55', '#00c8ff']
const AVATARS = [
  { ini: 'TS', bg: 'linear-gradient(135deg,#0060ff,#00b8ff)' },
  { ini: 'PS', bg: 'linear-gradient(135deg,#6d28d9,#a78bfa)' },
  { ini: 'RP', bg: 'linear-gradient(135deg,#047857,#00e5b0)' },
]
const TOKENS = [['Cyan', '#00c8ff'], ['Teal', '#00e5b0'], ['Green', '#00e896'], ['Amber', '#f59e0b'], ['Purple', '#8b5cf6'], ['Red', '#ff2d55']]

export default function ComponentsV2() {
  const toast = useToast()
  const [toggles, setToggles] = useState([true, false, true])
  const [checks, setChecks] = useState([true, false])
  const [tab, setTab] = useState(0)
  const [progress, setProgress] = useState(64)
  const [modal, setModal] = useState({ open: false, title: '', code: '' })

  const setT = (i, v) => setToggles(p => p.map((x, j) => j === i ? v : x))
  const showCode = (title, code) => setModal({ open: true, title, code })

  const TOGGLE_ROWS = ['Email alerts', 'Dark mode', 'Auto-sync']
  const METRICS = [['#00c8ff', progress], ['#00e896', 88], ['#f59e0b', 45], ['#8b5cf6', 72]]
  const ALERTS = [
    { type: 'success', icon: CheckCircle2, color: '#00e896', msg: 'Changes saved successfully' },
    { type: 'warning', icon: AlertTriangle, color: '#f59e0b', msg: 'Your trial expires in 3 days' },
    { type: 'error',   icon: X,             color: '#ff2d55', msg: 'Failed to connect to server' },
    { type: 'info',    icon: Info,          color: '#00c8ff', msg: 'A new version is available' },
  ]

  return (
    <div className="p-5 space-y-4 v2-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[9px] font-black tracking-[.2em] mb-1" style={{ color: '#2c5472' }}>DEVELOPER</div>
          <h1 className="text-2xl font-black text-white">Component Library</h1>
          <p className="text-sm mt-0.5" style={{ color: '#4a7a9b' }}>Click any component to view & copy its JSX</p>
        </div>
        <button onClick={() => toast.success('Design tokens exported')} className="flex items-center gap-1.5 px-4 h-9 rounded-xl text-sm font-bold v2-btn">
          <Download size={14} /> Export Tokens
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Buttons */}
        <Panel title="BUTTONS">
          <Specimen name="Primary Button" onShow={showCode}
            code={`<button className="w-full py-2.5 rounded-xl text-sm font-bold\n  text-white v2-btn flex items-center justify-center gap-1.5">\n  <Zap size={14} /> Primary\n</button>`}>
            <button className="w-full py-2.5 rounded-xl text-sm font-bold text-white v2-btn flex items-center justify-center gap-1.5">
              <Zap size={14} /> Primary
            </button>
          </Specimen>
          <Specimen name="Ghost Button" onShow={showCode}
            code={`<button className="w-full py-2.5 rounded-xl text-sm font-bold v2-btn-ghost">\n  Ghost\n</button>`}>
            <button className="w-full py-2.5 rounded-xl text-sm font-bold v2-btn-ghost">Ghost</button>
          </Specimen>
          <Cell hint="Click a button for its code">
            <div className="flex gap-2">
              <button onClick={() => showCode('Success Button', `<button className="py-2 rounded-xl text-xs font-bold"\n  style={{ background: 'rgba(0,232,150,.12)', color: '#00e896',\n           border: '1px solid rgba(0,232,150,.3)' }}>\n  Success\n</button>`)}
                className="flex-1 py-2 rounded-xl text-xs font-bold" style={{ background: 'rgba(0,232,150,.12)', color: '#00e896', border: '1px solid rgba(0,232,150,.3)' }}>Success</button>
              <button onClick={() => showCode('Danger Button', `<button className="py-2 rounded-xl text-xs font-bold"\n  style={{ background: 'rgba(255,45,85,.12)', color: '#ff2d55',\n           border: '1px solid rgba(255,45,85,.3)' }}>\n  Danger\n</button>`)}
                className="flex-1 py-2 rounded-xl text-xs font-bold" style={{ background: 'rgba(255,45,85,.12)', color: '#ff2d55', border: '1px solid rgba(255,45,85,.3)' }}>Danger</button>
            </div>
          </Cell>
          <Cell hint="Click an icon button for its code">
            <div className="flex gap-2">
              {[['Heart', Heart], ['Star', Star], ['Trash2', Trash2], ['Bell', Bell]].map(([n, Ic]) => (
                <button key={n} title={`${n} button`}
                  onClick={() => showCode(`${n} Icon Button`, `<button\n  onClick={handle${n}}\n  className="w-9 h-9 rounded-xl flex items-center\n    justify-center v2-btn-ghost"\n>\n  <${n} size={15} />\n</button>`)}
                  className="w-9 h-9 rounded-xl flex items-center justify-center v2-btn-ghost"><Ic size={15} /></button>
              ))}
            </div>
          </Cell>
        </Panel>

        {/* Badges & status */}
        <Panel title="BADGES & STATUS">
          <Cell hint="Click a badge for its code">
            <div className="flex flex-wrap gap-2">
              {BADGES.map(([l, c]) => (
                <button key={l} onClick={() => showCode(`${l} Badge`, badgeCode(l, c))}
                  className="text-[10px] font-black px-2.5 py-1 rounded-full" style={{ color: c, background: `${c}18`, border: `1px solid ${c}30` }}>{l}</button>
              ))}
            </div>
          </Cell>
          <Cell hint="Click a status dot for its code">
            <div className="flex flex-wrap gap-3">
              {DOTS.map(c => (
                <button key={c} onClick={() => showCode('Live Status Dot', dotCode(c))} className="flex items-center gap-1.5 text-xs" style={{ color: '#cde8f8' }}>
                  <span className="w-2 h-2 rounded-full v2-pulse-dot" style={{ background: c, boxShadow: `0 0 6px ${c}` }} /> Live
                </button>
              ))}
            </div>
          </Cell>
          <Cell hint="Click an avatar for its code">
            <div className="flex items-center">
              {AVATARS.map((a, i) => (
                <button key={a.ini} onClick={() => showCode(`${a.ini} Avatar`, avatarCode(a.ini, a.bg))}
                  className="rounded-full flex items-center justify-center font-black text-white text-[10px]"
                  style={{ width: 30, height: 30, marginLeft: i === 0 ? 0 : -10, zIndex: AVATARS.length - i, background: a.bg, border: '2px solid #06101e' }}>{a.ini}</button>
              ))}
              <span className="text-[10px] ml-2" style={{ color: '#4a7a9b' }}>+12 more</span>
            </div>
          </Cell>
        </Panel>

        {/* Toggles */}
        <Panel title="TOGGLES & SWITCHES">
          <Cell hint="Click a row for its code · click the switch to toggle">
            <div className="space-y-2.5">
              {TOGGLE_ROWS.map((l, i) => (
                <div key={l} onClick={() => showCode(`${l} Toggle`, toggleCode(l))} className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm" style={{ color: '#cde8f8' }}>{l}</span>
                  <Toggle on={toggles[i]} onChange={v => setT(i, v)} />
                </div>
              ))}
            </div>
          </Cell>
          <Cell hint="Click a checkbox for its code">
            <div className="flex items-center gap-3">
              {checks.map((c, i) => (
                <button key={i} onClick={() => { setChecks(p => p.map((x, j) => j === i ? !x : x)); showCode('Checkbox', checkboxCode(!c)) }}
                  className="w-5 h-5 rounded-md flex items-center justify-center"
                  style={{ background: c ? 'linear-gradient(135deg,#0080ff,#00c8ff)' : 'transparent', border: c ? 'none' : '1.5px solid rgba(0,140,220,.3)' }}>
                  {c && <Check size={13} className="text-white" />}
                </button>
              ))}
              <span className="text-xs" style={{ color: '#4a7a9b' }}>Checkboxes</span>
            </div>
          </Cell>
        </Panel>

        {/* Inputs */}
        <Panel title="INPUTS">
          <Specimen name="Text Input" onShow={showCode}
            code={`<input placeholder="Default input"\n  className="w-full h-9 px-3 text-sm v2-input" />`}>
            <input placeholder="Default input" className="w-full h-9 px-3 text-sm v2-input" onClick={stop} />
          </Specimen>
          <Specimen name="Search Input" onShow={showCode}
            code={`<div className="relative">\n  <Search size={13} className="absolute left-3 top-1/2\n    -translate-y-1/2" style={{ color: '#2c5472' }} />\n  <input placeholder="Search…"\n    className="w-full pl-9 pr-3 h-9 text-sm v2-input" />\n</div>`}>
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#2c5472' }} />
              <input placeholder="Search…" className="w-full pl-9 pr-3 h-9 text-sm v2-input" onClick={stop} />
            </div>
          </Specimen>
          <Specimen name="Select Dropdown" onShow={showCode}
            code={`<select className="w-full h-9 px-3 text-sm\n  v2-input appearance-none">\n  <option>Select an option</option>\n  <option>Option A</option>\n</select>`}>
            <select className="w-full h-9 px-3 text-sm v2-input appearance-none" onClick={stop}>
              <option>Select an option</option>
              <option>Option A</option>
            </select>
          </Specimen>
          <Specimen name="Text Area" onShow={showCode}
            code={`<textarea placeholder="Message…" rows={2}\n  className="w-full px-3 py-2 text-sm v2-input resize-none" />`}>
            <textarea placeholder="Message…" rows={2} className="w-full px-3 py-2 text-sm v2-input resize-none" onClick={stop} />
          </Specimen>
        </Panel>

        {/* Progress */}
        <Panel title="PROGRESS & METERS">
          <Cell hint="Click a meter for its code">
            <div className="space-y-2.5">
              {METRICS.map(([c, v], i) => (
                <div key={i} onClick={() => showCode(`Metric ${i + 1} Meter`, meterCode(c, v))} className="cursor-pointer">
                  <div className="flex justify-between text-[10px] mb-1">
                    <span style={{ color: '#4a7a9b' }}>Metric {i + 1}</span>
                    <span className="font-mono font-bold" style={{ color: c }}>{v}%</span>
                  </div>
                  <div className="v2-track h-1.5">
                    <div className="h-1.5 rounded transition-all duration-500" style={{ width: `${v}%`, background: `linear-gradient(90deg,${c}80,${c})`, boxShadow: `0 0 6px ${c}60` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2 pt-3">
              <button onClick={() => setProgress(p => Math.max(0, p - 10))} className="flex-1 py-1.5 rounded-lg text-xs font-bold v2-btn-ghost">−10</button>
              <button onClick={() => setProgress(p => Math.min(100, p + 10))} className="flex-1 py-1.5 rounded-lg text-xs font-bold v2-btn-ghost">+10</button>
            </div>
          </Cell>
        </Panel>

        {/* Tabs */}
        <Panel title="TABS & SEGMENTS">
          <Specimen name="Segmented Tabs" onShow={showCode}
            code={`const [tab, setTab] = useState(0)\n\n<div className="flex items-center gap-1 p-1 rounded-xl"\n  style={{ background: 'rgba(0,30,70,.6)',\n           border: '1px solid rgba(0,140,220,.12)' }}>\n  {['Overview','Activity','Settings'].map((l, i) => (\n    <button key={l} onClick={() => setTab(i)}\n      className="flex-1 py-1.5 rounded-lg text-[11px] font-bold"\n      style={tab === i\n        ? { background: 'rgba(0,200,255,.18)', color: '#00c8ff' }\n        : { color: '#4a7a9b' }}>\n      {l}\n    </button>\n  ))}\n</div>`}>
            <div className="flex items-center gap-1 p-1 rounded-xl mb-2" style={{ background: 'rgba(0,30,70,.6)', border: '1px solid rgba(0,140,220,.12)' }}>
              {['Overview', 'Activity', 'Settings'].map((l, i) => (
                <button key={l} onClick={e => { stop(e); setTab(i) }} className="flex-1 py-1.5 rounded-lg text-[11px] font-bold transition-all"
                  style={tab === i ? { background: 'rgba(0,200,255,.18)', color: '#00c8ff' } : { color: '#4a7a9b' }}>{l}</button>
              ))}
            </div>
            <div className="p-3 rounded-xl text-xs" style={{ background: 'rgba(0,20,50,.4)', color: '#6b9dbf' }}>
              Showing <span className="text-white font-bold">{['Overview', 'Activity', 'Settings'][tab]}</span> content.
            </div>
          </Specimen>
        </Panel>

        {/* Alerts */}
        <div className="col-span-2">
          <Panel title="ALERTS & TOASTS">
            <div className="grid grid-cols-2 gap-3">
              {ALERTS.map(a => (
                <Specimen key={a.type} name={`${a.type[0].toUpperCase() + a.type.slice(1)} Alert`} onShow={showCode}
                  code={`<div className="flex items-center gap-2.5 p-3 rounded-xl"\n  style={{ background: '${a.color}10',\n           border: '1px solid ${a.color}28' }}>\n  <${a.icon.displayName || a.icon.name || 'Icon'} size={16} style={{ color: '${a.color}' }} />\n  <span className="text-xs font-semibold"\n    style={{ color: '#cde8f8' }}>${a.msg}</span>\n</div>\n\n{/* or trigger a toast */}\ntoast.${a.type}('${a.msg}')`}>
                  <div className="flex items-center gap-2.5 p-2.5 rounded-xl" style={{ background: `${a.color}10`, border: `1px solid ${a.color}28` }}>
                    <a.icon size={16} style={{ color: a.color }} className="shrink-0" />
                    <span className="text-xs font-semibold flex-1" style={{ color: '#cde8f8' }}>{a.msg}</span>
                    <button onClick={e => { stop(e); toast[a.type](a.msg) }} className="text-[9px] font-black px-2 py-0.5 rounded shrink-0" style={{ background: `${a.color}18`, color: a.color }}>FIRE</button>
                  </div>
                </Specimen>
              ))}
            </div>
          </Panel>
        </div>

        {/* Color tokens */}
        <Panel title="COLOR TOKENS">
          <Cell hint="Click a swatch for its token">
            <div className="grid grid-cols-3 gap-2">
              {TOKENS.map(([name, c]) => (
                <Swatch key={name} name={name} color={c} onClick={() => showCode(`${name} Token`, colorCode(name, c))} />
              ))}
            </div>
          </Cell>
        </Panel>
      </div>

      <CodeModal {...modal} onClose={() => setModal(m => ({ ...m, open: false }))} />
    </div>
  )
}
