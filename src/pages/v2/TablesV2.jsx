import { useState, useMemo } from 'react'
import {
  Search, ChevronUp, ChevronDown, ChevronLeft, ChevronRight,
  Download, Pencil, Check, X, ArrowUpDown, Code2
} from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import CodeModal from '../../components/v2/CodeModal'

const ACCENT = '#00e5b0'

const NAMES = ['Emma Wilson', 'James Liu', 'Sofia Chen', 'Noah Davis', 'Lily Zhang', 'Max Brown', 'Aria Park', 'Leo Kim', 'Zoe Wang', 'Sam Taylor', 'Ivy Chu', 'Eli Ross', 'Mia Cole', 'Ben Ford', 'Ava Reed']
const DEPTS = ['Engineering', 'Sales', 'Marketing', 'Support', 'Finance', 'Design']
const STATUSES = ['active', 'away', 'offline']
const ST_CFG = {
  active:  { color: '#00e896', label: 'Active' },
  away:    { color: '#f59e0b', label: 'Away' },
  offline: { color: '#6b9dbf', label: 'Offline' },
}

const ROWS = Array.from({ length: 47 }, (_, i) => ({
  id: i + 1,
  name: NAMES[i % NAMES.length],
  email: NAMES[i % NAMES.length].toLowerCase().replace(' ', '.') + '@stark.io',
  dept: DEPTS[i % DEPTS.length],
  salary: 60000 + (i % 12) * 8500,
  perf: Math.round(55 + (i * 7) % 45),
  status: STATUSES[i % STATUSES.length],
}))

const COLS = [
  { key: 'name',   label: 'NAME',        sortable: true,  align: 'left' },
  { key: 'dept',   label: 'DEPARTMENT',  sortable: true,  align: 'left' },
  { key: 'salary', label: 'SALARY',      sortable: true,  align: 'right', editable: true },
  { key: 'perf',   label: 'PERFORMANCE', sortable: true,  align: 'left' },
  { key: 'status', label: 'STATUS',      sortable: true,  align: 'left' },
]

const PER_PAGE = 10

// Builds a JSX snippet for the data table from its column config.
function generateTableCode(cols) {
  const colDefs = cols.map(c =>
    `  { key: '${c.key}', label: '${c.label}', sortable: ${!!c.sortable}` +
    `${c.editable ? ', editable: true' : ''}${c.align === 'right' ? ", align: 'right'" : ''} },`
  ).join('\n')
  const headers = cols.map(c => `        <th onClick={() => sortBy('${c.key}')}>{'${c.label}'}</th>`).join('\n')
  const cells = cols.map(c => `          <td>{row.${c.key}}</td>`).join('\n')
  return `const COLUMNS = [\n${colDefs}\n]\n\n` +
    `<table className="v2-table">\n` +
    `  <thead>\n    <tr>\n${headers}\n    </tr>\n  </thead>\n` +
    `  <tbody>\n    {rows.map(row => (\n      <tr key={row.id}>\n${cells}\n      </tr>\n    ))}\n  </tbody>\n` +
    `</table>`
}

export default function TablesV2() {
  const toast = useToast()
  const [rows, setRows] = useState(ROWS)
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState({ key: 'name', dir: 'asc' })
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(new Set())
  const [editing, setEditing] = useState(null)
  const [editVal, setEditVal] = useState('')
  const [code, setCode] = useState(null)

  const filtered = useMemo(() => {
    let d = rows.filter(r =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.dept.toLowerCase().includes(search.toLowerCase()) ||
      r.email.toLowerCase().includes(search.toLowerCase())
    )
    d.sort((a, b) => {
      const av = a[sort.key], bv = b[sort.key]
      const cmp = typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv))
      return sort.dir === 'asc' ? cmp : -cmp
    })
    return d
  }, [rows, search, sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const pageRows = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  function toggleSort(key) {
    setSort(s => s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' })
  }
  function toggleRow(id) {
    setSelected(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })
  }
  function toggleAll() {
    const ids = pageRows.map(r => r.id)
    setSelected(prev => ids.every(i => prev.has(i)) ? new Set([...prev].filter(i => !ids.includes(i))) : new Set([...prev, ...ids]))
  }
  function startEdit(row, key) { setEditing(`${row.id}-${key}`); setEditVal(String(row[key])) }
  function commitEdit(id, key) {
    setRows(prev => prev.map(r => r.id === id ? { ...r, [key]: Number(editVal) || r[key] } : r))
    setEditing(null); toast.success('Cell updated')
  }

  const allChecked = pageRows.length > 0 && pageRows.every(r => selected.has(r.id))

  return (
    <div className="p-5 space-y-4 v2-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[9px] font-black tracking-[.2em] mb-1" style={{ color: '#2c5472' }}>DEVELOPER</div>
          <h1 className="text-2xl font-black text-white">Data Tables</h1>
          <p className="text-sm mt-0.5" style={{ color: '#4a7a9b' }}>{filtered.length} records · sortable, editable & paginated</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setCode({ title: 'Data Table — JSX', code: generateTableCode(COLS) })} className="flex items-center gap-1.5 px-3 h-9 rounded-xl text-xs font-semibold v2-btn-ghost">
            <Code2 size={13} /> View Code
          </button>
          <button onClick={() => toast.success(`Exported ${selected.size || filtered.length} rows`)} className="flex items-center gap-1.5 px-4 h-9 rounded-xl text-sm font-bold v2-btn">
            <Download size={14} /> Export
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="v2-card p-4">
        <div className="flex items-center justify-between mb-3 gap-3 flex-wrap">
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#2c5472' }} />
            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
              placeholder="Search records…" className="pl-9 pr-3 h-9 text-sm w-60 v2-input" />
          </div>
          {selected.size > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold" style={{ color: ACCENT }}>{selected.size} selected</span>
              <button onClick={() => { setRows(p => p.filter(r => !selected.has(r.id))); setSelected(new Set()); toast.info('Rows removed') }}
                className="px-3 h-8 rounded-lg text-xs font-bold v2-btn-ghost flex items-center gap-1.5">
                <X size={12} /> Delete
              </button>
            </div>
          )}
        </div>

        <div className="overflow-x-auto v2-scroll">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[10px] font-black tracking-wider" style={{ color: '#2c5472' }}>
                <th className="pb-2 pl-1 w-8">
                  <button onClick={toggleAll} className="w-4 h-4 rounded-md flex items-center justify-center"
                    style={{ background: allChecked ? `linear-gradient(135deg,#009b7a,${ACCENT})` : 'transparent', border: allChecked ? 'none' : '1.5px solid rgba(0,140,220,.3)' }}>
                    {allChecked && <Check size={11} className="text-white" />}
                  </button>
                </th>
                {COLS.map(c => (
                  <th key={c.key} className={`pb-2 ${c.align === 'right' ? 'text-right pr-4' : 'text-left'}`}>
                    <button onClick={() => c.sortable && toggleSort(c.key)} className={`inline-flex items-center gap-1 ${c.sortable ? 'hover:text-white' : ''} transition-colors`} style={{ color: sort.key === c.key ? ACCENT : undefined }}>
                      {c.label}
                      {c.sortable && (sort.key === c.key
                        ? (sort.dir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />)
                        : <ArrowUpDown size={10} style={{ opacity: 0.4 }} />)}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pageRows.map(r => {
                const cfg = ST_CFG[r.status]
                const checked = selected.has(r.id)
                return (
                  <tr key={r.id} className="border-t transition-colors" style={{ borderColor: 'rgba(0,100,180,.08)', background: checked ? 'rgba(0,229,176,.05)' : 'transparent' }}>
                    <td className="py-2.5 pl-1">
                      <button onClick={() => toggleRow(r.id)} className="w-4 h-4 rounded-md flex items-center justify-center"
                        style={{ background: checked ? `linear-gradient(135deg,#009b7a,${ACCENT})` : 'transparent', border: checked ? 'none' : '1.5px solid rgba(0,140,220,.3)' }}>
                        {checked && <Check size={11} className="text-white" />}
                      </button>
                    </td>
                    <td className="py-2.5">
                      <div className="text-xs font-bold text-white">{r.name}</div>
                      <div className="text-[10px]" style={{ color: '#2c5472' }}>{r.email}</div>
                    </td>
                    <td className="py-2.5"><span className="text-xs" style={{ color: '#6b9dbf' }}>{r.dept}</span></td>
                    <td className="py-2.5 pr-4 text-right">
                      {editing === `${r.id}-salary` ? (
                        <div className="flex items-center gap-1 justify-end">
                          <input value={editVal} onChange={e => setEditVal(e.target.value)} autoFocus
                            onKeyDown={e => e.key === 'Enter' && commitEdit(r.id, 'salary')}
                            className="w-20 h-7 px-2 text-xs v2-input text-right" />
                          <button onClick={() => commitEdit(r.id, 'salary')} className="w-6 h-6 rounded flex items-center justify-center" style={{ background: 'rgba(0,232,150,.15)' }}><Check size={11} style={{ color: '#00e896' }} /></button>
                        </div>
                      ) : (
                        <button onClick={() => startEdit(r, 'salary')} className="font-mono text-xs font-bold text-white inline-flex items-center gap-1.5 group">
                          ${r.salary.toLocaleString()}
                          <Pencil size={10} style={{ color: '#2c5472' }} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                      )}
                    </td>
                    <td className="py-2.5 pr-3">
                      <div className="flex items-center gap-2">
                        <div className="v2-track h-1.5 w-20">
                          <div className="h-1.5 rounded" style={{ width: `${r.perf}%`, background: `linear-gradient(90deg,${ACCENT}80,${ACCENT})`, boxShadow: `0 0 6px ${ACCENT}60` }} />
                        </div>
                        <span className="font-mono text-[11px]" style={{ color: '#cde8f8' }}>{r.perf}%</span>
                      </div>
                    </td>
                    <td className="py-2.5">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: cfg.color }}>
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: cfg.color, boxShadow: `0 0 5px ${cfg.color}` }} /> {cfg.label}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t" style={{ borderColor: 'rgba(0,100,180,.08)' }}>
          <span className="text-[11px]" style={{ color: '#4a7a9b' }}>
            Showing {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length}
          </span>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="w-8 h-8 rounded-lg flex items-center justify-center v2-btn-ghost disabled:opacity-30"><ChevronLeft size={15} /></button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).slice(Math.max(0, page - 3), page + 2).map(n => (
              <button key={n} onClick={() => setPage(n)}
                className="w-8 h-8 rounded-lg text-xs font-bold transition-all"
                style={page === n ? { background: `${ACCENT}22`, color: ACCENT, border: `1px solid ${ACCENT}40` } : { color: '#4a7a9b' }}>{n}</button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="w-8 h-8 rounded-lg flex items-center justify-center v2-btn-ghost disabled:opacity-30"><ChevronRight size={15} /></button>
          </div>
        </div>
      </div>

      <CodeModal open={!!code} title={code?.title} code={code?.code} onClose={() => setCode(null)} />
    </div>
  )
}
