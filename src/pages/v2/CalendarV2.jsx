import { useState, useMemo } from 'react'
import { ChevronLeft, ChevronRight, Plus, Clock, Users, Check, X, Flag } from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../utils/cn'

// ── Data ─────────────────────────────────────────────────────────────────────
const EVENTS = [
  { id:1,  title:'Team Standup',             date:'2026-05-04', time:'09:00', type:'meeting',  priority:'low',    done:false, attendees:['Divyesh','Raj','Priya'],        desc:'Daily sync with the engineering team. Review blockers and progress.' },
  { id:2,  title:'Deploy v2.4 to Production',date:'2026-05-06', time:'14:00', type:'deadline', priority:'high',   done:true,  attendees:['Divyesh'],                     desc:'Production deployment of v2.4. Includes auth refactor and new dashboard charts.' },
  { id:3,  title:'Design Review',            date:'2026-05-08', time:'11:00', type:'meeting',  priority:'medium', done:false, attendees:['Divyesh','Sneha','Arjun'],      desc:'Review updated Figma mockups for the onboarding flow.' },
  { id:4,  title:'Write Unit Tests',         date:'2026-05-09', time:'10:00', type:'task',     priority:'medium', done:true,  attendees:['Divyesh'],                     desc:'Add unit tests for the new API settings component.' },
  { id:5,  title:'Client Demo',              date:'2026-05-12', time:'15:00', type:'meeting',  priority:'high',   done:false, attendees:['Divyesh','Raj','Client'],       desc:'Demonstrate the new admin panel to Acme Corp.' },
  { id:6,  title:'Q2 Report Due',            date:'2026-05-14', time:'18:00', type:'deadline', priority:'high',   done:false, attendees:['Divyesh'],                     desc:'Q2 performance metrics report due by end of day.' },
  { id:7,  title:'Renew SSL Certificate',    date:'2026-05-15', time:'09:00', type:'reminder', priority:'high',   done:false, attendees:['Divyesh'],                     desc:'SSL certificate for api.adminpanel.io expires in 7 days.' },
  { id:8,  title:'Sprint Planning',          date:'2026-05-18', time:'10:00', type:'meeting',  priority:'medium', done:false, attendees:['Divyesh','Raj','Priya','Sneha'],desc:'Plan tasks for sprint 14. Capacity: 40 points.' },
  { id:9,  title:'Refactor Auth Module',     date:'2026-05-19', time:'09:00', type:'task',     priority:'medium', done:false, attendees:['Divyesh'],                     desc:'Refactor authentication to use JWT refresh tokens.' },
  { id:10, title:'v2.5 Feature Freeze',      date:'2026-05-21', time:'17:00', type:'deadline', priority:'high',   done:false, attendees:['Divyesh','Raj'],                desc:'No new features after this for v2.5. Bug fixes only.' },
  { id:11, title:'Pay Server Invoice',       date:'2026-05-22', time:'12:00', type:'reminder', priority:'medium', done:false, attendees:['Divyesh'],                     desc:'Monthly AWS invoice of ~$340 due via company card.' },
  { id:12, title:'Code Review Session',      date:'2026-05-26', time:'14:00', type:'meeting',  priority:'low',    done:false, attendees:['Divyesh','Arjun'],              desc:'Peer review of the new table component.' },
  { id:13, title:'Update Dependencies',      date:'2026-05-26', time:'11:00', type:'task',     priority:'low',    done:false, attendees:['Divyesh'],                     desc:'Run npm audit and update to latest stable versions.' },
  { id:14, title:'v2.5 Release',             date:'2026-05-28', time:'12:00', type:'release',  priority:'high',   done:false, attendees:['Divyesh','Raj','Priya'],        desc:'Public release of v2.5. Publish release notes.' },
  { id:15, title:'Monthly 1:1 with Raj',     date:'2026-05-30', time:'10:00', type:'meeting',  priority:'medium', done:false, attendees:['Divyesh','Raj'],                desc:'Monthly career check-in and team expansion topics.' },
  { id:16, title:'Review Analytics Dashboard',date:'2026-05-30',time:'15:00', type:'task',     priority:'medium', done:false, attendees:['Divyesh'],                     desc:'Improve analytics dashboard. Add PDF export.' },
  { id:17, title:'Backup Database',          date:'2026-06-01', time:'02:00', type:'reminder', priority:'high',   done:false, attendees:['Divyesh'],                     desc:'Monthly database backup. Verify integrity.' },
  { id:18, title:'Onboarding: New Dev',      date:'2026-06-03', time:'10:00', type:'meeting',  priority:'medium', done:false, attendees:['Divyesh','Priya'],              desc:'Onboard new team member. Walk through codebase.' },
]

const DAYS   = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']

const TYPE_CFG = {
  meeting:  { color:'#00c8ff', bg:'rgba(0,200,255,.12)',  border:'rgba(0,200,255,.3)',  label:'Meeting'  },
  task:     { color:'#8b5cf6', bg:'rgba(139,92,246,.12)', border:'rgba(139,92,246,.3)', label:'Task'     },
  deadline: { color:'#ff2d55', bg:'rgba(255,45,85,.12)',  border:'rgba(255,45,85,.3)',  label:'Deadline' },
  reminder: { color:'#f59e0b', bg:'rgba(245,158,11,.12)', border:'rgba(245,158,11,.3)', label:'Reminder' },
  release:  { color:'#00e896', bg:'rgba(0,232,150,.12)',  border:'rgba(0,232,150,.3)',  label:'Release'  },
}

const PRIORITY_CFG = {
  high:   { color:'#ff2d55', label:'High' },
  medium: { color:'#f59e0b', label:'Medium' },
  low:    { color:'#6b9dbf', label:'Low' },
}

function fmt(d) { return d.toISOString().slice(0, 10) }

export default function CalendarV2() {
  const toast = useToast()
  const today = new Date(2026, 4, 30)
  const [current, setCurrent]   = useState({ year: 2026, month: 4 })
  const [selected, setSelected] = useState(fmt(today))
  const [done, setDone]         = useState(() => new Set(EVENTS.filter(e => e.done).map(e => e.id)))
  const [detail, setDetail]     = useState(null)

  const firstDay    = new Date(current.year, current.month, 1).getDay()
  const daysInMonth = new Date(current.year, current.month + 1, 0).getDate()
  const daysInPrev  = new Date(current.year, current.month, 0).getDate()
  const totalCells  = Math.ceil((firstDay + daysInMonth) / 7) * 7

  const cells = Array.from({ length: totalCells }, (_, i) => {
    if (i < firstDay) return { day: daysInPrev - firstDay + i + 1, cur: false }
    if (i >= firstDay + daysInMonth) return { day: i - firstDay - daysInMonth + 1, cur: false }
    return { day: i - firstDay + 1, cur: true }
  })

  const eventMap = useMemo(() => {
    const m = {}
    EVENTS.forEach(e => { m[e.date] = [...(m[e.date] || []), e] })
    return m
  }, [])

  const todayStr = fmt(today)
  const prev = () => setCurrent(c => c.month === 0 ? { year: c.year-1, month: 11 } : { year: c.year, month: c.month-1 })
  const next = () => setCurrent(c => c.month === 11 ? { year: c.year+1, month:  0 } : { year: c.year, month: c.month+1 })

  const selEvents = (eventMap[selected] || []).sort((a,b) => a.time.localeCompare(b.time))
  const upcoming  = EVENTS.filter(e => e.date >= todayStr && !done.has(e.id)).sort((a,b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time)).slice(0, 5)

  function toggleDone(id) { setDone(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n }) }

  const typeStats = Object.entries(TYPE_CFG).map(([key, cfg]) => ({
    ...cfg, key, count: EVENTS.filter(e => e.type === key).length,
  }))

  return (
    <div className="p-5 space-y-4 v2-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[9px] font-black tracking-[.2em] mb-1" style={{ color:'#2c5472' }}>SCHEDULE</div>
          <h1 className="text-2xl font-black text-white">Calendar</h1>
          <p className="text-sm mt-0.5" style={{ color:'#4a7a9b' }}>{EVENTS.length} events this month</p>
        </div>
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold v2-btn">
          <Plus size={14} /> New Event
        </button>
      </div>

      {/* Type legend row */}
      <div className="flex items-center gap-2 flex-wrap">
        {typeStats.map(t => (
          <div key={t.key} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold"
            style={{ background: t.bg, border:`1px solid ${t.border}` }}>
            <span className="w-2 h-2 rounded-full" style={{ background:t.color, boxShadow:`0 0 5px ${t.color}` }} />
            <span style={{ color:t.color }}>{t.label}</span>
            <span className="font-black" style={{ color:t.color }}>{t.count}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-4 items-start">
        {/* ── Calendar grid ── */}
        <div className="flex-1 v2-card p-4 min-w-0">
          {/* Month nav */}
          <div className="flex items-center justify-between mb-5">
            <button onClick={prev} className="w-8 h-8 rounded-xl flex items-center justify-center v2-btn-ghost">
              <ChevronLeft size={16} style={{ color:'#4a7a9b' }} />
            </button>
            <div className="text-center">
              <h2 className="font-black text-white text-lg">{MONTHS[current.month]}</h2>
              <div className="text-xs" style={{ color:'#4a7a9b' }}>{current.year}</div>
            </div>
            <button onClick={next} className="w-8 h-8 rounded-xl flex items-center justify-center v2-btn-ghost">
              <ChevronRight size={16} style={{ color:'#4a7a9b' }} />
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 mb-2">
            {DAYS.map(d => (
              <div key={d} className="text-center text-[10px] font-black tracking-widest py-1" style={{ color:'#2c5472' }}>{d}</div>
            ))}
          </div>

          {/* Cells */}
          <div className="grid grid-cols-7 gap-0.5">
            {cells.map((cell, i) => {
              if (!cell.cur) {
                return <div key={i} className="h-16 rounded-xl p-1" style={{ background:'rgba(0,20,50,.2)' }}>
                  <span className="text-xs" style={{ color:'#1e3d55' }}>{cell.day}</span>
                </div>
              }
              const dateStr = `${current.year}-${String(current.month+1).padStart(2,'0')}-${String(cell.day).padStart(2,'0')}`
              const dayEvents = eventMap[dateStr] || []
              const isToday   = dateStr === todayStr
              const isSel     = dateStr === selected
              return (
                <div key={i} onClick={() => { setSelected(dateStr); setDetail(null) }}
                  className="h-16 rounded-xl p-1.5 cursor-pointer transition-all flex flex-col"
                  style={{
                    background: isSel ? 'rgba(0,200,255,.12)' : isToday ? 'rgba(0,200,255,.06)' : 'transparent',
                    border:`1px solid ${isSel ? 'rgba(0,200,255,.4)' : isToday ? 'rgba(0,200,255,.2)' : 'rgba(0,80,150,.1)'}`,
                  }}
                  onMouseEnter={e => { if (!isSel) e.currentTarget.style.background='rgba(0,80,180,.08)' }}
                  onMouseLeave={e => { if (!isSel) e.currentTarget.style.background=isToday?'rgba(0,200,255,.06)':'transparent' }}
                >
                  <span className={cn('text-xs font-black w-5 h-5 flex items-center justify-center rounded-full mb-0.5')}
                    style={{
                      color: isToday ? '#00c8ff' : isSel ? '#00c8ff' : '#cde8f8',
                      background: isToday ? 'rgba(0,200,255,.2)' : 'transparent',
                      boxShadow: isToday ? '0 0 8px rgba(0,200,255,.4)' : 'none',
                    }}>
                    {cell.day}
                  </span>
                  <div className="flex flex-wrap gap-0.5 overflow-hidden">
                    {dayEvents.slice(0, 3).map(ev => {
                      const cfg = TYPE_CFG[ev.type]
                      return (
                        <div key={ev.id} className="w-full h-1 rounded-full"
                          style={{ background: done.has(ev.id) ? 'rgba(100,100,100,.3)' : cfg.color, boxShadow: done.has(ev.id) ? 'none' : `0 0 4px ${cfg.color}80`, opacity: done.has(ev.id) ? .4 : 1 }} />
                      )
                    })}
                    {dayEvents.length > 3 && (
                      <span className="text-[8px] font-black" style={{ color:'#4a7a9b' }}>+{dayEvents.length-3}</span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Right panel ── */}
        <div className="w-72 shrink-0 space-y-3">
          {/* Selected day events */}
          <div className="v2-card p-4">
            <div className="text-[9px] font-black tracking-widest mb-3" style={{ color:'#2c5472' }}>
              {selected === todayStr ? 'TODAY' : selected.replace(/-/g,'/')}
            </div>
            {selEvents.length === 0 ? (
              <div className="text-center py-4">
                <div className="text-[10px]" style={{ color:'#2c5472' }}>No events</div>
                <button onClick={() => toast.info('Create event')}
                  className="mt-2 text-[10px] font-bold v2-btn px-3 py-1.5 rounded-lg">
                  + Add event
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {selEvents.map(ev => {
                  const cfg = TYPE_CFG[ev.type]
                  const isDone = done.has(ev.id)
                  return (
                    <div key={ev.id}
                      onClick={() => setDetail(ev)}
                      className="flex items-start gap-2.5 p-2.5 rounded-xl cursor-pointer transition-all group"
                      style={{ background: isDone ? 'rgba(0,20,50,.3)' : cfg.bg, border:`1px solid ${isDone?'rgba(0,80,150,.1)':cfg.border}`, opacity: isDone ? .55 : 1 }}
                      onMouseEnter={e => e.currentTarget.style.opacity='1'}
                      onMouseLeave={e => e.currentTarget.style.opacity = isDone ? '.55':'1'}
                    >
                      <button onClick={e => { e.stopPropagation(); toggleDone(ev.id) }}
                        className="w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all"
                        style={{ borderColor: isDone ? '#00e896' : cfg.color, background: isDone ? '#00e896' : 'transparent' }}>
                        {isDone && <Check size={9} className="text-black" />}
                      </button>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold truncate" style={{ color: isDone?'#4a7a9b':'#fff', textDecoration: isDone?'line-through':'none' }}>{ev.title}</div>
                        <div className="flex items-center gap-1 mt-0.5">
                          <Clock size={9} style={{ color:cfg.color }} />
                          <span className="text-[9px]" style={{ color:'#4a7a9b' }}>{ev.time}</span>
                          {ev.attendees.length > 1 && (
                            <span className="text-[9px] font-semibold" style={{ color:cfg.color }}>· {ev.attendees.length} attendees</span>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Upcoming */}
          <div className="v2-card p-4">
            <div className="text-[9px] font-black tracking-widest mb-3" style={{ color:'#2c5472' }}>UPCOMING</div>
            <div className="space-y-2">
              {upcoming.map(ev => {
                const cfg = TYPE_CFG[ev.type]
                return (
                  <div key={ev.id} onClick={() => { setSelected(ev.date); setDetail(ev) }}
                    className="flex items-center gap-2.5 py-1.5 cursor-pointer transition-all group"
                    style={{ borderBottom:'1px solid rgba(0,80,150,.08)' }}
                    onMouseEnter={e => e.currentTarget.style.paddingLeft='6px'}
                    onMouseLeave={e => e.currentTarget.style.paddingLeft='0px'}
                  >
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ background:cfg.color, boxShadow:`0 0 5px ${cfg.color}` }} />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-white truncate">{ev.title}</div>
                      <div className="text-[9px]" style={{ color:'#4a7a9b' }}>{ev.date} · {ev.time}</div>
                    </div>
                    <span className="text-[9px] font-black px-1.5 py-0.5 rounded shrink-0"
                      style={{ background:PRIORITY_CFG[ev.priority].color+'18', color:PRIORITY_CFG[ev.priority].color }}>
                      {PRIORITY_CFG[ev.priority].label}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Event detail modal */}
      {detail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDetail(null)} />
          <div className="relative z-10 w-full max-w-md v2-card p-6 v2-slide-up"
            style={{ borderColor: TYPE_CFG[detail.type].border }}>
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: TYPE_CFG[detail.type].bg, border:`1px solid ${TYPE_CFG[detail.type].border}` }}>
                  <span style={{ fontSize:18, color: TYPE_CFG[detail.type].color }}>
                    {detail.type==='meeting'?'📅':detail.type==='task'?'✅':detail.type==='deadline'?'🚨':detail.type==='reminder'?'🔔':'🚀'}
                  </span>
                </div>
                <div>
                  <span className="text-[9px] font-black px-1.5 py-0.5 rounded"
                    style={{ background:TYPE_CFG[detail.type].bg, color:TYPE_CFG[detail.type].color, border:`1px solid ${TYPE_CFG[detail.type].border}` }}>
                    {TYPE_CFG[detail.type].label.toUpperCase()}
                  </span>
                  <h3 className="font-black text-white text-base mt-0.5">{detail.title}</h3>
                </div>
              </div>
              <button onClick={() => setDetail(null)} className="w-8 h-8 rounded-xl flex items-center justify-center v2-btn-ghost">
                <X size={14} style={{ color:'#4a7a9b' }} />
              </button>
            </div>

            <p className="text-sm mb-4 leading-relaxed" style={{ color:'#6b9dbf' }}>{detail.desc}</p>

            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                { label:'Date', val: detail.date },
                { label:'Time', val: detail.time },
                { label:'Priority', val: PRIORITY_CFG[detail.priority].label, color: PRIORITY_CFG[detail.priority].color },
                { label:'Status', val: done.has(detail.id) ? 'Completed' : 'Pending', color: done.has(detail.id) ? '#00e896' : '#f59e0b' },
              ].map(row => (
                <div key={row.label} className="p-2.5 rounded-xl" style={{ background:'rgba(0,30,70,.5)', border:'1px solid rgba(0,100,180,.15)' }}>
                  <div className="text-[9px] font-black tracking-wide mb-0.5" style={{ color:'#2c5472' }}>{row.label}</div>
                  <div className="text-xs font-bold" style={{ color: row.color || '#cde8f8' }}>{row.val}</div>
                </div>
              ))}
            </div>

            {detail.attendees.length > 0 && (
              <div className="mb-4">
                <div className="text-[9px] font-black tracking-widest mb-2" style={{ color:'#2c5472' }}>ATTENDEES</div>
                <div className="flex flex-wrap gap-1.5">
                  {detail.attendees.map(a => (
                    <span key={a} className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                      style={{ background:'rgba(0,80,200,.15)', color:'#7ab3d0', border:'1px solid rgba(0,140,220,.2)' }}>
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <button onClick={() => { toggleDone(detail.id); setDetail(null) }}
                className="flex-1 py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5"
                style={done.has(detail.id)
                  ? { background:'rgba(0,80,150,.2)', color:'#4a7a9b', border:'1px solid rgba(0,140,220,.15)' }
                  : { background:'linear-gradient(135deg,#047857,#00e896)', border:'1px solid rgba(0,232,150,.4)', color:'#fff' }}>
                <Check size={13} /> {done.has(detail.id) ? 'Mark Incomplete' : 'Mark Complete'}
              </button>
              <button onClick={() => setDetail(null)} className="flex-1 py-2 rounded-xl text-xs font-bold v2-btn-ghost">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
