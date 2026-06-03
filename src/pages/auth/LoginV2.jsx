import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Zap, Shield, Cpu, Lock, Mail, ArrowRight, Brain } from 'lucide-react'

function Particle({ style }) {
  return <div className="absolute rounded-full pointer-events-none" style={style} />
}

export default function LoginV2() {
  const nav = useNavigate()
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw]     = useState(false)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const [tick, setTick]         = useState(0)

  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 60)
    return () => clearInterval(id)
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    if (!email || !password) { setError('All fields are required.'); return }
    setError('')
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      nav('/v2')
    }, 1800)
  }

  /* animated grid lines */
  const gridLines = Array.from({ length: 10 }, (_, i) => i)

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden v2-bg"
      style={{ background: 'linear-gradient(135deg,#010609 0%,#040d1c 50%,#020810 100%)' }}
    >
      {/* Background grid */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,140,220,.04) 1px,transparent 1px),
            linear-gradient(90deg,rgba(0,140,220,.04) 1px,transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Radial glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(ellipse,rgba(0,80,200,.14) 0%,transparent 70%)' }} />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(ellipse,rgba(100,0,200,.1) 0%,transparent 70%)' }} />
        <div className="absolute top-1/3 left-0 w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(ellipse,rgba(0,150,220,.07) 0%,transparent 70%)' }} />
      </div>

      {/* Animated floating particles */}
      {[
        { w:4,h:4,  top:'15%',left:'10%', bg:'rgba(0,200,255,.5)',  bs:'0 0 12px rgba(0,200,255,.8)',  anim:'v2-float',  ad:'0s' },
        { w:3,h:3,  top:'72%',left:'8%',  bg:'rgba(139,92,246,.6)', bs:'0 0 10px rgba(139,92,246,.8)', anim:'v2-float',  ad:'1s' },
        { w:5,h:5,  top:'30%',left:'88%', bg:'rgba(0,229,176,.5)',  bs:'0 0 14px rgba(0,229,176,.8)', anim:'v2-float',  ad:'.5s' },
        { w:3,h:3,  top:'80%',left:'90%', bg:'rgba(0,200,255,.4)',  bs:'0 0 8px rgba(0,200,255,.7)',  anim:'v2-float',  ad:'1.5s' },
        { w:6,h:6,  top:'55%',left:'5%',  bg:'rgba(245,158,11,.4)', bs:'0 0 12px rgba(245,158,11,.7)',anim:'v2-breathe',ad:'0s' },
        { w:4,h:4,  top:'20%',left:'80%', bg:'rgba(232,121,249,.5)',bs:'0 0 10px rgba(232,121,249,.8)',anim:'v2-breathe',ad:'.8s' },
      ].map((p, i) => (
        <Particle key={i} style={{
          width: p.w, height: p.h, top: p.top, left: p.left,
          background: p.bg, boxShadow: p.bs,
          animation: `v2Float ${2.5 + i * 0.5}s ease-in-out ${p.ad} infinite`,
        }} />
      ))}

      {/* Scan line */}
      <div className="absolute inset-x-0 h-px v2-scan pointer-events-none z-0"
        style={{ background: 'linear-gradient(90deg,transparent 0%,rgba(0,200,255,.3) 50%,transparent 100%)' }} />

      {/* Main card */}
      <div className="relative z-10 w-full max-w-md mx-4 v2-slide-up">
        <div className="v2-card p-8 v2-card-cyan"
          style={{
            background: 'rgba(7,16,34,.92)',
            backdropFilter: 'blur(28px)',
          }}
        >
          {/* Logo / header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center relative"
              style={{
                background: 'linear-gradient(135deg,#0050ff,#00c8ff)',
                boxShadow: '0 0 40px rgba(0,200,255,.5), 0 0 80px rgba(0,200,255,.2)',
              }}
            >
              <Zap size={28} className="text-white" />
              <div className="absolute inset-0 rounded-2xl v2-breathe"
                style={{ border: '2px solid rgba(0,200,255,.4)' }} />
            </div>
            <h1 className="text-2xl font-black tracking-[.1em] text-white">STARK INDUSTRIES</h1>
            <div className="text-xs tracking-[.25em] font-semibold mt-1" style={{ color: '#00c8ff' }}>
              AI COMMAND CENTER
            </div>
            <div className="mt-2 px-3 py-1 rounded-full inline-flex items-center gap-2"
              style={{ background: 'rgba(0,232,150,.08)', border: '1px solid rgba(0,232,150,.2)' }}>
              <span className="w-1.5 h-1.5 rounded-full v2-pulse-dot" style={{ background: '#00e896', display: 'inline-block' }} />
              <span className="text-[10px] font-bold tracking-widest" style={{ color: '#00e896' }}>SYSTEM ONLINE</span>
            </div>
          </div>

          {/* Security indicators */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            {[
              { icon: Shield,  label: 'ENCRYPTED',   color: '#00e896' },
              { icon: Cpu,     label: 'AI-SECURED',  color: '#00c8ff' },
              { icon: Brain,   label: 'MONITORED',   color: '#8b5cf6' },
            ].map(s => (
              <div key={s.label} className="flex flex-col items-center gap-1 py-2 rounded-xl"
                style={{ background: `${s.color}0a`, border: `1px solid ${s.color}22` }}>
                <s.icon size={14} style={{ color: s.color }} />
                <span className="text-[8px] font-black tracking-wider" style={{ color: s.color }}>{s.label}</span>
              </div>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[10px] font-black tracking-[.18em] block mb-1.5" style={{ color: '#2c5472' }}>
                ACCESS ID
              </label>
              <div className="relative">
                <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: '#2c5472' }} />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="operator@starkindustries.com"
                  className="w-full pl-10 pr-4 py-3 text-sm v2-input"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[10px] font-black tracking-[.18em]" style={{ color: '#2c5472' }}>
                  SECURITY KEY
                </label>
                <Link to="/auth/forgot-password"
                  className="text-[10px] font-semibold hover:underline transition-colors"
                  style={{ color: '#00c8ff' }}>
                  Reset access
                </Link>
              </div>
              <div className="relative">
                <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: '#2c5472' }} />
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-11 py-3 text-sm v2-input"
                  required
                />
                <button type="button" onClick={() => setShowPw(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg v2-btn-ghost">
                  {showPw ? <EyeOff size={14} style={{ color: '#4a7a9b' }} /> : <Eye size={14} style={{ color: '#4a7a9b' }} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded"
                  style={{ accentColor: '#00c8ff' }} />
                <span className="text-xs" style={{ color: '#4a7a9b' }}>Keep session active</span>
              </label>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded"
                style={{ background: 'rgba(0,200,255,.08)', color: '#2c5472', border: '1px solid rgba(0,200,255,.12)' }}>
                Biometric available
              </span>
            </div>

            {error && (
              <div className="text-xs px-3 py-2 rounded-xl font-semibold"
                style={{ background: 'rgba(255,45,85,.1)', color: '#ff2d55', border: '1px solid rgba(255,45,85,.2)' }}>
                ⚠ {error}
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-xl text-sm font-black tracking-wider text-white flex items-center justify-center gap-2 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                background: loading ? 'rgba(0,100,200,.4)' : 'linear-gradient(135deg,#0060ee,#00aaff)',
                border: '1px solid rgba(0,170,255,.4)',
                boxShadow: loading ? 'none' : '0 4px 24px rgba(0,110,238,.45)',
              }}
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  AUTHENTICATING…
                </>
              ) : (
                <>
                  INITIATE ACCESS
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px" style={{ background: 'rgba(0,140,220,.12)' }} />
            <span className="text-[10px] font-bold tracking-widest" style={{ color: '#2c5472' }}>OR CONTINUE WITH</span>
            <div className="flex-1 h-px" style={{ background: 'rgba(0,140,220,.12)' }} />
          </div>

          {/* SSO options */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'JARVIS SSO',    color: '#00c8ff' },
              { label: 'Biometric',     color: '#8b5cf6' },
            ].map(s => (
              <button key={s.label}
                className="py-2.5 rounded-xl text-xs font-bold tracking-wider v2-btn-ghost flex items-center justify-center gap-2"
                style={{ color: s.color }}>
                <Shield size={13} style={{ color: s.color }} />
                {s.label}
              </button>
            ))}
          </div>

          {/* Footer */}
          <p className="text-center mt-5 text-xs" style={{ color: '#2c5472' }}>
            Need access?{' '}
            <Link to="/auth/register" className="font-bold hover:underline" style={{ color: '#00c8ff' }}>
              Request clearance
            </Link>
          </p>

          {/* V1 link */}
          <p className="text-center mt-2 text-[10px]" style={{ color: '#1e3d55' }}>
            <Link to="/auth/login" className="hover:underline" style={{ color: '#1e3d55' }}>
              ← Switch to Standard Interface
            </Link>
          </p>
        </div>

        {/* Version tag */}
        <div className="text-center mt-4 text-[10px] tracking-widest font-semibold" style={{ color: '#1e3d55' }}>
          STARK INDUSTRIES AI COMMAND CENTER v2.0 • CLASSIFIED
        </div>
      </div>
    </div>
  )
}
