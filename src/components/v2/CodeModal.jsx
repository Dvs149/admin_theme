import { useState } from 'react'
import { X, Copy, Check, Code2 } from 'lucide-react'

export default function CodeModal({ open, title = 'Component', code = '', onClose }) {
  const [copied, setCopied] = useState(false)
  if (!open) return null

  const copy = () => {
    navigator.clipboard?.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl v2-card p-0 overflow-hidden v2-slide-up" style={{ borderColor: 'rgba(0,200,255,.4)' }}>
        {/* Title bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b"
          style={{ borderColor: 'rgba(0,100,180,.15)', background: 'rgba(0,20,50,.55)' }}>
          <div className="flex items-center gap-2 min-w-0">
            <Code2 size={15} style={{ color: '#00c8ff' }} className="shrink-0" />
            <span className="text-sm font-bold text-white truncate">{title}</span>
            <span className="text-[9px] font-black px-1.5 py-0.5 rounded ml-1 shrink-0" style={{ background: 'rgba(0,200,255,.12)', color: '#00c8ff' }}>JSX</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={copy} className="flex items-center gap-1.5 px-2.5 h-7 rounded-lg text-xs font-bold v2-btn-ghost">
              {copied
                ? <><Check size={12} style={{ color: '#00e896' }} /> Copied</>
                : <><Copy size={12} /> Copy</>}
            </button>
            <button onClick={onClose} className="w-7 h-7 rounded-lg flex items-center justify-center v2-btn-ghost"><X size={14} /></button>
          </div>
        </div>
        {/* Code */}
        <pre className="p-4 text-[12px] leading-relaxed overflow-auto v2-scroll font-mono"
          style={{ color: '#9ad0e8', maxHeight: '62vh', background: 'rgba(0,8,20,.5)' }}>
          <code>{code}</code>
        </pre>
      </div>
    </div>
  )
}
