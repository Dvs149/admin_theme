import { useState, useMemo } from 'react'
import {
  HelpCircle, Search, MessageSquare, BookOpen, Video, Users, Zap,
  ChevronDown, Mail, LifeBuoy, FileText, Rocket, CreditCard, Shield, Plus
} from 'lucide-react'
import { useToast } from '../../context/ToastContext'

const ACCENT = '#00c8ff'

const CATEGORIES = [
  { label: 'Getting Started', icon: Rocket,     color: '#00c8ff', count: 24 },
  { label: 'Account & Billing', icon: CreditCard, color: '#00e896', count: 18 },
  { label: 'Security',        icon: Shield,     color: '#ff2d55', count: 12 },
  { label: 'Integrations',    icon: Zap,        color: '#f59e0b', count: 31 },
  { label: 'API & Developers', icon: FileText,  color: '#8b5cf6', count: 27 },
  { label: 'Troubleshooting', icon: LifeBuoy,   color: '#e879f9', count: 15 },
]

const FAQS = [
  { q: 'How do I reset my password?', a: 'Go to Settings → Security and click "Change Password". You can also use the "Forgot password" link on the login screen to receive a reset email.' },
  { q: 'Can I invite team members?', a: 'Yes. Navigate to Settings → Team & SSO and click "Invite Member". Enter their email and assign a role (Owner, Admin, Developer, or Viewer).' },
  { q: 'How is billing calculated?', a: 'Billing is based on your subscription tier plus metered usage for API calls and storage. View a detailed breakdown under Settings → Billing.' },
  { q: 'Is my data encrypted?', a: 'All data is encrypted at rest with AES-256 and in transit via TLS 1.3. We are SOC 2 Type II compliant with annual third-party audits.' },
  { q: 'How do I connect an integration?', a: 'Open the Integrations page, choose a connector from the 200+ available, and follow the guided OAuth flow. Most integrations connect in under a minute.' },
  { q: 'What are the API rate limits?', a: 'Standard plans allow 1,000 requests/min. Enterprise plans get 10,000 requests/min with burst capacity. See the API reference for per-endpoint limits.' },
]

const RESOURCES = [
  { label: 'Documentation', desc: 'Guides & references', icon: BookOpen, color: '#00c8ff' },
  { label: 'Video Tutorials', desc: '40+ walkthroughs', icon: Video, color: '#8b5cf6' },
  { label: 'Community Forum', desc: '12k members', icon: Users, color: '#00e896' },
  { label: 'Live Chat', desc: 'Avg. 2 min reply', icon: MessageSquare, color: '#f59e0b' },
]

const TICKETS = [
  { id: 'TK-3041', subject: 'Webhook delivery failing intermittently', status: 'open',     updated: '12 min ago' },
  { id: 'TK-3038', subject: 'Request: SAML SSO for Okta',             status: 'pending',  updated: '3 hr ago' },
  { id: 'TK-3022', subject: 'Invoice discrepancy — May',              status: 'resolved', updated: '1 day ago' },
]
const TK_CFG = {
  open:     { color: '#00c8ff', label: 'Open' },
  pending:  { color: '#f59e0b', label: 'Pending' },
  resolved: { color: '#00e896', label: 'Resolved' },
}

function SectionLabel({ children }) {
  return <div className="text-[9px] font-black tracking-[.25em] mb-3" style={{ color: '#2c5472' }}>{children}</div>
}

export default function HelpV2() {
  const toast = useToast()
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(0)

  const faqs = useMemo(
    () => search ? FAQS.filter(f => f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase())) : FAQS,
    [search]
  )

  return (
    <div className="p-5 space-y-4 v2-fade-in">
      {/* Hero search */}
      <div className="v2-card p-8 text-center relative overflow-hidden" style={{ borderColor: `${ACCENT}22` }}>
        <div className="relative w-14 h-14 mx-auto mb-3">
          <div className="absolute inset-0 rounded-2xl v2-breathe" style={{ border: `2px solid ${ACCENT}30` }} />
          <div className="w-full h-full rounded-2xl flex items-center justify-center"
            style={{ background: `linear-gradient(135deg,${ACCENT}25,${ACCENT}0a)`, border: `1px solid ${ACCENT}35`, boxShadow: `0 0 24px ${ACCENT}18` }}>
            <HelpCircle size={26} style={{ color: ACCENT, filter: `drop-shadow(0 0 8px ${ACCENT})` }} />
          </div>
        </div>
        <h1 className="text-2xl font-black text-white mb-1">How can we help?</h1>
        <p className="text-sm mb-5" style={{ color: '#4a7a9b' }}>Search our knowledge base or browse by category</p>
        <div className="relative max-w-xl mx-auto">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#2c5472' }} />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search for answers…" className="w-full pl-11 pr-4 h-12 text-sm v2-input" />
        </div>
      </div>

      {/* Resource cards */}
      <div className="grid grid-cols-4 gap-3">
        {RESOURCES.map(r => (
          <button key={r.label} onClick={() => toast.info(`Opening ${r.label}`)}
            className="v2-card p-4 flex items-center gap-3 text-left transition-all" style={{ borderColor: `${r.color}22` }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: `${r.color}18`, border: `1px solid ${r.color}30` }}>
              <r.icon size={18} style={{ color: r.color, filter: `drop-shadow(0 0 5px ${r.color})` }} />
            </div>
            <div>
              <div className="text-sm font-bold text-white">{r.label}</div>
              <div className="text-[10px]" style={{ color: '#4a7a9b' }}>{r.desc}</div>
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* FAQ */}
        <div className="col-span-2 v2-card p-4">
          <SectionLabel>FREQUENTLY ASKED QUESTIONS</SectionLabel>
          <div className="space-y-2">
            {faqs.map((f, i) => (
              <div key={f.q} className="rounded-xl overflow-hidden" style={{ background: 'rgba(0,20,50,.4)', border: '1px solid rgba(0,100,180,.1)' }}>
                <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between gap-3 p-3.5 text-left">
                  <span className="text-sm font-bold text-white">{f.q}</span>
                  <ChevronDown size={16} style={{ color: ACCENT, transform: open === i ? 'rotate(180deg)' : 'none', transition: 'transform .25s' }} className="shrink-0" />
                </button>
                {open === i && (
                  <div className="px-3.5 pb-3.5 text-[13px] leading-relaxed v2-fade-in" style={{ color: '#6b9dbf' }}>{f.a}</div>
                )}
              </div>
            ))}
            {faqs.length === 0 && (
              <div className="py-10 text-center">
                <Search size={24} className="mx-auto mb-2" style={{ color: '#2c5472' }} />
                <p className="text-sm" style={{ color: '#4a7a9b' }}>No articles match “{search}”</p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {/* Categories */}
          <div className="v2-card p-4">
            <SectionLabel>BROWSE TOPICS</SectionLabel>
            <div className="space-y-1.5">
              {CATEGORIES.map(c => (
                <button key={c.label} onClick={() => toast.info(`${c.label} articles`)}
                  className="w-full flex items-center gap-2.5 p-2 rounded-lg text-left transition-all"
                  style={{ background: 'rgba(0,20,50,.3)' }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${c.color}15`, border: `1px solid ${c.color}25` }}>
                    <c.icon size={14} style={{ color: c.color }} />
                  </div>
                  <span className="text-xs font-semibold flex-1" style={{ color: '#cde8f8' }}>{c.label}</span>
                  <span className="text-[10px] font-mono" style={{ color: '#2c5472' }}>{c.count}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="v2-card p-4" style={{ borderColor: `${ACCENT}22` }}>
            <SectionLabel>STILL STUCK?</SectionLabel>
            <p className="text-xs mb-3" style={{ color: '#4a7a9b' }}>Our support team replies within 2 hours on average.</p>
            <button onClick={() => toast.success('Support ticket created')} className="w-full py-2.5 rounded-xl text-sm font-bold text-white v2-btn flex items-center justify-center gap-1.5">
              <Mail size={14} /> Contact Support
            </button>
          </div>
        </div>
      </div>

      {/* My tickets */}
      <div className="v2-card p-4">
        <div className="flex items-center justify-between mb-3">
          <SectionLabel>MY SUPPORT TICKETS</SectionLabel>
          <button onClick={() => toast.success('New ticket')} className="flex items-center gap-1.5 px-3 h-8 rounded-lg text-xs font-bold v2-btn-ghost">
            <Plus size={13} /> New Ticket
          </button>
        </div>
        <div className="space-y-2">
          {TICKETS.map(t => {
            const cfg = TK_CFG[t.status]
            return (
              <div key={t.id} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(0,20,50,.4)', border: '1px solid rgba(0,100,180,.1)' }}>
                <span className="font-mono text-[11px] font-bold shrink-0" style={{ color: ACCENT }}>{t.id}</span>
                <span className="text-sm font-semibold text-white flex-1 min-w-0 truncate">{t.subject}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0" style={{ color: cfg.color, background: `${cfg.color}15`, border: `1px solid ${cfg.color}30` }}>{cfg.label}</span>
                <span className="text-[10px] shrink-0 w-20 text-right" style={{ color: '#2c5472' }}>{t.updated}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
