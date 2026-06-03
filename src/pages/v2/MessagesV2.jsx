import { useState, useRef, useEffect } from 'react'
import {
  Search, Send, Plus, MoreHorizontal, Phone, Video,
  Paperclip, Smile, Check, CheckCheck, Pin, BellOff,
  Bell, Trash2, Archive, X
} from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../utils/cn'

// ── Data ─────────────────────────────────────────────────────────────────────
const CONTACTS = [
  { id: 1, name: 'Raj Patel',    email: 'raj@company.com',   status: 'online',  role: 'Backend Lead'         },
  { id: 2, name: 'Priya Sharma', email: 'priya@company.com', status: 'online',  role: 'Product Manager'      },
  { id: 3, name: 'Sneha Mehta',  email: 'sneha@company.com', status: 'away',    role: 'UI Designer'          },
  { id: 4, name: 'Arjun Verma',  email: 'arjun@company.com', status: 'offline', role: 'DevOps Engineer'      },
  { id: 5, name: 'Emma Wilson',  email: 'emma@client.com',   status: 'online',  role: 'Client — Acme Corp'   },
  { id: 6, name: 'James Liu',    email: 'james@client.com',  status: 'offline', role: 'Client — TechFlow'    },
]

const INIT_CONVOS = [
  { id: 1, contact: CONTACTS[0], pinned: true,  muted: false,
    messages: [
      { id: 1, from: 1, text: "Hey Divyesh! The new API endpoints are ready for testing.", time: '10:04 AM', read: true },
      { id: 2, from: 0, text: "Great! I'll test them this afternoon. Did you add rate limiting?", time: '10:06 AM', read: true },
      { id: 3, from: 1, text: "Yes, 100 req/min per API key. Also added detailed error codes.", time: '10:08 AM', read: true },
      { id: 4, from: 0, text: "Perfect. Can you document the new error codes in Notion?", time: '10:09 AM', read: true },
      { id: 5, from: 1, text: "Already done! Here's the link: notion.so/api-errors", time: '10:11 AM', read: true },
      { id: 6, from: 0, text: "You're on fire today 🔥", time: '10:12 AM', read: true },
      { id: 7, from: 1, text: "Also the deployment pipeline is green. We're good for the 4 PM release.", time: '10:15 AM', read: false },
    ],
  },
  { id: 2, contact: CONTACTS[1], pinned: true,  muted: false,
    messages: [
      { id: 1, from: 2, text: "Quick question about the v2.5 roadmap. Can we move the calendar feature to v2.6?", time: 'Yesterday', read: true },
      { id: 2, from: 0, text: "It's already 80% done so let's keep it in v2.5. What's the concern?", time: 'Yesterday', read: true },
      { id: 3, from: 2, text: "Client wants notification center in v2.5 more urgently. They're willing to pay extra.", time: 'Yesterday', read: true },
      { id: 4, from: 0, text: "Understood. Let's do both — calendar is nearly done, I can squeeze notifications in too.", time: 'Yesterday', read: true },
      { id: 5, from: 2, text: "You're amazing! The client will be thrilled. Sending the updated scope doc now.", time: 'Yesterday', read: false },
    ],
  },
  { id: 3, contact: CONTACTS[2], pinned: false, muted: false,
    messages: [
      { id: 1, from: 3, text: "Here are the final Figma files for the onboarding redesign.", time: 'Mon', read: true },
      { id: 2, from: 0, text: "These look incredible Sneha! Love the micro-animations.", time: 'Mon', read: true },
      { id: 3, from: 3, text: "Thanks! I also added dark mode variants for all components.", time: 'Mon', read: true },
      { id: 4, from: 3, text: "Let me know if you need any changes before handoff to Arjun.", time: 'Mon', read: true },
    ],
  },
  { id: 4, contact: CONTACTS[3], pinned: false, muted: true,
    messages: [
      { id: 1, from: 4, text: "Updated the Docker configs. Memory limit is now 2GB per container.", time: 'Mon', read: true },
      { id: 2, from: 0, text: "Looks good. Did you test with peak load scenarios?", time: 'Mon', read: true },
      { id: 3, from: 4, text: "Yes, ran 10k concurrent connections. Stable at 78% CPU.", time: 'Tue', read: true },
    ],
  },
  { id: 5, contact: CONTACTS[4], pinned: false, muted: false,
    messages: [
      { id: 1, from: 5, text: "Hi Divyesh, we absolutely love the new admin panel! 🎉", time: 'Tue', read: true },
      { id: 2, from: 0, text: "So glad to hear that Emma! Is there anything you'd like us to tweak?", time: 'Tue', read: true },
      { id: 3, from: 5, text: "Could you add a bulk export feature to the orders table?", time: 'Tue', read: true },
      { id: 4, from: 0, text: "Absolutely, we can have that ready by end of this sprint.", time: 'Tue', read: true },
      { id: 5, from: 5, text: "Perfect! Also, would it be possible to add custom report generation?", time: 'Wed', read: false },
    ],
  },
  { id: 6, contact: CONTACTS[5], pinned: false, muted: false,
    messages: [
      { id: 1, from: 6, text: "Following up on the API integration quote you sent last week.", time: 'Thu', read: true },
      { id: 2, from: 0, text: "Hi James! The quote is still valid. Would you like to schedule a call?", time: 'Thu', read: true },
      { id: 3, from: 6, text: "Yes, does Friday 3 PM work for you?", time: 'Thu', read: false },
    ],
  },
]

const AV_COLORS = [
  ['#0060ff','#00b8ff'],['#6d28d9','#a78bfa'],['#047857','#00e5b0'],
  ['#b45309','#f59e0b'],['#9d174d','#e879f9'],['#0369a1','#38bdf8'],
]

const STATUS_CFG = {
  online:  { color: '#00e896', glow: '0 0 6px rgba(0,232,150,.9)' },
  away:    { color: '#f59e0b', glow: '0 0 6px rgba(245,158,11,.9)' },
  offline: { color: '#2c5472', glow: 'none' },
}

// ── Sub-components ────────────────────────────────────────────────────────────
function V2Avatar({ name, idx, size = 'md', status }) {
  const [from, to] = AV_COLORS[idx % AV_COLORS.length]
  const ini = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
  const sz = size === 'sm' ? 'w-7 h-7 text-[10px]' : size === 'lg' ? 'w-10 h-10 text-sm' : 'w-9 h-9 text-xs'
  const dotSz = size === 'sm' ? 'w-2 h-2' : 'w-2.5 h-2.5'
  const sCfg = status ? STATUS_CFG[status] : null
  return (
    <div className="relative shrink-0">
      <div className={cn('rounded-full flex items-center justify-center font-black text-white', sz)}
        style={{ background: `linear-gradient(135deg,${from},${to})`, boxShadow: `0 0 12px ${to}40` }}>
        {ini}
      </div>
      {sCfg && (
        <span className={cn('absolute bottom-0 right-0 rounded-full border', dotSz)}
          style={{ background: sCfg.color, boxShadow: sCfg.glow, borderColor: '#06101e' }} />
      )}
    </div>
  )
}

function ActionMenu({ items, onClose }) {
  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="absolute right-0 top-full mt-1 w-48 rounded-xl z-50 py-1 overflow-hidden"
        style={{ background: '#0a1525', border: '1px solid rgba(0,140,220,.2)', boxShadow: '0 12px 40px rgba(0,0,0,.7)' }}>
        {items.map((item, i) => item.divider
          ? <div key={i} className="mx-3 my-1 h-px" style={{ background: 'rgba(0,140,220,.1)' }} />
          : (
            <button key={i} onClick={() => { item.action(); onClose() }}
              className={cn('flex items-center gap-2.5 px-3 py-2 w-full text-xs font-semibold transition-all',
                item.danger ? 'hover:bg-[rgba(255,45,85,.08)]' : 'hover:bg-[rgba(0,80,180,.12)]')}
              style={{ color: item.danger ? '#ff2d55' : '#cde8f8' }}>
              <item.icon size={12} style={{ color: item.danger ? '#ff2d55' : item.color || '#4a7a9b' }} />
              {item.label}
            </button>
          )
        )}
      </div>
    </>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function MessagesV2() {
  const toast = useToast()
  const [convos, setConvos]     = useState(INIT_CONVOS)
  const [activeId, setActiveId] = useState(1)
  const [search, setSearch]     = useState('')
  const [draft, setDraft]       = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const bottomRef = useRef(null)
  const inputRef  = useRef(null)

  const active = convos.find(c => c.id === activeId)
  const unreadOf = c => c.messages.filter(m => m.from !== 0 && !m.read).length
  const totalUnread = convos.reduce((s, c) => s + unreadOf(c), 0)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activeId, active?.messages?.length])

  const displayed = [...convos]
    .filter(c => c.contact.name.toLowerCase().includes(search.toLowerCase()) || c.contact.role.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0))

  function openConvo(id) {
    setActiveId(id)
    setConvos(prev => prev.map(c => c.id === id ? { ...c, messages: c.messages.map(m => ({ ...m, read: true })) } : c))
  }

  function sendMessage() {
    const text = draft.trim()
    if (!text || !active) return
    setConvos(prev => prev.map(c => c.id === activeId
      ? { ...c, messages: [...c.messages, { id: Date.now(), from: 0, text, time: 'Just now', read: false }] }
      : c
    ))
    setDraft('')
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  function togglePin(id)  { setConvos(prev => prev.map(c => c.id === id ? { ...c, pinned: !c.pinned } : c)) }
  function toggleMute(id) { setConvos(prev => prev.map(c => c.id === id ? { ...c, muted:  !c.muted  } : c)) }
  function deleteConvo(id) {
    setConvos(prev => {
      const rest = prev.filter(c => c.id !== id)
      if (activeId === id && rest.length) setActiveId(rest[0].id)
      return rest
    })
    toast.error('Conversation deleted')
  }

  const menuItems = active ? [
    { icon: Pin,     label: active.pinned ? 'Unpin' : 'Pin conversation',         action: () => togglePin(active.id),  color: '#00c8ff' },
    { icon: active.muted ? Bell : BellOff, label: active.muted ? 'Unmute' : 'Mute', action: () => toggleMute(active.id), color: '#f59e0b' },
    { icon: Archive, label: 'Archive',                                              action: () => toast.info('Archived'), color: '#8b5cf6' },
    { divider: true },
    { icon: Trash2,  label: 'Delete conversation',                                 action: () => deleteConvo(active.id), danger: true },
  ] : []

  return (
    <div className="p-5 h-full flex flex-col v2-fade-in" style={{ maxHeight: 'calc(100vh - 64px)' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4 shrink-0">
        <div>
          <div className="text-[9px] font-black tracking-[.2em] mb-1" style={{ color: '#2c5472' }}>COMMUNICATION HUB</div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            Messages
            {totalUnread > 0 && (
              <span className="text-xs font-black px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(255,45,85,.15)', color: '#ff2d55', border: '1px solid rgba(255,45,85,.3)' }}>
                {totalUnread} unread
              </span>
            )}
          </h1>
          <p className="text-sm mt-0.5" style={{ color: '#4a7a9b' }}>
            {totalUnread > 0 ? `${totalUnread} unread message${totalUnread > 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold v2-btn">
          <Plus size={13} /> New Message
        </button>
      </div>

      {/* Main chat interface */}
      <div className="flex flex-1 min-h-0 rounded-2xl overflow-hidden"
        style={{ border: '1px solid rgba(0,140,220,.15)', background: 'rgba(7,16,35,.9)' }}>

        {/* ── Conversation list ─────────────────────── */}
        <div className="w-72 shrink-0 flex flex-col" style={{ borderRight: '1px solid rgba(0,140,220,.1)' }}>
          {/* Search */}
          <div className="p-3" style={{ borderBottom: '1px solid rgba(0,140,220,.1)' }}>
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#2c5472' }} />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search conversations…"
                className="w-full pl-9 pr-3 h-8 text-xs v2-input" />
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto v2-scroll">
            {displayed.map((convo, ci) => {
              const last = convo.messages.at(-1)
              const u    = unreadOf(convo)
              const isAct = convo.id === activeId
              return (
                <div key={convo.id} onClick={() => openConvo(convo.id)}
                  className="flex items-start gap-3 px-3 py-3 cursor-pointer transition-all group relative"
                  style={{
                    borderBottom: '1px solid rgba(0,80,150,.07)',
                    background: isAct
                      ? 'linear-gradient(90deg,rgba(0,100,255,.18),rgba(0,60,180,.05))'
                      : 'transparent',
                    borderLeft: isAct ? '2px solid #00c8ff' : '2px solid transparent',
                  }}
                  onMouseEnter={e => { if (!isAct) e.currentTarget.style.background = 'rgba(0,60,150,.08)' }}
                  onMouseLeave={e => { if (!isAct) e.currentTarget.style.background = 'transparent' }}
                >
                  <V2Avatar name={convo.contact.name} idx={ci} size="md" status={convo.contact.status} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <div className="flex items-center gap-1 min-w-0">
                        {convo.pinned && <Pin size={9} style={{ color: '#00c8ff', flexShrink: 0 }} />}
                        <span className={cn('text-xs truncate', u > 0 ? 'font-black text-white' : 'font-semibold')}
                          style={{ color: u > 0 ? '#fff' : '#cde8f8' }}>
                          {convo.contact.name}
                        </span>
                      </div>
                      <span className="text-[9px] shrink-0" style={{ color: '#2c5472' }}>{last.time}</span>
                    </div>
                    <p className="text-[10px] truncate" style={{ color: u > 0 ? '#cde8f8' : '#4a7a9b', fontWeight: u > 0 ? 600 : 400 }}>
                      {last.from === 0 ? 'You: ' : ''}{last.text}
                    </p>
                    <div className="flex items-center justify-between mt-0.5">
                      <span className="text-[9px]" style={{ color: '#2c5472' }}>{convo.contact.role}</span>
                      <div className="flex items-center gap-1">
                        {convo.muted && <BellOff size={9} style={{ color: '#2c5472' }} />}
                        {u > 0 && (
                          <span className="w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-black text-white"
                            style={{ background: '#ff2d55', boxShadow: '0 0 6px rgba(255,45,85,.7)' }}>
                            {u}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Online count */}
          <div className="px-3 py-2.5 flex items-center gap-2" style={{ borderTop: '1px solid rgba(0,140,220,.1)' }}>
            <span className="w-2 h-2 rounded-full" style={{ background: '#00e896', boxShadow: '0 0 6px rgba(0,232,150,.8)' }} />
            <span className="text-[10px]" style={{ color: '#4a7a9b' }}>
              {CONTACTS.filter(c => c.status === 'online').length} online
            </span>
          </div>
        </div>

        {/* ── Chat area ────────────────────────────────── */}
        {active ? (
          <div className="flex-1 flex flex-col min-w-0">
            {/* Chat header */}
            <div className="flex items-center justify-between px-4 py-3 shrink-0"
              style={{ borderBottom: '1px solid rgba(0,140,220,.1)', background: 'rgba(0,20,50,.3)' }}>
              <div className="flex items-center gap-3">
                <V2Avatar name={active.contact.name} idx={CONTACTS.findIndex(c=>c.id===active.contact.id)} size="md" status={active.contact.status} />
                <div>
                  <div className="text-sm font-black text-white">{active.contact.name}</div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full"
                      style={{ background: STATUS_CFG[active.contact.status].color, boxShadow: STATUS_CFG[active.contact.status].glow }} />
                    <span className="text-[10px] capitalize" style={{ color: '#4a7a9b' }}>
                      {active.contact.status} · {active.contact.role}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {[
                  { icon: Phone, label: 'Call',  action: () => toast.info('Starting call…') },
                  { icon: Video, label: 'Video',  action: () => toast.info('Starting video call…') },
                ].map(a => (
                  <button key={a.label} onClick={a.action}
                    className="w-8 h-8 rounded-xl flex items-center justify-center v2-btn-ghost transition-all">
                    <a.icon size={15} style={{ color: '#4a7a9b' }} />
                  </button>
                ))}
                <div className="relative">
                  <button onClick={() => setMenuOpen(v => !v)}
                    className="w-8 h-8 rounded-xl flex items-center justify-center v2-btn-ghost">
                    <MoreHorizontal size={15} style={{ color: '#4a7a9b' }} />
                  </button>
                  {menuOpen && <ActionMenu items={menuItems} onClose={() => setMenuOpen(false)} />}
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto v2-scroll px-4 py-4 space-y-3">
              <div className="text-center mb-4">
                <span className="text-[9px] font-black tracking-widest px-3 py-1 rounded-full"
                  style={{ background: 'rgba(0,80,150,.2)', color: '#4a7a9b', border: '1px solid rgba(0,140,220,.15)' }}>
                  TODAY
                </span>
              </div>

              {active.messages.map((msg, i) => {
                const isMe   = msg.from === 0
                const prev   = active.messages[i - 1]
                const showAv = !isMe && (!prev || prev.from !== msg.from)

                return (
                  <div key={msg.id} className={cn('flex items-end gap-2', isMe ? 'flex-row-reverse' : 'flex-row')}>
                    {/* Avatar placeholder */}
                    {!isMe && (
                      <div className="shrink-0 mb-1">
                        {showAv
                          ? <V2Avatar name={active.contact.name} idx={CONTACTS.findIndex(c=>c.id===active.contact.id)} size="sm" />
                          : <div className="w-7" />}
                      </div>
                    )}

                    <div className={cn('max-w-[68%] flex flex-col gap-1', isMe ? 'items-end' : 'items-start')}>
                      <div className={cn('px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed', isMe ? 'rounded-br-sm' : 'rounded-bl-sm')}
                        style={isMe
                          ? { background: 'linear-gradient(135deg,#0058ee,#0096ff)', color: '#fff', boxShadow: '0 2px 20px rgba(0,100,255,.35)' }
                          : { background: 'rgba(0,30,70,.7)', color: '#cde8f8', border: '1px solid rgba(0,140,220,.15)' }}>
                        {msg.text}
                      </div>
                      <div className={cn('flex items-center gap-1 px-1', isMe ? 'flex-row-reverse' : 'flex-row')}>
                        <span className="text-[9px]" style={{ color: '#2c5472' }}>{msg.time}</span>
                        {isMe && (msg.read
                          ? <CheckCheck size={11} style={{ color: '#00c8ff' }} />
                          : <Check      size={11} style={{ color: '#4a7a9b' }} />)}
                      </div>
                    </div>
                  </div>
                )
              })}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="px-4 py-3 shrink-0" style={{ borderTop: '1px solid rgba(0,140,220,.1)' }}>
              <div className="flex items-end gap-2 rounded-xl px-3 py-2 transition-all"
                style={{ background: 'rgba(0,20,50,.6)', border: '1px solid rgba(0,140,220,.2)' }}
                onFocus={e => e.currentTarget.style.borderColor = 'rgba(0,200,255,.5)'}
                onBlur={e => e.currentTarget.style.borderColor = 'rgba(0,140,220,.2)'}
              >
                <button className="p-1 transition-all shrink-0 v2-btn-ghost rounded-lg">
                  <Paperclip size={15} style={{ color: '#4a7a9b' }} />
                </button>
                <textarea
                  ref={inputRef}
                  value={draft}
                  onChange={e => setDraft(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() } }}
                  placeholder={`Message ${active.contact.name.split(' ')[0]}…`}
                  rows={1}
                  className="flex-1 bg-transparent text-sm focus:outline-none resize-none max-h-28 v2-scroll"
                  style={{ color: '#cde8f8', lineHeight: '1.5' }}
                />
                <button className="p-1 transition-all shrink-0 v2-btn-ghost rounded-lg">
                  <Smile size={15} style={{ color: '#4a7a9b' }} />
                </button>
                <button onClick={sendMessage} disabled={!draft.trim()}
                  className={cn('w-8 h-8 rounded-xl flex items-center justify-center transition-all shrink-0',
                    draft.trim() ? 'v2-btn' : 'opacity-30 cursor-not-allowed')}
                  style={draft.trim() ? {} : { background: 'rgba(0,80,180,.2)', border: '1px solid rgba(0,140,220,.15)' }}>
                  <Send size={13} className="text-white" />
                </button>
              </div>
              <p className="text-[9px] mt-1.5 px-1" style={{ color: '#1e3d55' }}>
                Press Enter to send · Shift+Enter for new line
              </p>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                style={{ background: 'rgba(0,80,180,.15)', border: '1px solid rgba(0,140,220,.2)' }}>
                <Search size={24} style={{ color: '#2c5472' }} />
              </div>
              <p className="font-bold text-white">Select a conversation</p>
              <p className="text-xs mt-1" style={{ color: '#4a7a9b' }}>Choose from the left to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
