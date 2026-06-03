import { useState } from 'react'
import {
  Building2, Shield, CreditCard, Users, Bell, Cpu, Save,
  Globe, Mail, Smartphone, Moon, Zap
} from 'lucide-react'
import { useToast } from '../../context/ToastContext'

const TABS = [
  { key: 'workspace', label: 'Workspace', icon: Building2 },
  { key: 'security',  label: 'Security',  icon: Shield },
  { key: 'billing',   label: 'Billing',   icon: CreditCard },
  { key: 'team',      label: 'Team & SSO', icon: Users },
  { key: 'notify',    label: 'Notifications', icon: Bell },
  { key: 'ai',        label: 'AI Models',  icon: Cpu },
]

function Toggle({ on, onChange }) {
  return (
    <button onClick={() => onChange(!on)}
      className="relative w-10 h-5.5 rounded-full transition-all shrink-0"
      style={{ width: 40, height: 22, background: on ? 'linear-gradient(90deg,#0080ff,#00c8ff)' : 'rgba(0,40,90,.7)', boxShadow: on ? '0 0 10px rgba(0,180,255,.5)' : 'none', border: '1px solid rgba(0,140,220,.2)' }}>
      <span className="absolute top-0.5 rounded-full bg-white transition-all"
        style={{ width: 16, height: 16, left: on ? 21 : 3 }} />
    </button>
  )
}

function Row({ icon: Icon, title, desc, children }) {
  return (
    <div className="flex items-center gap-3 py-3.5 border-b last:border-0" style={{ borderColor: 'rgba(0,100,180,.08)' }}>
      {Icon && (
        <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: 'rgba(0,100,200,.1)', border: '1px solid rgba(0,140,220,.15)' }}>
          <Icon size={15} style={{ color: '#00c8ff' }} />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="text-sm font-bold text-white">{title}</div>
        {desc && <div className="text-[11px] mt-0.5" style={{ color: '#4a7a9b' }}>{desc}</div>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  )
}

const Field = ({ label, value, type = 'text' }) => (
  <div>
    <label className="text-[10px] font-black tracking-wider block mb-1.5" style={{ color: '#2c5472' }}>{label}</label>
    <input defaultValue={value} type={type} className="w-full h-9 px-3 text-sm v2-input" />
  </div>
)

const SectionLabel = ({ children }) => (
  <div className="text-[9px] font-black tracking-[.25em] mb-3" style={{ color: '#2c5472' }}>{children}</div>
)

export default function SettingsV2() {
  const toast = useToast()
  const [tab, setTab] = useState('workspace')
  const [toggles, setToggles] = useState({
    twoFactor: true, sessionTimeout: true, ipAllow: false,
    emailNotif: true, pushNotif: false, weeklyDigest: true,
    darkMode: true, betaFeatures: false, autoScale: true,
  })
  const set = (k, v) => setToggles(p => ({ ...p, [k]: v }))

  const PLANS = [
    { name: 'Starter', price: '$0', current: false },
    { name: 'Pro', price: '$49', current: false },
    { name: 'Enterprise', price: '$199', current: true },
  ]

  return (
    <div className="p-5 v2-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-[9px] font-black tracking-[.2em] mb-1" style={{ color: '#2c5472' }}>SYSTEM</div>
          <h1 className="text-2xl font-black text-white">Settings</h1>
          <p className="text-sm mt-0.5" style={{ color: '#4a7a9b' }}>Manage workspace, security & preferences</p>
        </div>
        <button onClick={() => toast.success('Settings saved')} className="flex items-center gap-1.5 px-4 h-9 rounded-xl text-sm font-bold v2-btn">
          <Save size={14} /> Save Changes
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {/* Tab rail */}
        <div className="v2-card p-2 h-fit">
          {TABS.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all mb-0.5"
              style={tab === t.key
                ? { background: 'rgba(0,120,255,.15)', color: '#00c8ff', border: '1px solid rgba(0,180,255,.25)' }
                : { color: '#6b9dbf', border: '1px solid transparent' }}>
              <t.icon size={16} /> {t.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="col-span-3 space-y-4">
          {tab === 'workspace' && (
            <div className="v2-card p-5">
              <SectionLabel>WORKSPACE PROFILE</SectionLabel>
              <div className="grid grid-cols-2 gap-3 mb-2">
                <Field label="ORGANISATION NAME" value="Stark Industries" />
                <Field label="WORKSPACE URL" value="stark.adminpanel.io" />
                <Field label="SUPPORT EMAIL" value="ops@stark.com" type="email" />
                <Field label="TIMEZONE" value="UTC +05:30" />
              </div>
              <div className="mt-2">
                <Row icon={Globe} title="Public status page" desc="Expose system uptime at status.stark.io">
                  <Toggle on={toggles.autoScale} onChange={v => set('autoScale', v)} />
                </Row>
                <Row icon={Moon} title="Dark mode" desc="Use the dark theme across the workspace">
                  <Toggle on={toggles.darkMode} onChange={v => set('darkMode', v)} />
                </Row>
              </div>
            </div>
          )}

          {tab === 'security' && (
            <div className="v2-card p-5">
              <SectionLabel>SECURITY & ACCESS</SectionLabel>
              <Row icon={Shield} title="Two-factor authentication" desc="Require a second factor for all admins">
                <Toggle on={toggles.twoFactor} onChange={v => set('twoFactor', v)} />
              </Row>
              <Row icon={Zap} title="Auto session timeout" desc="Log out idle sessions after 30 minutes">
                <Toggle on={toggles.sessionTimeout} onChange={v => set('sessionTimeout', v)} />
              </Row>
              <Row icon={Globe} title="IP allow-list" desc="Restrict access to approved IP ranges">
                <Toggle on={toggles.ipAllow} onChange={v => set('ipAllow', v)} />
              </Row>
              <div className="mt-3">
                <Field label="CHANGE PASSWORD" value="" type="password" />
              </div>
            </div>
          )}

          {tab === 'billing' && (
            <div className="v2-card p-5">
              <SectionLabel>SUBSCRIPTION PLAN</SectionLabel>
              <div className="grid grid-cols-3 gap-3 mb-4">
                {PLANS.map(p => (
                  <div key={p.name} className="p-4 rounded-xl text-center transition-all"
                    style={{ background: p.current ? 'rgba(0,120,255,.1)' : 'rgba(0,20,50,.4)', border: `1px solid ${p.current ? 'rgba(0,180,255,.35)' : 'rgba(0,100,180,.12)'}` }}>
                    {p.current && <div className="text-[9px] font-black tracking-wider mb-1" style={{ color: '#00c8ff' }}>CURRENT</div>}
                    <div className="text-sm font-bold text-white">{p.name}</div>
                    <div className="text-2xl font-black font-mono text-white mt-1">{p.price}<span className="text-xs" style={{ color: '#4a7a9b' }}>/mo</span></div>
                    {!p.current && (
                      <button onClick={() => toast.success(`Switched to ${p.name}`)} className="mt-3 w-full py-1.5 rounded-lg text-xs font-bold v2-btn-ghost">Select</button>
                    )}
                  </div>
                ))}
              </div>
              <Row icon={CreditCard} title="Payment method" desc="Visa •••• 4242 — expires 09/27">
                <button onClick={() => toast.info('Update card')} className="px-3 py-1.5 rounded-lg text-xs font-bold v2-btn-ghost">Update</button>
              </Row>
            </div>
          )}

          {tab === 'team' && (
            <div className="v2-card p-5">
              <SectionLabel>TEAM & SINGLE SIGN-ON</SectionLabel>
              {['Tony Stark — Owner', 'Priya Sharma — Admin', 'Raj Patel — Developer', 'Emma Wilson — Viewer'].map(m => (
                <Row key={m} icon={Users} title={m.split(' — ')[0]} desc={m.split(' — ')[1] + ' role'}>
                  <button onClick={() => toast.info('Manage member')} className="px-3 py-1.5 rounded-lg text-xs font-bold v2-btn-ghost">Manage</button>
                </Row>
              ))}
              <button onClick={() => toast.success('Invite sent')} className="mt-4 w-full py-2.5 rounded-xl text-sm font-bold v2-btn">+ Invite Member</button>
            </div>
          )}

          {tab === 'notify' && (
            <div className="v2-card p-5">
              <SectionLabel>NOTIFICATION PREFERENCES</SectionLabel>
              <Row icon={Mail} title="Email notifications" desc="Receive alerts and reports by email">
                <Toggle on={toggles.emailNotif} onChange={v => set('emailNotif', v)} />
              </Row>
              <Row icon={Smartphone} title="Push notifications" desc="Real-time alerts on mobile devices">
                <Toggle on={toggles.pushNotif} onChange={v => set('pushNotif', v)} />
              </Row>
              <Row icon={Bell} title="Weekly digest" desc="A summary of activity every Monday">
                <Toggle on={toggles.weeklyDigest} onChange={v => set('weeklyDigest', v)} />
              </Row>
            </div>
          )}

          {tab === 'ai' && (
            <div className="v2-card p-5">
              <SectionLabel>AI MODEL PREFERENCES</SectionLabel>
              <div className="grid grid-cols-2 gap-3 mb-2">
                <div>
                  <label className="text-[10px] font-black tracking-wider block mb-1.5" style={{ color: '#2c5472' }}>DEFAULT MODEL</label>
                  <select className="w-full h-9 px-3 text-sm v2-input appearance-none">
                    <option>Claude Opus 4.8</option>
                    <option>Claude Sonnet 4.6</option>
                    <option>Claude Haiku 4.5</option>
                  </select>
                </div>
                <Field label="MAX TOKENS" value="8192" type="number" />
              </div>
              <Row icon={Cpu} title="Auto-scale inference" desc="Scale model capacity with demand">
                <Toggle on={toggles.autoScale} onChange={v => set('autoScale', v)} />
              </Row>
              <Row icon={Zap} title="Beta features" desc="Enable experimental AI capabilities">
                <Toggle on={toggles.betaFeatures} onChange={v => set('betaFeatures', v)} />
              </Row>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
