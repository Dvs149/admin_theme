import { useState, useRef, useEffect } from 'react'
import {
  Search, Send, Plus, MoreHorizontal, Phone, Video, Star,
  Paperclip, Smile, Check, CheckCheck, Circle, ArrowLeft,
  Trash2, Archive, Bell, BellOff, Pin
} from 'lucide-react'
import Avatar from '../../components/ui/Avatar'
import Breadcrumb from '../../components/ui/Breadcrumb'
import Dropdown from '../../components/ui/Dropdown'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../utils/cn'

const ME = { id: 0, name: 'Divyesh Lunagariya', email: '149dvs@gmail.com' }

const CONTACTS = [
  { id: 1, name: 'Raj Patel',      email: 'raj@company.com',    status: 'online',  role: 'Backend Lead' },
  { id: 2, name: 'Priya Sharma',   email: 'priya@company.com',  status: 'online',  role: 'Product Manager' },
  { id: 3, name: 'Sneha Mehta',    email: 'sneha@company.com',  status: 'away',    role: 'UI Designer' },
  { id: 4, name: 'Arjun Verma',    email: 'arjun@company.com',  status: 'offline', role: 'DevOps Engineer' },
  { id: 5, name: 'Emma Wilson',    email: 'emma@client.com',    status: 'online',  role: 'Client — Acme Corp' },
  { id: 6, name: 'James Liu',      email: 'james@client.com',   status: 'offline', role: 'Client — TechFlow' },
]

const INIT_CONVOS = [
  {
    id: 1, contact: CONTACTS[0], pinned: true, muted: false,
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
  {
    id: 2, contact: CONTACTS[1], pinned: true, muted: false,
    messages: [
      { id: 1, from: 2, text: "Quick question about the v2.5 roadmap. Can we move the calendar feature to v2.6?", time: 'Yesterday', read: true },
      { id: 2, from: 0, text: "It's already 80% done so let's keep it in v2.5. What's the concern?", time: 'Yesterday', read: true },
      { id: 3, from: 2, text: "Client wants notification center in v2.5 more urgently. They're willing to pay extra.", time: 'Yesterday', read: true },
      { id: 4, from: 0, text: "Understood. Let's do both — calendar is nearly done, I can squeeze notifications in too.", time: 'Yesterday', read: true },
      { id: 5, from: 2, text: "You're amazing! The client will be thrilled. Sending the updated scope doc now.", time: 'Yesterday', read: false },
    ],
  },
  {
    id: 3, contact: CONTACTS[2], pinned: false, muted: false,
    messages: [
      { id: 1, from: 3, text: "Here are the final Figma files for the onboarding redesign.", time: 'Mon', read: true },
      { id: 2, from: 0, text: "These look incredible Sneha! Love the micro-animations on the progress steps.", time: 'Mon', read: true },
      { id: 3, from: 3, text: "Thanks! I also added dark mode variants for all components.", time: 'Mon', read: true },
      { id: 4, from: 3, text: "Let me know if you need any changes before handoff to Arjun.", time: 'Mon', read: true },
    ],
  },
  {
    id: 4, contact: CONTACTS[3], pinned: false, muted: true,
    messages: [
      { id: 1, from: 4, text: "Updated the Docker configs. Memory limit is now 2GB per container.", time: 'Mon', read: true },
      { id: 2, from: 0, text: "Looks good. Did you test with peak load scenarios?", time: 'Mon', read: true },
      { id: 3, from: 4, text: "Yes, ran 10k concurrent connections. Stable at 78% CPU.", time: 'Tue', read: true },
    ],
  },
  {
    id: 5, contact: CONTACTS[4], pinned: false, muted: false,
    messages: [
      { id: 1, from: 5, text: "Hi Divyesh, we absolutely love the new admin panel! 🎉", time: 'Tue', read: true },
      { id: 2, from: 0, text: "So glad to hear that Emma! Is there anything you'd like us to tweak?", time: 'Tue', read: true },
      { id: 3, from: 5, text: "Could you add a bulk export feature to the orders table?", time: 'Tue', read: true },
      { id: 4, from: 0, text: "Absolutely, we can have that ready by end of this sprint.", time: 'Tue', read: true },
      { id: 5, from: 5, text: "Perfect! Also, would it be possible to add custom report generation?", time: 'Wed', read: false },
    ],
  },
  {
    id: 6, contact: CONTACTS[5], pinned: false, muted: false,
    messages: [
      { id: 1, from: 6, text: "Following up on the API integration quote you sent last week.", time: 'Thu', read: true },
      { id: 2, from: 0, text: "Hi James! The quote is still valid. Would you like to schedule a call?", time: 'Thu', read: true },
      { id: 3, from: 6, text: "Yes, does Friday 3 PM work for you?", time: 'Thu', read: false },
    ],
  },
]

function MessageBubble({ msg, isMe, showAvatar, contact }) {
  return (
    <div className={cn('flex items-end gap-2 group', isMe ? 'flex-row-reverse' : 'flex-row')}>
      {!isMe && (
        <div className="shrink-0 mb-1">
          {showAvatar ? <Avatar name={contact.name} size="xs" /> : <div className="w-6" />}
        </div>
      )}
      <div className={cn('max-w-[72%]', isMe ? 'items-end' : 'items-start', 'flex flex-col gap-1')}>
        <div className={cn(
          'px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed',
          isMe
            ? 'bg-primary-600 text-white rounded-br-md'
            : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-md'
        )}>
          {msg.text}
        </div>
        <div className={cn('flex items-center gap-1 px-1', isMe ? 'flex-row-reverse' : 'flex-row')}>
          <span className="text-[10px] text-gray-400">{msg.time}</span>
          {isMe && (
            msg.read
              ? <CheckCheck size={12} className="text-primary-400" />
              : <Check size={12} className="text-gray-400" />
          )}
        </div>
      </div>
    </div>
  )
}

export default function MessagesPage() {
  const toast = useToast()
  const [convos, setConvos] = useState(INIT_CONVOS)
  const [activeId, setActiveId] = useState(1)
  const [search, setSearch] = useState('')
  const [draft, setDraft] = useState('')
  const [mobileView, setMobileView] = useState('list')
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  const active = convos.find(c => c.id === activeId)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activeId, active?.messages?.length])

  const unread = (convo) => convo.messages.filter(m => m.from !== 0 && !m.read).length

  const filteredConvos = convos.filter(c =>
    c.contact.name.toLowerCase().includes(search.toLowerCase()) ||
    c.contact.role.toLowerCase().includes(search.toLowerCase())
  )

  const sortedConvos = [...filteredConvos].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1
    if (!a.pinned && b.pinned) return 1
    return 0
  })

  const sendMessage = () => {
    const text = draft.trim()
    if (!text || !active) return
    const newMsg = { id: Date.now(), from: 0, text, time: 'Just now', read: false }
    setConvos(prev => prev.map(c =>
      c.id === activeId ? { ...c, messages: [...c.messages, newMsg] } : c
    ))
    setDraft('')
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  const markRead = (id) => {
    setConvos(prev => prev.map(c =>
      c.id === id ? { ...c, messages: c.messages.map(m => ({ ...m, read: true })) } : c
    ))
  }

  const openConvo = (id) => {
    setActiveId(id)
    markRead(id)
    setMobileView('chat')
  }

  const togglePin = (id) => setConvos(prev => prev.map(c => c.id === id ? { ...c, pinned: !c.pinned } : c))
  const toggleMute = (id) => setConvos(prev => prev.map(c => c.id === id ? { ...c, muted: !c.muted } : c))
  const deleteConvo = (id) => {
    setConvos(prev => prev.filter(c => c.id !== id))
    if (activeId === id) setActiveId(convos.find(c => c.id !== id)?.id)
    toast.error('Conversation deleted')
  }

  const totalUnread = convos.reduce((s, c) => s + unread(c), 0)

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <Breadcrumb items={[{ label: 'Messages' }]} />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">Messages</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {totalUnread > 0 ? `${totalUnread} unread message${totalUnread > 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>
        <button onClick={() => toast.info('New conversation')}
          className="flex items-center gap-1.5 text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors">
          <Plus size={16} /> New
        </button>
      </div>

      <div className="card overflow-hidden flex" style={{ height: '72vh' }}>
        {/* Sidebar — conversation list */}
        <div className={cn(
          'w-full sm:w-72 lg:w-80 border-r border-gray-100 dark:border-gray-700 flex flex-col shrink-0',
          mobileView === 'chat' ? 'hidden sm:flex' : 'flex'
        )}>
          {/* Search */}
          <div className="p-3 border-b border-gray-100 dark:border-gray-700">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search conversations…"
                className="w-full pl-9 pr-3 h-9 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
          </div>

          {/* Conversation list */}
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            {sortedConvos.map(convo => {
              const last = convo.messages[convo.messages.length - 1]
              const u = unread(convo)
              const isActive = convo.id === activeId
              return (
                <div key={convo.id}
                  onClick={() => openConvo(convo.id)}
                  className={cn(
                    'flex items-start gap-3 px-4 py-3.5 cursor-pointer transition-colors border-b border-gray-50 dark:border-gray-800/60 group',
                    isActive
                      ? 'bg-primary-50 dark:bg-primary-950/30 border-r-2 border-r-primary-500'
                      : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'
                  )}>
                  <div className="relative shrink-0">
                    <Avatar name={convo.contact.name} size="md" />
                    <span className={cn('absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-gray-800',
                      convo.contact.status === 'online' ? 'bg-green-500' :
                      convo.contact.status === 'away'   ? 'bg-amber-500' : 'bg-gray-300'
                    )} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <div className="flex items-center gap-1.5 min-w-0">
                        {convo.pinned && <Pin size={10} className="text-primary-400 shrink-0" />}
                        <p className={cn('text-sm truncate', u > 0 ? 'font-bold text-gray-900 dark:text-gray-100' : 'font-medium text-gray-700 dark:text-gray-300')}>
                          {convo.contact.name}
                        </p>
                      </div>
                      <span className="text-[10px] text-gray-400 shrink-0">{last.time}</span>
                    </div>
                    <p className={cn('text-xs truncate', u > 0 ? 'text-gray-700 dark:text-gray-300 font-medium' : 'text-gray-400')}>
                      {last.from === 0 ? 'You: ' : ''}{last.text}
                    </p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[10px] text-gray-400">{convo.contact.role}</span>
                      <div className="flex items-center gap-1">
                        {convo.muted && <BellOff size={10} className="text-gray-300" />}
                        {u > 0 && (
                          <span className="w-4 h-4 rounded-full bg-primary-600 text-white text-[9px] font-bold flex items-center justify-center">{u}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Chat area */}
        {active && (
          <div className={cn(
            'flex-1 flex flex-col min-w-0',
            mobileView === 'list' ? 'hidden sm:flex' : 'flex'
          )}>
            {/* Chat header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100 dark:border-gray-700 shrink-0">
              <div className="flex items-center gap-3">
                <button onClick={() => setMobileView('list')} className="sm:hidden p-1 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 mr-1">
                  <ArrowLeft size={16} />
                </button>
                <div className="relative">
                  <Avatar name={active.contact.name} size="md" />
                  <span className={cn('absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-gray-800',
                    active.contact.status === 'online' ? 'bg-green-500' :
                    active.contact.status === 'away'   ? 'bg-amber-500' : 'bg-gray-300'
                  )} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{active.contact.name}</p>
                  <p className="text-xs text-gray-400 capitalize">{active.contact.status} · {active.contact.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button className="p-2 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><Phone size={16} /></button>
                <button className="p-2 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><Video size={16} /></button>
                <Dropdown
                  trigger={<button className="p-2 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><MoreHorizontal size={16} /></button>}
                  align="right"
                  items={[
                    { icon: Pin,     label: active.pinned ? 'Unpin' : 'Pin conversation', onClick: () => togglePin(active.id) },
                    { icon: active.muted ? Bell : BellOff, label: active.muted ? 'Unmute' : 'Mute notifications', onClick: () => toggleMute(active.id) },
                    { icon: Archive, label: 'Archive', onClick: () => toast.info('Archived') },
                    { type: 'divider' },
                    { icon: Trash2,  label: 'Delete conversation', danger: true, onClick: () => deleteConvo(active.id) },
                  ]}
                />
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3 scrollbar-thin">
              <div className="text-center">
                <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-400 px-3 py-1 rounded-full">Today</span>
              </div>
              {active.messages.map((msg, i) => {
                const isMe = msg.from === 0
                const prev = active.messages[i - 1]
                const showAvatar = !isMe && (!prev || prev.from !== msg.from)
                return (
                  <MessageBubble key={msg.id} msg={msg} isMe={isMe} showAvatar={showAvatar} contact={active.contact} />
                )
              })}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-gray-100 dark:border-gray-700 shrink-0">
              <div className="msg-compose flex items-end gap-2 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 px-3 py-2.5 focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-transparent transition-all">
                <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-1 transition-colors shrink-0">
                  <Paperclip size={16} />
                </button>
                <textarea
                  ref={inputRef}
                  value={draft}
                  onChange={e => setDraft(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() } }}
                  placeholder={`Message ${active.contact.name.split(' ')[0]}…`}
                  rows={1}
                  className="flex-1 bg-transparent text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none resize-none max-h-28 scrollbar-thin"
                  style={{ lineHeight: '1.5' }}
                />
                <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-1 transition-colors shrink-0">
                  <Smile size={16} />
                </button>
                <button
                  onClick={sendMessage}
                  disabled={!draft.trim()}
                  className={cn(
                    'p-2 rounded-xl transition-colors shrink-0',
                    draft.trim()
                      ? 'bg-primary-600 text-white hover:bg-primary-700'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                  )}>
                  <Send size={14} />
                </button>
              </div>
              <p className="text-[10px] text-gray-400 mt-1.5 px-1">Press Enter to send · Shift+Enter for new line</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
