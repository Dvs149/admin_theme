import { useState, useRef, useEffect } from 'react'
import {
  MessageCircle, X, Send, Bot, Minimize2,
  RotateCcw, Sparkles
} from 'lucide-react'
import { cn } from '../../utils/cn'

const QUICK_PROMPTS = [
  'How do I add a new user?',
  'Where can I view my invoices?',
  'How do I export data?',
  'What is my current plan?',
]

const BOT_ANSWERS = {
  'how do i add a new user': 'To add a new user, go to **Users → Create User** from the sidebar. Fill in the name, email, role, and click Save. They will receive an email to set their password.',
  'where can i view my invoices': 'Your invoices are under **Settings → Billing**. You can download PDFs, view payment history, and manage your subscription from there.',
  'how do i export data': 'You can export data from most list pages (Users, Orders, Products) using the **Export** button in the top-right toolbar. CSV and Excel formats are supported.',
  'what is my current plan': 'You are on the **Pro Plan**. You can view plan details, usage limits, and upgrade options under **Settings → Billing**.',
  'hello': 'Hi there! 👋 I\'m your AdminPanel assistant. How can I help you today?',
  'hi': 'Hey! How can I assist you today?',
  'help': 'Sure! Here are some things I can help with:\n• Managing users and roles\n• Navigating settings & billing\n• Exporting data\n• Understanding analytics\n\nJust ask me anything!',
  'how do i change my password': 'Head to **Settings → Security** and click **Change Password**. You\'ll need your current password and the new one (min. 8 characters).',
  'how do i update my profile': 'Go to **Settings → Profile** from the sidebar or click your avatar in the top-right and select **My Profile**.',
  'where is analytics': 'The **Analytics** page is in the sidebar under the main navigation. It shows traffic, revenue trends, and user activity.',
}

function getBotReply(input) {
  const key = input.toLowerCase().trim().replace(/[?!.]/g, '')
  for (const [pattern, answer] of Object.entries(BOT_ANSWERS)) {
    if (key.includes(pattern) || pattern.includes(key)) return answer
  }
  return "I'm not sure about that one yet, but I'm learning! You can also visit **Help & Support** in the sidebar for documentation and contact options."
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2">
      <div className="w-7 h-7 rounded-full bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center shrink-0">
        <Bot size={14} className="text-primary-600 dark:text-primary-400" />
      </div>
      <div className="bg-gray-100 dark:bg-gray-700 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1">
        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
      </div>
    </div>
  )
}

function MessageBubble({ msg }) {
  const isBot = msg.role === 'bot'
  const parts = msg.text.split(/\*\*(.*?)\*\*/g)

  return (
    <div className={cn('flex items-end gap-2', isBot ? '' : 'flex-row-reverse')}>
      {isBot && (
        <div className="w-7 h-7 rounded-full bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center shrink-0">
          <Bot size={14} className="text-primary-600 dark:text-primary-400" />
        </div>
      )}
      <div className={cn(
        'max-w-[78%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line',
        isBot
          ? 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-sm'
          : 'bg-primary-600 text-white rounded-br-sm'
      )}>
        {parts.map((part, i) =>
          i % 2 === 1
            ? <strong key={i}>{part}</strong>
            : <span key={i}>{part}</span>
        )}
      </div>
    </div>
  )
}

const INITIAL_MESSAGES = [
  {
    id: 1,
    role: 'bot',
    text: "Hi! I'm your AdminPanel assistant ✨\n\nHow can I help you today?",
  },
]

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [minimised, setMinimised] = useState(false)
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [unread, setUnread] = useState(0)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) {
      setUnread(0)
      setMinimised(false)
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [open])

  useEffect(() => {
    if (open && !minimised) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, typing, open, minimised])

  function sendMessage(text) {
    const userText = (text || input).trim()
    if (!userText) return
    setInput('')

    const userMsg = { id: Date.now(), role: 'user', text: userText }
    setMessages(prev => [...prev, userMsg])
    setTyping(true)

    setTimeout(() => {
      const reply = getBotReply(userText)
      setTyping(false)
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'bot', text: reply }])
      if (!open || minimised) setUnread(n => n + 1)
    }, 900 + Math.random() * 600)
  }

  function reset() {
    setMessages(INITIAL_MESSAGES)
    setInput('')
    setTyping(false)
  }

  return (
    <>
      {/* Chat window */}
      {open && (
        <div className={cn(
          'fixed bottom-20 right-5 z-50 w-[340px] flex flex-col rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300',
          'bg-white dark:bg-gray-900',
          minimised ? 'h-[54px]' : 'h-[500px]'
        )}>
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 bg-primary-600 text-white shrink-0">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <Sparkles size={15} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm leading-tight">AdminPanel Assistant</p>
              <p className="text-xs text-primary-200 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                Online
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={reset}
                title="New conversation"
                className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
              >
                <RotateCcw size={14} />
              </button>
              <button
                onClick={() => setMinimised(m => !m)}
                title={minimised ? 'Expand' : 'Minimise'}
                className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
              >
                <Minimize2 size={14} />
              </button>
              <button
                onClick={() => setOpen(false)}
                title="Close"
                className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {!minimised && (
            <>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-thin">
                {messages.map(msg => (
                  <MessageBubble key={msg.id} msg={msg} />
                ))}
                {typing && <TypingIndicator />}
                <div ref={bottomRef} />
              </div>

              {/* Quick prompts */}
              {messages.length === 1 && !typing && (
                <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map(q => (
                    <button
                      key={q}
                      onClick={() => sendMessage(q)}
                      className="text-xs px-2.5 py-1.5 rounded-full border border-primary-200 dark:border-primary-800 text-primary-700 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-950/30 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {/* Input */}
              <div className="px-4 py-3 border-t border-gray-100 dark:border-gray-700 flex items-center gap-2 shrink-0">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                  placeholder="Type a message…"
                  className="flex-1 text-sm bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 rounded-xl px-3.5 py-2 outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
                <button
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || typing}
                  className="w-9 h-9 rounded-xl bg-primary-600 hover:bg-primary-700 disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center transition-colors shrink-0"
                >
                  <Send size={15} />
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* FAB toggle */}
      <button
        onClick={() => setOpen(o => !o)}
        className={cn(
          'fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300',
          open
            ? 'bg-gray-700 dark:bg-gray-600 hover:bg-gray-800 dark:hover:bg-gray-500'
            : 'bg-primary-600 hover:bg-primary-700'
        )}
      >
        <span className={cn('transition-all duration-300', open ? 'rotate-0 scale-100' : 'rotate-0 scale-100')}>
          {open ? <X size={22} className="text-white" /> : <MessageCircle size={22} className="text-white" />}
        </span>
        {!open && unread > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            {unread}
          </span>
        )}
      </button>
    </>
  )
}
