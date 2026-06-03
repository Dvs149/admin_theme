import { useState, useMemo } from 'react'
import {
  ChevronLeft, ChevronRight, Plus, Clock, Tag, Flag, Users,
  CheckCircle2, Circle, CalendarDays, AlignLeft, X, Check
} from 'lucide-react'
import Breadcrumb from '../../components/ui/Breadcrumb'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import { cn } from '../../utils/cn'

const EVENT_TYPES = {
  meeting:  { label: 'Meeting',  color: 'bg-blue-500',   light: 'bg-blue-50 dark:bg-blue-950/40',   text: 'text-blue-700 dark:text-blue-300',   border: 'border-blue-200 dark:border-blue-800' },
  task:     { label: 'Task',     color: 'bg-violet-500', light: 'bg-violet-50 dark:bg-violet-950/40', text: 'text-violet-700 dark:text-violet-300', border: 'border-violet-200 dark:border-violet-800' },
  deadline: { label: 'Deadline', color: 'bg-red-500',    light: 'bg-red-50 dark:bg-red-950/40',     text: 'text-red-700 dark:text-red-300',     border: 'border-red-200 dark:border-red-800' },
  reminder: { label: 'Reminder', color: 'bg-amber-500',  light: 'bg-amber-50 dark:bg-amber-950/40', text: 'text-amber-700 dark:text-amber-300', border: 'border-amber-200 dark:border-amber-800' },
  release:  { label: 'Release',  color: 'bg-green-500',  light: 'bg-green-50 dark:bg-green-950/40', text: 'text-green-700 dark:text-green-300', border: 'border-green-200 dark:border-green-800' },
}

const PRIORITY = {
  high:   { label: 'High',   cls: 'text-red-600 dark:text-red-400' },
  medium: { label: 'Medium', cls: 'text-amber-600 dark:text-amber-400' },
  low:    { label: 'Low',    cls: 'text-gray-400' },
}

const EVENTS = [
  { id: 1,  title: 'Team Standup',            date: '2026-05-04', time: '09:00', type: 'meeting',  priority: 'low',    done: false, attendees: ['Divyesh', 'Raj', 'Priya'], desc: 'Daily sync with the engineering team. Review blockers and progress.' },
  { id: 2,  title: 'Deploy v2.4 to Production', date: '2026-05-06', time: '14:00', type: 'deadline', priority: 'high',   done: true,  attendees: ['Divyesh'], desc: 'Production deployment of the v2.4 release. Includes auth refactor and new dashboard charts.' },
  { id: 3,  title: 'Design Review',            date: '2026-05-08', time: '11:00', type: 'meeting',  priority: 'medium', done: false, attendees: ['Divyesh', 'Sneha', 'Arjun'], desc: 'Review updated Figma mockups for the onboarding flow with the product team.' },
  { id: 4,  title: 'Write Unit Tests',         date: '2026-05-09', time: '10:00', type: 'task',     priority: 'medium', done: true,  attendees: ['Divyesh'], desc: 'Add unit tests for the new API settings component and modal system.' },
  { id: 5,  title: 'Client Demo',              date: '2026-05-12', time: '15:00', type: 'meeting',  priority: 'high',   done: false, attendees: ['Divyesh', 'Raj', 'Client'], desc: 'Demonstrate the new admin panel to Acme Corp. Focus on the analytics dashboard and user management.' },
  { id: 6,  title: 'Q2 Report Due',            date: '2026-05-14', time: '18:00', type: 'deadline', priority: 'high',   done: false, attendees: ['Divyesh'], desc: 'Q2 performance metrics report needs to be submitted to the board by end of day.' },
  { id: 7,  title: 'Renew SSL Certificate',    date: '2026-05-15', time: '09:00', type: 'reminder', priority: 'high',   done: false, attendees: ['Divyesh'], desc: 'SSL certificate for api.adminpanel.io expires in 7 days. Renew via Cloudflare dashboard.' },
  { id: 8,  title: 'Sprint Planning',          date: '2026-05-18', time: '10:00', type: 'meeting',  priority: 'medium', done: false, attendees: ['Divyesh', 'Raj', 'Priya', 'Sneha'], desc: 'Plan tasks for sprint 14. Capacity: 40 points. Focus areas: notifications system and calendar page.' },
  { id: 9,  title: 'Refactor Auth Module',     date: '2026-05-19', time: '09:00', type: 'task',     priority: 'medium', done: false, attendees: ['Divyesh'], desc: 'Refactor the authentication module to use JWT refresh tokens. Update the login and OTP flows.' },
  { id: 10, title: 'v2.5 Feature Freeze',      date: '2026-05-21', time: '17:00', type: 'deadline', priority: 'high',   done: false, attendees: ['Divyesh', 'Raj'], desc: 'No new features after this point for v2.5. Only bug fixes and performance improvements allowed.' },
  { id: 11, title: 'Pay Server Invoice',       date: '2026-05-22', time: '12:00', type: 'reminder', priority: 'medium', done: false, attendees: ['Divyesh'], desc: 'Monthly AWS invoice of ~$340 is due. Pay via company card in the billing portal.' },
  { id: 12, title: 'Code Review Session',      date: '2026-05-26', time: '14:00', type: 'meeting',  priority: 'low',    done: false, attendees: ['Divyesh', 'Arjun'], desc: 'Peer review of the new table component and pagination logic before merging to main.' },
  { id: 13, title: 'Update Dependencies',      date: '2026-05-26', time: '11:00', type: 'task',     priority: 'low',    done: false, attendees: ['Divyesh'], desc: 'Run `npm audit` and update packages to latest stable versions. Test for breaking changes.' },
  { id: 14, title: 'v2.5 Release',             date: '2026-05-28', time: '12:00', type: 'release',  priority: 'high',   done: false, attendees: ['Divyesh', 'Raj', 'Priya'], desc: 'Public release of v2.5. Includes calendar, notifications, and improved dark mode. Publish release notes.' },
  { id: 15, title: 'Monthly 1:1 with Raj',     date: '2026-05-30', time: '10:00', type: 'meeting',  priority: 'medium', done: false, attendees: ['Divyesh', 'Raj'], desc: 'Monthly career check-in. Topics: performance review, next quarter goals, and team expansion.' },
  { id: 16, title: 'Review Analytics Dashboard', date: '2026-05-30', time: '15:00', type: 'task',  priority: 'medium', done: false, attendees: ['Divyesh'], desc: 'Review and improve the analytics dashboard. Add export to PDF feature and fix chart tooltip overflow.' },
  { id: 17, title: 'Backup Database',          date: '2026-06-01', time: '02:00', type: 'reminder', priority: 'high',   done: false, attendees: ['Divyesh'], desc: 'Automated monthly database backup. Verify backup integrity and upload to cold storage.' },
  { id: 18, title: 'Onboarding: New Dev',      date: '2026-06-03', time: '10:00', type: 'meeting',  priority: 'medium', done: false, attendees: ['Divyesh', 'Priya'], desc: 'Onboard Mehul to the team. Walk through codebase, dev setup, and first ticket assignment.' },
  { id: 19, title: 'API Rate Limit Review',    date: '2026-06-05', time: '14:00', type: 'task',     priority: 'low',    done: false, attendees: ['Divyesh'], desc: 'Review current API rate limits and adjust throttling rules based on usage analytics from May.' },
  { id: 20, title: 'Team Standup',             date: '2026-05-04', time: '09:00', type: 'meeting',  priority: 'low',    done: false, attendees: ['Divyesh', 'Raj', 'Priya'], desc: 'Daily sync.' },
]

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']

function fmt(d) { return d.toISOString().slice(0, 10) }

export default function CalendarPage() {
  const today = new Date(2026, 4, 30)
  const [current, setCurrent] = useState({ year: 2026, month: 4 })
  const [selected, setSelected] = useState(fmt(today))
  const [doneSet, setDoneSet] = useState(() => new Set(EVENTS.filter(e => e.done).map(e => e.id)))

  const firstDay = new Date(current.year, current.month, 1).getDay()
  const daysInMonth = new Date(current.year, current.month + 1, 0).getDate()
  const daysInPrev  = new Date(current.year, current.month, 0).getDate()

  const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7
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

  const prev = () => setCurrent(c => c.month === 0 ? { year: c.year - 1, month: 11 } : { year: c.year, month: c.month - 1 })
  const next = () => setCurrent(c => c.month === 11 ? { year: c.year + 1, month: 0 } : { year: c.year, month: c.month + 1 })

  const selectedEvents = eventMap[selected] || []
  const toggleDone = (id) => setDoneSet(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })

  const upcomingToday = (eventMap[todayStr] || []).length

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Breadcrumb items={[{ label: 'Calendar' }]} />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">Calendar</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {upcomingToday > 0 ? `${upcomingToday} event${upcomingToday > 1 ? 's' : ''} today` : 'No events today'}
          </p>
        </div>
        <Button leftIcon={Plus} size="sm">Add Event</Button>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3">
        {Object.entries(EVENT_TYPES).map(([k, v]) => (
          <div key={k} className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
            <span className={`w-2.5 h-2.5 rounded-full ${v.color}`} />
            {v.label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Calendar grid */}
        <div className="xl:col-span-2 card overflow-hidden">
          {/* Month nav */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-700">
            <button onClick={prev} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <ChevronLeft size={16} className="text-gray-600 dark:text-gray-400" />
            </button>
            <div className="text-center">
              <p className="text-base font-semibold text-gray-900 dark:text-gray-100">
                {MONTHS[current.month]} {current.year}
              </p>
            </div>
            <button onClick={next} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <ChevronRight size={16} className="text-gray-600 dark:text-gray-400" />
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 border-b border-gray-100 dark:border-gray-700">
            {DAYS.map(d => (
              <div key={d} className="py-2.5 text-center text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide">
                {d}
              </div>
            ))}
          </div>

          {/* Date cells */}
          <div className="grid grid-cols-7 divide-x divide-y divide-gray-100 dark:divide-gray-800">
            {cells.map((cell, i) => {
              const dateStr = cell.cur
                ? `${current.year}-${String(current.month + 1).padStart(2, '0')}-${String(cell.day).padStart(2, '0')}`
                : null
              const events = dateStr ? (eventMap[dateStr] || []) : []
              const isToday = dateStr === todayStr
              const isSel   = dateStr === selected

              return (
                <div
                  key={i}
                  onClick={() => dateStr && setSelected(dateStr)}
                  className={cn(
                    'min-h-[88px] p-2 flex flex-col gap-1 transition-colors',
                    cell.cur ? 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/60' : 'bg-gray-50/50 dark:bg-gray-900/30',
                    isSel && 'bg-primary-50/60 dark:bg-primary-950/30 hover:bg-primary-50/80 dark:hover:bg-primary-950/40'
                  )}
                >
                  <span className={cn(
                    'w-7 h-7 flex items-center justify-center rounded-full text-sm font-medium self-start',
                    !cell.cur && 'text-gray-300 dark:text-gray-700',
                    cell.cur && !isToday && !isSel && 'text-gray-700 dark:text-gray-300',
                    isToday && 'bg-primary-600 text-white font-bold',
                    isSel && !isToday && 'bg-primary-100 dark:bg-primary-900/60 text-primary-700 dark:text-primary-300 font-semibold'
                  )}>
                    {cell.day}
                  </span>

                  {/* Event pills — show up to 2, then +N */}
                  <div className="flex flex-col gap-0.5 mt-0.5">
                    {events.slice(0, 2).map(ev => (
                      <div key={ev.id} className={cn(
                        'flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium truncate',
                        EVENT_TYPES[ev.type].light,
                        EVENT_TYPES[ev.type].text
                      )}>
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${EVENT_TYPES[ev.type].color}`} />
                        <span className="truncate">{ev.title}</span>
                      </div>
                    ))}
                    {events.length > 2 && (
                      <span className="text-[10px] text-gray-400 dark:text-gray-500 pl-1">+{events.length - 2} more</span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Task detail panel */}
        <div className="flex flex-col gap-4">
          {/* Selected date header */}
          <div className="card px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/40 rounded-2xl flex flex-col items-center justify-center shrink-0">
                <span className="text-[10px] font-semibold text-primary-500 dark:text-primary-400 uppercase leading-none">
                  {selected ? MONTHS[parseInt(selected.split('-')[1]) - 1].slice(0, 3) : ''}
                </span>
                <span className="text-xl font-bold text-primary-700 dark:text-primary-300 leading-none">
                  {selected ? parseInt(selected.split('-')[2]) : ''}
                </span>
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-gray-100">
                  {selected === todayStr ? 'Today' : selected
                    ? new Date(selected + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long' })
                    : 'Select a date'}
                </p>
                <p className="text-xs text-gray-400">
                  {selectedEvents.length === 0 ? 'No events scheduled' : `${selectedEvents.length} event${selectedEvents.length > 1 ? 's' : ''}`}
                </p>
              </div>
            </div>
          </div>

          {/* Events list */}
          <div className="card flex-1 overflow-y-auto max-h-[560px] scrollbar-thin">
            {selectedEvents.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-14 h-14 bg-gray-100 dark:bg-gray-700 rounded-2xl flex items-center justify-center mb-3">
                  <CalendarDays size={24} className="text-gray-400" />
                </div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">No events</p>
                <p className="text-xs text-gray-400 mt-1">Click "Add Event" to schedule something</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100 dark:divide-gray-700">
                {selectedEvents.map(ev => {
                  const done = doneSet.has(ev.id)
                  const t = EVENT_TYPES[ev.type]
                  const p = PRIORITY[ev.priority]
                  return (
                    <div key={ev.id} className="p-4 group">
                      <div className="flex items-start gap-3">
                        <button
                          onClick={() => toggleDone(ev.id)}
                          className={cn(
                            'mt-0.5 shrink-0 rounded-full transition-colors',
                            done ? 'text-green-500' : 'text-gray-300 dark:text-gray-600 hover:text-primary-500'
                          )}
                        >
                          {done ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                        </button>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p className={cn(
                              'text-sm font-semibold leading-snug',
                              done ? 'line-through text-gray-400' : 'text-gray-800 dark:text-gray-200'
                            )}>
                              {ev.title}
                            </p>
                            <span className={cn('text-xs font-bold shrink-0 mt-0.5', p.cls)}>
                              <Flag size={11} className="inline -mt-0.5" /> {p.label}
                            </span>
                          </div>

                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                            {ev.desc}
                          </p>

                          <div className="flex flex-wrap items-center gap-3 mt-2.5">
                            <span className={cn('inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium border', t.light, t.text, t.border)}>
                              <span className={`w-1.5 h-1.5 rounded-full ${t.color}`} />
                              {t.label}
                            </span>
                            <span className="flex items-center gap-1 text-xs text-gray-400">
                              <Clock size={11} /> {ev.time}
                            </span>
                            {ev.attendees.length > 1 && (
                              <span className="flex items-center gap-1 text-xs text-gray-400">
                                <Users size={11} /> {ev.attendees.length} people
                              </span>
                            )}
                          </div>

                          {ev.attendees.length > 1 && (
                            <div className="flex items-center gap-1 mt-2">
                              {ev.attendees.slice(0, 4).map((a, idx) => (
                                <div key={idx} className="w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/50 border border-white dark:border-gray-800 flex items-center justify-center text-[9px] font-bold text-primary-600 dark:text-primary-400 -ml-1 first:ml-0">
                                  {a[0]}
                                </div>
                              ))}
                              {ev.attendees.length > 4 && (
                                <span className="text-[10px] text-gray-400 ml-1">+{ev.attendees.length - 4}</span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Upcoming summary */}
          <div className="card px-4 py-3">
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">Upcoming this month</p>
            <div className="space-y-2">
              {Object.entries(EVENT_TYPES).map(([type, style]) => {
                const count = EVENTS.filter(e =>
                  e.date.startsWith(`${current.year}-${String(current.month + 1).padStart(2, '0')}`) && e.type === type
                ).length
                if (!count) return null
                return (
                  <div key={type} className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                      <span className={`w-2 h-2 rounded-full ${style.color}`} />
                      {style.label}s
                    </div>
                    <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{count}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
