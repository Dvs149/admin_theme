import { useState } from 'react'
import {
  Type, AlignLeft, Mail, Hash, ChevronDown, CheckSquare, Circle,
  Calendar, ToggleLeft, Star, Plus, Trash2, GripVertical, Eye, Save, X, Code2
} from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import CodeModal from '../../components/v2/CodeModal'

const ACCENT = '#8b5cf6'

const PALETTE = [
  { type: 'text',     label: 'Text Field',  icon: Type },
  { type: 'textarea', label: 'Text Area',   icon: AlignLeft },
  { type: 'email',    label: 'Email',       icon: Mail },
  { type: 'number',   label: 'Number',      icon: Hash },
  { type: 'select',   label: 'Dropdown',    icon: ChevronDown },
  { type: 'checkbox', label: 'Checkbox',    icon: CheckSquare },
  { type: 'radio',    label: 'Radio Group', icon: Circle },
  { type: 'date',     label: 'Date Picker', icon: Calendar },
  { type: 'toggle',   label: 'Toggle',      icon: ToggleLeft },
  { type: 'rating',   label: 'Rating',      icon: Star },
]

const DEFAULTS = {
  text:     { label: 'Full Name',     placeholder: 'Jane Doe' },
  textarea: { label: 'Message',       placeholder: 'Type your message…' },
  email:    { label: 'Email Address', placeholder: 'jane@example.com' },
  number:   { label: 'Quantity',      placeholder: '0' },
  select:   { label: 'Department',    options: ['Sales', 'Support', 'Billing'] },
  checkbox: { label: 'I agree to the terms' },
  radio:    { label: 'Plan',          options: ['Starter', 'Pro', 'Enterprise'] },
  date:     { label: 'Start Date' },
  toggle:   { label: 'Enable notifications' },
  rating:   { label: 'Satisfaction' },
}

let uid = 0
function SectionLabel({ children }) {
  return <div className="text-[9px] font-black tracking-[.25em] mb-3" style={{ color: '#2c5472' }}>{children}</div>
}

// Generates the JSX markup for the currently built form.
function generateFormCode(fields, title) {
  const ind = '      '
  const fieldJsx = (f) => {
    const req = f.required ? ' <span className="req">*</span>' : ''
    const label = `<label>${f.label}${req}</label>`
    switch (f.type) {
      case 'textarea':
        return `${label}\n${ind}<textarea placeholder="${f.placeholder || ''}" rows={3} />`
      case 'select':
        return `${label}\n${ind}<select>\n${(f.options || []).map(o => `${ind}  <option>${o}</option>`).join('\n')}\n${ind}</select>`
      case 'radio':
        return `${label}\n${(f.options || []).map(o => `${ind}<label><input type="radio" name="${f.label.toLowerCase().replace(/\s+/g, '-')}" /> ${o}</label>`).join('\n')}`
      case 'checkbox':
        return `<label><input type="checkbox" /> ${f.label}</label>`
      case 'toggle':
        return `<label className="toggle"><input type="checkbox" role="switch" /> ${f.label}</label>`
      case 'rating':
        return `${label}\n${ind}<RatingStars max={5} />`
      default:
        return `${label}\n${ind}<input type="${f.type}" placeholder="${f.placeholder || ''}"${f.required ? ' required' : ''} />`
    }
  }
  return `<form className="v2-form" onSubmit={handleSubmit}>\n` +
    `${ind.slice(2)}<h2>${title}</h2>\n\n` +
    fields.map(f => `${ind.slice(2)}<div className="field">\n${ind}${fieldJsx(f)}\n${ind.slice(2)}</div>`).join('\n\n') +
    `\n\n${ind.slice(2)}<button type="submit">Submit</button>\n</form>`
}

function FieldPreview({ f }) {
  const meta = PALETTE.find(p => p.type === f.type)
  const common = "w-full h-9 px-3 text-sm v2-input"
  return (
    <div>
      {!['checkbox', 'toggle'].includes(f.type) && (
        <label className="text-xs font-bold text-white flex items-center gap-1.5 mb-1.5">
          {meta && <meta.icon size={12} style={{ color: ACCENT }} />}{f.label}{f.required && <span style={{ color: '#ff2d55' }}>*</span>}
        </label>
      )}
      {f.type === 'textarea' && <textarea placeholder={f.placeholder} rows={2} className="w-full px-3 py-2 text-sm v2-input resize-none" />}
      {['text', 'email', 'number', 'date'].includes(f.type) && <input type={f.type} placeholder={f.placeholder} className={common} />}
      {f.type === 'select' && (
        <select className={common + ' appearance-none'}>{(f.options || []).map(o => <option key={o}>{o}</option>)}</select>
      )}
      {f.type === 'checkbox' && (
        <label className="flex items-center gap-2 text-sm cursor-pointer" style={{ color: '#cde8f8' }}>
          <span className="w-4 h-4 rounded-md flex items-center justify-center" style={{ border: '1.5px solid rgba(0,140,220,.3)' }} /> {f.label}
        </label>
      )}
      {f.type === 'radio' && (
        <div className="flex flex-wrap gap-3">
          {(f.options || []).map(o => (
            <label key={o} className="flex items-center gap-1.5 text-sm cursor-pointer" style={{ color: '#cde8f8' }}>
              <span className="w-4 h-4 rounded-full" style={{ border: '1.5px solid rgba(0,140,220,.3)' }} /> {o}
            </label>
          ))}
        </div>
      )}
      {f.type === 'toggle' && (
        <label className="flex items-center justify-between text-sm" style={{ color: '#cde8f8' }}>
          {f.label}
          <span style={{ width: 40, height: 22, borderRadius: 11, background: 'rgba(0,40,90,.7)', border: '1px solid rgba(0,140,220,.2)', display: 'inline-block', position: 'relative' }}>
            <span className="absolute top-0.5 left-0.5 rounded-full bg-white" style={{ width: 16, height: 16 }} />
          </span>
        </label>
      )}
      {f.type === 'rating' && (
        <div className="flex gap-1">{[1, 2, 3, 4, 5].map(i => <Star key={i} size={18} style={{ color: i <= 3 ? '#f59e0b' : '#2c5472' }} fill={i <= 3 ? '#f59e0b' : 'none'} />)}</div>
      )}
    </div>
  )
}

export default function FormsV2() {
  const toast = useToast()
  const [fields, setFields] = useState([
    { id: ++uid, type: 'text', ...DEFAULTS.text, required: true },
    { id: ++uid, type: 'email', ...DEFAULTS.email, required: true },
    { id: ++uid, type: 'select', ...DEFAULTS.select, required: false },
  ])
  const [selected, setSelected] = useState(null)
  const [preview, setPreview] = useState(false)
  const [code, setCode] = useState(null)
  const [title, setTitle] = useState('Contact Request')

  const addField = (type) => {
    const f = { id: ++uid, type, ...DEFAULTS[type], required: false }
    setFields(p => [...p, f])
    setSelected(f.id)
    toast.success(`${PALETTE.find(p => p.type === type).label} added`)
  }
  const removeField = (id) => { setFields(p => p.filter(f => f.id !== id)); if (selected === id) setSelected(null) }
  const updateField = (id, patch) => setFields(p => p.map(f => f.id === id ? { ...f, ...patch } : f))
  const sel = fields.find(f => f.id === selected)

  return (
    <div className="p-5 space-y-4 v2-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[9px] font-black tracking-[.2em] mb-1" style={{ color: '#2c5472' }}>DEVELOPER</div>
          <h1 className="text-2xl font-black text-white">Form Builder</h1>
          <p className="text-sm mt-0.5" style={{ color: '#4a7a9b' }}>{fields.length} fields · drag from the palette to build</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setCode({ title: `${title} — Form JSX`, code: generateFormCode(fields, title) })} className="flex items-center gap-1.5 px-3 h-9 rounded-xl text-xs font-semibold v2-btn-ghost">
            <Code2 size={13} /> View Code
          </button>
          <button onClick={() => setPreview(true)} className="flex items-center gap-1.5 px-3 h-9 rounded-xl text-xs font-semibold v2-btn-ghost">
            <Eye size={13} /> Preview
          </button>
          <button onClick={() => toast.success('Form published')} className="flex items-center gap-1.5 px-4 h-9 rounded-xl text-sm font-bold v2-btn">
            <Save size={14} /> Publish
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {/* Palette */}
        <div className="v2-card p-4 h-fit" style={{ borderColor: `${ACCENT}1e` }}>
          <SectionLabel>FIELD PALETTE</SectionLabel>
          <div className="space-y-1.5">
            {PALETTE.map(p => (
              <button key={p.type} onClick={() => addField(p.type)}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-all group"
                style={{ background: 'rgba(0,20,50,.4)', border: '1px solid rgba(0,100,180,.1)' }}>
                <p.icon size={14} style={{ color: ACCENT }} className="shrink-0" />
                <span className="text-xs font-semibold flex-1" style={{ color: '#cde8f8' }}>{p.label}</span>
                <Plus size={13} style={{ color: '#2c5472' }} />
              </button>
            ))}
          </div>
        </div>

        {/* Canvas */}
        <div className="col-span-2 v2-card p-5" style={{ borderColor: `${ACCENT}1e` }}>
          <input value={title} onChange={e => setTitle(e.target.value)}
            className="bg-transparent text-lg font-black text-white outline-none w-full mb-4 border-b pb-2"
            style={{ borderColor: 'rgba(0,100,180,.15)' }} />
          {fields.length === 0 && (
            <div className="py-16 text-center">
              <Plus size={26} className="mx-auto mb-2" style={{ color: '#2c5472' }} />
              <p className="text-sm" style={{ color: '#4a7a9b' }}>Add fields from the palette</p>
            </div>
          )}
          <div className="space-y-3">
            {fields.map(f => (
              <div key={f.id} onClick={() => setSelected(f.id)}
                className="relative p-3 pl-7 rounded-xl cursor-pointer transition-all group"
                style={{ background: 'rgba(0,20,50,.4)', border: `1px solid ${selected === f.id ? ACCENT + '50' : 'rgba(0,100,180,.1)'}` }}>
                <GripVertical size={14} className="absolute left-2 top-1/2 -translate-y-1/2" style={{ color: '#2c5472' }} />
                <FieldPreview f={f} />
                <div className="absolute right-2 top-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={e => { e.stopPropagation(); setCode({ title: `${f.label} — Field JSX`, code: generateFormCode([f], f.label) }) }}
                    className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: 'rgba(0,200,255,.12)' }}>
                    <Code2 size={12} style={{ color: '#00c8ff' }} />
                  </button>
                  <button onClick={e => { e.stopPropagation(); removeField(f.id) }}
                    className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: 'rgba(255,45,85,.12)' }}>
                    <Trash2 size={12} style={{ color: '#ff2d55' }} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inspector */}
        <div className="v2-card p-4 h-fit" style={{ borderColor: `${ACCENT}1e` }}>
          <SectionLabel>FIELD SETTINGS</SectionLabel>
          {!sel && <p className="text-xs text-center py-8" style={{ color: '#4a7a9b' }}>Select a field to edit</p>}
          {sel && (
            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-black tracking-wider block mb-1.5" style={{ color: '#2c5472' }}>LABEL</label>
                <input value={sel.label} onChange={e => updateField(sel.id, { label: e.target.value })} className="w-full h-9 px-3 text-sm v2-input" />
              </div>
              {'placeholder' in sel && (
                <div>
                  <label className="text-[10px] font-black tracking-wider block mb-1.5" style={{ color: '#2c5472' }}>PLACEHOLDER</label>
                  <input value={sel.placeholder} onChange={e => updateField(sel.id, { placeholder: e.target.value })} className="w-full h-9 px-3 text-sm v2-input" />
                </div>
              )}
              {sel.options && (
                <div>
                  <label className="text-[10px] font-black tracking-wider block mb-1.5" style={{ color: '#2c5472' }}>OPTIONS (comma-separated)</label>
                  <input value={sel.options.join(', ')} onChange={e => updateField(sel.id, { options: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })} className="w-full h-9 px-3 text-sm v2-input" />
                </div>
              )}
              <div className="flex items-center justify-between pt-1">
                <span className="text-sm" style={{ color: '#cde8f8' }}>Required field</span>
                <button onClick={() => updateField(sel.id, { required: !sel.required })} className="relative shrink-0"
                  style={{ width: 40, height: 22, borderRadius: 11, background: sel.required ? 'linear-gradient(90deg,#7c3aed,#a78bfa)' : 'rgba(0,40,90,.7)', border: '1px solid rgba(0,140,220,.2)' }}>
                  <span className="absolute top-0.5 rounded-full bg-white transition-all" style={{ width: 16, height: 16, left: sel.required ? 21 : 3 }} />
                </button>
              </div>
              <div className="text-[10px] pt-2 border-t" style={{ borderColor: 'rgba(0,100,180,.1)', color: '#2c5472' }}>
                Type: <span className="font-mono" style={{ color: ACCENT }}>{sel.type}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Preview modal */}
      {preview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setPreview(false)} />
          <div className="relative z-10 w-full max-w-md v2-card p-6 v2-slide-up" style={{ borderColor: `${ACCENT}40` }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-black text-white">{title}</h3>
              <button onClick={() => setPreview(false)} className="w-8 h-8 rounded-xl flex items-center justify-center v2-btn-ghost"><X size={14} /></button>
            </div>
            <div className="space-y-4">
              {fields.map(f => <FieldPreview key={f.id} f={f} />)}
            </div>
            <button onClick={() => { toast.success('Form submitted'); setPreview(false) }} className="mt-5 w-full py-2.5 rounded-xl text-sm font-bold text-white v2-btn">Submit</button>
          </div>
        </div>
      )}

      <CodeModal open={!!code} title={code?.title} code={code?.code} onClose={() => setCode(null)} />
    </div>
  )
}
