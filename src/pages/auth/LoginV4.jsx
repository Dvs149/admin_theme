import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Rocket, Shield, Cpu, Lock, Mail, ArrowRight, Satellite } from 'lucide-react'

function Star({ style }) {
  return <div className="absolute rounded-full pointer-events-none v4-pulse-dot" style={style} />
}

export default function LoginV4() {
  const nav = useNavigate()
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw]     = useState(false)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!email || !password) { setError('All credentials are required.'); return }
    setError('')
    setLoading(true)
    setTimeout(() => { setLoading(false); nav('/v4') }, 1800)
  }

  const stars = [
    { w:2,  top:'8%',  left:'12%',  bg:'rgba(0,230,255,.9)',  delay:'0s',   dur:'2.2s' },
    { w:1.5,top:'22%', left:'78%',  bg:'rgba(180,180,255,.8)',delay:'.6s',  dur:'3s' },
    { w:2,  top:'65%', left:'6%',   bg:'rgba(0,200,255,.7)',  delay:'1s',   dur:'2.5s' },
    { w:1.5,top:'82%', left:'88%',  bg:'rgba(200,180,255,.8)',delay:'.3s',  dur:'1.8s' },
    { w:3,  top:'45%', left:'92%',  bg:'rgba(0,210,255,.6)',  delay:'1.4s', dur:'3.5s' },
    { w:1.5,top:'12%', left:'55%',  bg:'rgba(180,200,255,.7)',delay:'.8s',  dur:'2.8s' },
    { w:2,  top:'75%', left:'35%',  bg:'rgba(0,180,255,.6)',  delay:'1.8s', dur:'2s' },
    { w:1,  top:'35%', left:'22%',  bg:'rgba(255,200,255,.6)',delay:'.5s',  dur:'4s' },
    { w:2,  top:'90%', left:'60%',  bg:'rgba(0,220,255,.7)',  delay:'2s',   dur:'2.6s' },
    { w:1.5,top:'50%', left:'48%',  bg:'rgba(160,180,255,.6)',delay:'1.2s', dur:'3.2s' },
  ]

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        background: 'linear-gradient(160deg,#000408 0%,#000c1e 45%,#000818 100%)',
        backgroundImage: `
          linear-gradient(160deg,#000408 0%,#000c1e 45%,#000818 100%),
          url('/src/assets/v4.png')
        `,
        backgroundSize: 'auto,cover',
        backgroundPosition: 'center,center top',
        backgroundBlendMode: 'normal',
      }}
    >
      {/* Background space image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/src/assets/v4.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          opacity: 0.35,
        }}
      />

      {/* Tactical HUD grid */}
      <div className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,150,255,.025) 1px,transparent 1px), linear-gradient(90deg,rgba(0,150,255,.025) 1px,transparent 1px)',
          backgroundSize: '52px 52px',
        }}
      />

      {/* Ambient glow orbs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute w-[600px] h-[400px] top-0 left-1/2 -translate-x-1/2"
          style={{ background: 'radial-gradient(ellipse,rgba(0,80,200,.14) 0%,transparent 70%)' }} />
        <div className="absolute w-[500px] h-[400px] bottom-0 right-1/4"
          style={{ background: 'radial-gradient(ellipse,rgba(100,0,200,.10) 0%,transparent 70%)' }} />
        <div className="absolute w-[400px] h-[350px] top-1/3 left-0"
          style={{ background: 'radial-gradient(ellipse,rgba(0,140,220,.07) 0%,transparent 70%)' }} />
      </div>

      {/* Animated star particles */}
      {stars.map((s, i) => (
        <Star key={i} style={{
          width: s.w, height: s.w,
          top: s.top, left: s.left,
          background: s.bg,
          boxShadow: `0 0 ${s.w * 4}px ${s.bg}`,
          animationDelay: s.delay,
          animationDuration: s.dur,
        }} />
      ))}

      {/* Scanning line */}
      <div
        className="absolute inset-x-0 h-px pointer-events-none z-0 v4-scan"
        style={{ background: 'linear-gradient(90deg,transparent 0%,rgba(0,200,255,.35) 50%,transparent 100%)' }}
      />

      {/* Login card */}
      <div className="relative z-10 w-full max-w-md mx-4 v4-slide-up">
        <div
          className="p-8 relative overflow-hidden"
          style={{
            background: 'rgba(0,5,22,.88)',
            backdropFilter: 'blur(32px)',
            border: '1px solid rgba(0,180,255,.22)',
            borderRadius: 24,
            boxShadow: '0 24px 80px rgba(0,0,0,.90), 0 0 60px rgba(0,80,200,.12), inset 0 1px 0 rgba(0,200,255,.14)',
          }}
        >
          {/* Top glow line */}
          <div
            className="absolute top-0 left-0 right-0 h-px pointer-events-none"
            style={{ background: 'linear-gradient(90deg,transparent,rgba(0,210,255,.6),transparent)' }}
          />

          {/* Corner HUD decorations */}
          <div className="absolute top-3 left-3 w-4 h-4 pointer-events-none"
            style={{ borderTop: '1.5px solid rgba(0,210,255,.5)', borderLeft: '1.5px solid rgba(0,210,255,.5)', borderRadius: '4px 0 0 0' }} />
          <div className="absolute top-3 right-3 w-4 h-4 pointer-events-none"
            style={{ borderTop: '1.5px solid rgba(0,210,255,.5)', borderRight: '1.5px solid rgba(0,210,255,.5)', borderRadius: '0 4px 0 0' }} />
          <div className="absolute bottom-3 left-3 w-4 h-4 pointer-events-none"
            style={{ borderBottom: '1.5px solid rgba(0,210,255,.5)', borderLeft: '1.5px solid rgba(0,210,255,.5)', borderRadius: '0 0 0 4px' }} />
          <div className="absolute bottom-3 right-3 w-4 h-4 pointer-events-none"
            style={{ borderBottom: '1.5px solid rgba(0,210,255,.5)', borderRight: '1.5px solid rgba(0,210,255,.5)', borderRadius: '0 0 4px 0' }} />

          {/* Logo / branding */}
          <div className="text-center mb-8">
            <div
              className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center relative v4-glow-pulse"
              style={{
                background: 'linear-gradient(135deg,#0040bb,#00c8ff)',
                boxShadow: '0 0 40px rgba(0,200,255,.5), 0 0 80px rgba(0,140,255,.18)',
              }}
            >
              <Rocket size={28} className="text-white" />
              <div
                className="absolute inset-0 rounded-2xl"
                style={{ border: '1.5px solid rgba(0,200,255,.4)', borderRadius: 16 }}
              />
            </div>
            <h1
              className="text-2xl font-black tracking-[.12em] v4-tglow-cyan"
              style={{ color: '#c8e8ff' }}
            >
              SPACE ADMIN
            </h1>
            <div
              className="text-[10px] tracking-[.28em] font-bold mt-1"
              style={{ color: 'var(--v4-cyan)' }}
            >
              COMMAND CENTER v4.0
            </div>
            <div
              className="mt-3 px-3 py-1.5 rounded-full inline-flex items-center gap-2"
              style={{ background: 'rgba(0,220,180,.07)', border: '1px solid rgba(0,200,180,.18)' }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full v4-pulse-dot inline-block"
                style={{ background: '#00e090', boxShadow: '0 0 8px rgba(0,224,144,.8)' }}
              />
              <span
                className="text-[9px] font-black tracking-[.2em]"
                style={{ color: '#00e090' }}
              >
                SYSTEMS ONLINE
              </span>
            </div>
          </div>

          {/* Security status indicators */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            {[
              { icon: Shield,    label: 'ENCRYPTED',  color: '#00e090' },
              { icon: Cpu,       label: 'TACTICAL',   color: '#00e8ff' },
              { icon: Satellite, label: 'LINKED',     color: '#8833ff' },
            ].map(s => (
              <div
                key={s.label}
                className="flex flex-col items-center gap-1.5 py-2.5 rounded-xl"
                style={{ background: `${s.color}0a`, border: `1px solid ${s.color}22` }}
              >
                <s.icon size={13} style={{ color: s.color }} />
                <span
                  className="text-[8px] font-black tracking-wider"
                  style={{ color: s.color }}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                className="text-[9px] font-black tracking-[.2em] block mb-1.5"
                style={{ color: 'var(--v4-text-mute)' }}
              >
                OPERATOR ID
              </label>
              <div className="relative">
                <Mail
                  size={14}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--v4-text-mute)' }}
                />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="commander@spaceadmin.io"
                  className="w-full pl-10 pr-4 py-3 text-sm"
                  style={{
                    background: 'rgba(0,8,30,.85)',
                    border: '1px solid rgba(0,160,255,.22)',
                    borderRadius: 12,
                    color: 'var(--v4-text)',
                    outline: 'none',
                  }}
                  onFocus={e => {
                    e.target.style.borderColor = 'rgba(0,220,255,.58)'
                    e.target.style.boxShadow = '0 0 0 3px rgba(0,200,255,.12),0 0 22px rgba(0,200,255,.16)'
                  }}
                  onBlur={e => {
                    e.target.style.borderColor = 'rgba(0,160,255,.22)'
                    e.target.style.boxShadow = 'none'
                  }}
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  className="text-[9px] font-black tracking-[.2em]"
                  style={{ color: 'var(--v4-text-mute)' }}
                >
                  AUTHORIZATION KEY
                </label>
                <Link
                  to="/auth/forgot-password"
                  className="text-[9px] font-semibold hover:underline transition-colors"
                  style={{ color: 'var(--v4-cyan)' }}
                >
                  Reset key
                </Link>
              </div>
              <div className="relative">
                <Lock
                  size={14}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--v4-text-mute)' }}
                />
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-11 py-3 text-sm"
                  style={{
                    background: 'rgba(0,8,30,.85)',
                    border: '1px solid rgba(0,160,255,.22)',
                    borderRadius: 12,
                    color: 'var(--v4-text)',
                    outline: 'none',
                  }}
                  onFocus={e => {
                    e.target.style.borderColor = 'rgba(0,220,255,.58)'
                    e.target.style.boxShadow = '0 0 0 3px rgba(0,200,255,.12),0 0 22px rgba(0,200,255,.16)'
                  }}
                  onBlur={e => {
                    e.target.style.borderColor = 'rgba(0,160,255,.22)'
                    e.target.style.boxShadow = 'none'
                  }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg transition-colors"
                  style={{ color: 'var(--v4-text-mute)' }}
                >
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" style={{ accentColor: 'var(--v4-cyan)' }} />
                <span className="text-xs" style={{ color: 'var(--v4-text-dim)' }}>
                  Maintain session
                </span>
              </label>
              <span
                className="text-[9px] font-semibold px-2 py-0.5 rounded"
                style={{
                  background: 'rgba(0,200,255,.07)',
                  color: 'var(--v4-text-mute)',
                  border: '1px solid rgba(0,180,255,.12)',
                }}
              >
                Biometric ready
              </span>
            </div>

            {error && (
              <div
                className="text-xs px-3 py-2 rounded-xl font-semibold"
                style={{ background: 'rgba(255,26,62,.10)', color: '#ff4466', border: '1px solid rgba(255,26,62,.22)' }}
              >
                ⚠ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-sm font-black tracking-wider text-white flex items-center justify-center gap-2 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                background: loading
                  ? 'rgba(0,80,180,.4)'
                  : 'linear-gradient(135deg,#0050cc,#00aaff)',
                border: '1px solid rgba(0,180,255,.38)',
                boxShadow: loading ? 'none' : '0 6px 24px rgba(0,100,255,.44), inset 0 1px 0 rgba(255,255,255,.16)',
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
            <div className="flex-1 h-px" style={{ background: 'rgba(0,140,255,.12)' }} />
            <span className="text-[9px] font-bold tracking-widest" style={{ color: 'var(--v4-text-mute)' }}>
              OR CONTINUE WITH
            </span>
            <div className="flex-1 h-px" style={{ background: 'rgba(0,140,255,.12)' }} />
          </div>

          {/* SSO options */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'STARFLEET SSO', color: '#00e8ff' },
              { label: 'Biometric',     color: '#8833ff' },
            ].map(s => (
              <button
                key={s.label}
                className="py-2.5 rounded-xl text-[10px] font-bold tracking-wider flex items-center justify-center gap-2 transition-all"
                style={{
                  background: `${s.color}0a`,
                  border: `1px solid ${s.color}20`,
                  color: s.color,
                }}
                onMouseEnter={e => { e.currentTarget.style.background = `${s.color}16`; e.currentTarget.style.borderColor = `${s.color}40` }}
                onMouseLeave={e => { e.currentTarget.style.background = `${s.color}0a`; e.currentTarget.style.borderColor = `${s.color}20` }}
              >
                <Shield size={12} style={{ color: s.color }} />
                {s.label}
              </button>
            ))}
          </div>

          {/* Footer links */}
          <p className="text-center mt-5 text-xs" style={{ color: 'var(--v4-text-mute)' }}>
            Need access?{' '}
            <Link
              to="/auth/register"
              className="font-bold hover:underline"
              style={{ color: 'var(--v4-cyan)' }}
            >
              Request clearance
            </Link>
          </p>
          <p className="text-center mt-2 text-[10px]" style={{ color: 'rgba(37,72,98,.8)' }}>
            <Link to="/auth/login" className="hover:underline" style={{ color: 'rgba(37,72,98,.8)' }}>
              ← Switch to Standard Interface
            </Link>
          </p>
        </div>

        <div
          className="text-center mt-4 text-[9px] tracking-[.22em] font-semibold"
          style={{ color: 'rgba(37,72,98,.7)' }}
        >
          SPACE ADMIN COMMAND CENTER v4.0 • CLASSIFIED
        </div>
      </div>
    </div>
  )
}
