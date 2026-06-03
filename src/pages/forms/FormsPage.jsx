import { useState } from 'react'
import { Search, Mail, Lock, Phone, Globe, Send, Copy, Check, X } from 'lucide-react'
import Card from '../../components/ui/Card'
import Input, { Textarea } from '../../components/ui/Input'
import { Select, MultiSelect } from '../../components/ui/Select'
import Button from '../../components/ui/Button'
import Toggle from '../../components/ui/Toggle'
import Breadcrumb from '../../components/ui/Breadcrumb'
import Alert from '../../components/ui/Alert'
import { OTPInput, RatingInput, RangeSlider, TagsInput, FileUpload, ColorPicker, NumberStepper } from '../../components/forms/SpecialInputs'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../utils/cn'

// ── Syntax highlighter ──────────────────────────────────────────────────────
function escHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
function highlight(code) {
  const strings = []
  let s = escHtml(code)
  s = s.replace(/(&quot;[^&\n]*?&quot;)/g, m => { strings.push(m); return `\x00S${strings.length - 1}\x00` })
  s = s
    .replace(/(&lt;\/?[A-Z][A-Za-z0-9.]*)/g, '<span style="color:#61afef">$1</span>')
    .replace(/(&lt;\/?[a-z][a-z0-9-]*)/g, '<span style="color:#e06c75">$1</span>')
    .replace(/\b(import|from|export|default|function|const|let|var|return|true|false|null|undefined)\b/g, '<span style="color:#c678dd">$1</span>')
    .replace(/\b([a-z][a-zA-Z0-9]*)(?==(?!=))/g, '<span style="color:#d19a66">$1</span>')
    .replace(/(\/\/[^\n]*)/g, '<span style="color:#5c6370;font-style:italic">$1</span>')
  s = s.replace(/\x00S(\d+)\x00/g, (_, i) => `<span style="color:#98c379">${strings[+i]}</span>`)
  return s
}

// ── Code snippets ────────────────────────────────────────────────────────────
const SNIPPETS = {
  // Basic inputs
  'input-text':      { label: 'Input — Text',      code: `<Input\n  label="Text input"\n  id="text"\n  placeholder="Enter text…"\n  value={value}\n  onChange={e => setValue(e.target.value)}\n  helper="Plain text input with label"\n/>` },
  'input-email':     { label: 'Input — Email',     code: `import { Mail } from 'lucide-react'\n\n<Input\n  label="Email"\n  id="email"\n  type="email"\n  leftIcon={Mail}\n  placeholder="you@example.com"\n  value={value}\n  onChange={e => setValue(e.target.value)}\n  required\n/>` },
  'input-password':  { label: 'Input — Password',  code: `import { Lock } from 'lucide-react'\n\n<Input\n  label="Password"\n  id="password"\n  type="password"\n  leftIcon={Lock}\n  placeholder="••••••••"\n  value={value}\n  onChange={e => setValue(e.target.value)}\n/>` },
  'input-phone':     { label: 'Input — Phone',     code: `import { Phone } from 'lucide-react'\n\n<Input\n  label="Phone number"\n  id="phone"\n  leftIcon={Phone}\n  placeholder="+1 (555) 000-0000"\n  value={value}\n  onChange={e => setValue(e.target.value)}\n/>` },
  'input-url':       { label: 'Input — URL',       code: `import { Globe } from 'lucide-react'\n\n<Input\n  label="URL"\n  id="url"\n  leftIcon={Globe}\n  placeholder="https://example.com"\n  value={value}\n  onChange={e => setValue(e.target.value)}\n/>` },
  'input-number':    { label: 'Input — Number',    code: `<Input\n  label="Number"\n  id="number"\n  type="number"\n  placeholder="0"\n  value={value}\n  onChange={e => setValue(e.target.value)}\n/>` },
  'input-search':    { label: 'Input — Search',    code: `import { Search } from 'lucide-react'\n\n<Input\n  label="Search"\n  id="search"\n  type="search"\n  leftIcon={Search}\n  placeholder="Search…"\n  value={value}\n  onChange={e => setValue(e.target.value)}\n  clearable\n  onClear={() => setValue('')}\n/>` },
  'input-textarea':  { label: 'Textarea',          code: `<Textarea\n  label="Textarea"\n  id="textarea"\n  placeholder="Enter a longer message…"\n  value={value}\n  onChange={e => setValue(e.target.value)}\n  rows={4}\n  maxLength={500}\n  counter\n/>` },
  'input-select':    { label: 'Select',            code: `<Select\n  label="Select dropdown"\n  id="select"\n  value={value}\n  onChange={setValue}\n  options={[\n    'Option A',\n    'Option B',\n    'Option C',\n    'Option D',\n  ]}\n  placeholder="Choose one…"\n/>` },
  'input-multiselect': { label: 'MultiSelect',     code: `<MultiSelect\n  label="Multi-select"\n  options={[\n    'React', 'Vue', 'Angular',\n    'Svelte', 'Next.js', 'Nuxt',\n  ]}\n  value={values}\n  onChange={setValues}\n/>` },
  // Input states
  'state-default':   { label: 'Input — Default',   code: `<Input label="Default state" placeholder="Default input" />` },
  'state-disabled':  { label: 'Input — Disabled',  code: `<Input\n  label="Disabled state"\n  placeholder="Disabled"\n  disabled\n  value="Cannot edit"\n  onChange={() => {}}\n/>` },
  'state-readonly':  { label: 'Input — Readonly',  code: `<Input\n  label="Readonly state"\n  placeholder="Readonly"\n  readOnly\n  value="Read only value"\n  onChange={() => {}}\n/>` },
  'state-loading':   { label: 'Input — Loading',   code: `<Input\n  label="Loading state"\n  placeholder="Loading…"\n  loading\n/>` },
  'state-error':     { label: 'Input — Error',     code: `<Input\n  label="Error state"\n  placeholder="Enter email"\n  error="Invalid email address"\n  value="notanemail"\n  onChange={() => {}}\n/>` },
  'state-warning':   { label: 'Input — Warning',   code: `<Input\n  label="Warning state"\n  placeholder="Username"\n  warning="This username is already taken"\n  value="johndoe123"\n  onChange={() => {}}\n/>` },
  'state-success':   { label: 'Input — Success',   code: `<Input\n  label="Success state"\n  placeholder="Email"\n  success="Email is available!"\n  value="good@email.com"\n  onChange={() => {}}\n/>` },
  'state-counter':   { label: 'Input — Counter',   code: `<Input\n  label="With character counter"\n  placeholder="Short description"\n  maxLength={100}\n  counter\n  value={value}\n  onChange={e => setValue(e.target.value)}\n/>` },
  'state-required':  { label: 'Input — Required',  code: `<Input\n  label="Required field"\n  placeholder="Required"\n  required\n  error={!value ? 'This field is required' : undefined}\n/>` },
  // Advanced
  'adv-otp':      { label: 'OTPInput',        code: `<OTPInput\n  length={6}\n  value={otp}\n  onChange={setOtp}\n  label="OTP Input (6-digit)"\n/>` },
  'adv-rating':   { label: 'RatingInput',     code: `<RatingInput\n  value={rating}\n  onChange={setRating}\n  label="Rating Input"\n/>` },
  'adv-range':    { label: 'RangeSlider',     code: `<RangeSlider\n  value={range}\n  onChange={setRange}\n  label="Range Slider"\n  min={0}\n  max={100}\n  showValue\n/>` },
  'adv-stepper':  { label: 'NumberStepper',   code: `<NumberStepper\n  value={count}\n  onChange={setCount}\n  label="Number Stepper"\n  min={0}\n  max={10}\n/>` },
  'adv-tags':     { label: 'TagsInput',       code: `<TagsInput\n  value={tags}\n  onChange={setTags}\n  label="Tags Input"\n  placeholder="Add tags…"\n  suggestions={[\n    'JavaScript', 'TypeScript',\n    'Python', 'Rust', 'Go',\n  ]}\n/>` },
  'adv-color':    { label: 'ColorPicker',     code: `<ColorPicker\n  value={color}\n  onChange={setColor}\n  label="Color Picker"\n/>` },
  'adv-toggle':   { label: 'Toggle',          code: `<Toggle\n  checked={enabled}\n  onChange={setEnabled}\n  label="Email notifications"\n  description="Receive email alerts"\n  size="md"\n/>` },
  'adv-radio':    { label: 'Radio Buttons',   code: `{['Free', 'Starter', 'Pro', 'Enterprise'].map(plan => (\n  <label key={plan} className="flex items-center gap-2 cursor-pointer">\n    <input\n      type="radio"\n      name="plan"\n      value={plan}\n      className="text-primary-600 focus:ring-primary-500\n        border-gray-300"\n    />\n    <span className="text-sm text-gray-700">{plan}</span>\n  </label>\n))}` },
  'adv-checkbox': { label: 'Checkboxes',      code: `{['Email notifications', 'SMS alerts', 'Push notifications'].map(item => (\n  <label key={item} className="flex items-center gap-2 cursor-pointer">\n    <input\n      type="checkbox"\n      className="rounded border-gray-300 text-primary-600\n        focus:ring-primary-500"\n    />\n    <span className="text-sm text-gray-700">{item}</span>\n  </label>\n))}` },
  // File upload
  'file-single':    { label: 'FileUpload — Single',    code: `<FileUpload\n  label="Single file upload"\n  onChange={file => console.log(file)}\n/>` },
  'file-multiple':  { label: 'FileUpload — Multiple',  code: `<FileUpload\n  label="Multiple files"\n  multiple\n  onChange={files => console.log(files)}\n  maxSizeMB={20}\n/>` },
  'file-images':    { label: 'FileUpload — Images',    code: `<FileUpload\n  label="Images only"\n  accept="image/*"\n  onChange={file => console.log(file)}\n  helper="PNG, JPG, WebP — max 5MB"\n/>` },
  'file-docs':      { label: 'FileUpload — Documents', code: `<FileUpload\n  label="Documents"\n  accept=".pdf,.doc,.docx,.txt"\n  multiple\n  onChange={files => console.log(files)}\n  helper="PDF, DOC, TXT — max 10MB"\n/>` },
  // Validation
  'val-required':   { label: 'Validation — Required', code: `<Input\n  label="Required field"\n  required\n  placeholder="Required"\n  error="This field is required"\n/>` },
  'val-email':      { label: 'Validation — Email',    code: `<Input\n  label="Invalid email"\n  type="email"\n  value="notanemail"\n  onChange={() => {}}\n  error="Please enter a valid email address"\n/>` },
  'val-short':      { label: 'Validation — Warning',  code: `<Input\n  label="Too short"\n  value="abc"\n  onChange={() => {}}\n  warning="Username must be at least 6 characters"\n/>` },
  'val-valid':      { label: 'Validation — Valid',    code: `<Input\n  label="Valid input"\n  value="valid@email.com"\n  onChange={() => {}}\n  success="Looks good!"\n/>` },
  'val-server':     { label: 'Validation — Server',   code: `<Input\n  label="Server error"\n  value="existing@user.com"\n  onChange={() => {}}\n  error="This email is already registered"\n/>` },
  'val-alert-success': { label: 'Alert — Form Success', code: `<Alert variant="success" title="Form submitted">\n  All fields validated successfully.\n</Alert>` },
  'val-alert-error':   { label: 'Alert — Form Error',   code: `<Alert variant="error" title="Validation failed">\n  Please fix the errors above before submitting.\n</Alert>` },
  'val-alert-warn':    { label: 'Alert — Incomplete',   code: `<Alert variant="warning" title="Incomplete form">\n  Some optional fields are missing.\n</Alert>` },
}

// ── Wrapper ──────────────────────────────────────────────────────────────────
function W({ id, sel, onSel, children, className }) {
  const active = sel === id
  return (
    <div
      onClick={e => { e.stopPropagation(); onSel(active ? null : id) }}
      title="Click to view code"
      className={cn(
        'relative group cursor-pointer rounded-lg transition-all ring-offset-1',
        active
          ? 'ring-2 ring-primary-500 ring-offset-white dark:ring-offset-gray-900'
          : 'hover:ring-2 hover:ring-primary-300 dark:hover:ring-primary-700',
        className
      )}
    >
      {children}
      <span className="absolute -top-2 -right-1 z-10 hidden group-hover:flex items-center gap-0.5 text-[9px] font-semibold bg-primary-600 text-white px-1.5 py-0.5 rounded pointer-events-none whitespace-nowrap">
        &lt;/&gt;
      </span>
    </div>
  )
}

// ── Code panel ────────────────────────────────────────────────────────────────
function CodePanel({ id, onClose }) {
  const [copied, setCopied] = useState(false)
  const snippet = SNIPPETS[id]
  if (!snippet) return null
  function copy() {
    navigator.clipboard.writeText(snippet.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="bg-[#282c34] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#21252b] border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <span className="text-xs text-gray-400 font-mono truncate max-w-[160px]">{snippet.label}.jsx</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button onClick={copy} className={cn('flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg transition-all font-medium',
            copied ? 'bg-green-600 text-white' : 'bg-gray-700 hover:bg-gray-600 text-gray-300')}>
            {copied ? <><Check size={11} /> Copied!</> : <><Copy size={11} /> Copy</>}
          </button>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-700 text-gray-400 transition-colors">
            <X size={14} />
          </button>
        </div>
      </div>
      <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto overflow-y-auto max-h-[72vh] text-[#abb2bf] scrollbar-thin">
        <code dangerouslySetInnerHTML={{ __html: highlight(snippet.code) }} />
      </pre>
    </div>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function FormsPage() {
  const toast = useToast()
  const [vals, setVals] = useState({
    text: '', email: '', password: '', phone: '', url: '', number: '',
    search: '', textarea: '', select: '', multi: [], toggle1: false, toggle2: true,
    otp: '', rating: 0, range: 45, tags: ['React', 'TypeScript'], color: '#6366f1',
    stepper: 2,
  })
  const set = k => v => setVals(p => ({ ...p, [k]: typeof v === 'object' && v?.target ? v.target.value : v }))
  const [activeTab, setActiveTab] = useState('basic')
  const [sel, setSel] = useState(null)
  const p = { sel, onSel: setSel }

  const tabs = [
    { key: 'basic',      label: 'Basic Inputs' },
    { key: 'states',     label: 'Input States' },
    { key: 'advanced',   label: 'Advanced Inputs' },
    { key: 'files',      label: 'File Upload' },
    { key: 'validation', label: 'Validation' },
  ]

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <Breadcrumb items={[{ label: 'Forms' }]} />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">Form Components</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Click any input to see its JSX code</p>
        </div>
        <Button leftIcon={Send} onClick={() => toast.success('Form submitted successfully!')}>Submit Demo</Button>
      </div>

      <div className="flex gap-4 items-start">
        {/* Demo panel */}
        <Card padding={false} className="flex-1 min-w-0">
          {/* Tab bar */}
          <div className="px-5 pt-4 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-0 overflow-x-auto scrollbar-none">
              {tabs.map(t => (
                <button key={t.key} onClick={() => { setActiveTab(t.key); setSel(null) }}
                  className={cn(
                    'px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors -mb-px',
                    activeTab === t.key
                      ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                  )}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-5">
            {/* ── BASIC INPUTS ── */}
            {activeTab === 'basic' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <W id="input-text"        {...p}><Input label="Text input"    id="text"     placeholder="Enter text…"        value={vals.text}     onChange={set('text')}     helper="Plain text input with label" /></W>
                <W id="input-email"       {...p}><Input label="Email"         id="email"    type="email" leftIcon={Mail}      placeholder="you@example.com"   value={vals.email}    onChange={set('email')}    required /></W>
                <W id="input-password"    {...p}><Input label="Password"      id="password" type="password" leftIcon={Lock}  placeholder="••••••••"           value={vals.password} onChange={set('password')} /></W>
                <W id="input-phone"       {...p}><Input label="Phone number"  id="phone"    leftIcon={Phone}                 placeholder="+1 (555) 000-0000"  value={vals.phone}    onChange={set('phone')}    /></W>
                <W id="input-url"         {...p}><Input label="URL"           id="url"      leftIcon={Globe}                 placeholder="https://example.com" value={vals.url}     onChange={set('url')}      /></W>
                <W id="input-number"      {...p}><Input label="Number"        id="number"   type="number"                    placeholder="0"                  value={vals.number}   onChange={set('number')}   /></W>
                <W id="input-search"      {...p}><Input label="Search"        id="search"   type="search" leftIcon={Search}  placeholder="Search…"            value={vals.search}   onChange={set('search')}   clearable onClear={() => set('search')('')} /></W>
                <W id="input-textarea"    {...p} className="w-full"><Textarea label="Textarea" id="textarea" placeholder="Enter a longer message…" value={vals.textarea} onChange={set('textarea')} rows={4} maxLength={500} counter /></W>
                <W id="input-select"      {...p}><Select label="Select dropdown" id="select" value={vals.select} onChange={set('select')} options={['Option A','Option B','Option C','Option D','Option E']} placeholder="Choose one…" /></W>
                <W id="input-multiselect" {...p}><MultiSelect label="Multi-select" options={['React','Vue','Angular','Svelte','Next.js','Nuxt','Remix','SvelteKit']} value={vals.multi} onChange={set('multi')} /></W>
              </div>
            )}

            {/* ── INPUT STATES ── */}
            {activeTab === 'states' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <W id="state-default"  {...p}><Input label="Default state"           placeholder="Default input" /></W>
                <W id="state-default"  {...p}><Input label="Focused state"           placeholder="Click to focus" /></W>
                <W id="state-disabled" {...p}><Input label="Disabled state"          placeholder="Disabled"  disabled value="Cannot edit" onChange={() => {}} /></W>
                <W id="state-readonly" {...p}><Input label="Readonly state"          placeholder="Readonly"  readOnly value="Read only value" onChange={() => {}} /></W>
                <W id="state-loading"  {...p}><Input label="Loading state"           placeholder="Loading…"  loading /></W>
                <W id="state-error"    {...p}><Input label="Error state"             placeholder="Enter email" error="Invalid email address" value="notanemail" onChange={() => {}} /></W>
                <W id="state-warning"  {...p}><Input label="Warning state"           placeholder="Username"  warning="This username is already taken" value="johndoe123" onChange={() => {}} /></W>
                <W id="state-success"  {...p}><Input label="Success state"           placeholder="Email"     success="Email is available!" value="good@email.com" onChange={() => {}} /></W>
                <W id="state-counter"  {...p}><Input label="With character counter"  placeholder="Short description" maxLength={100} counter value={vals.text} onChange={set('text')} /></W>
                <W id="state-required" {...p}><Input label="Required field"          placeholder="Required"  required error={!vals.email ? 'This field is required' : undefined} /></W>
              </div>
            )}

            {/* ── ADVANCED ── */}
            {activeTab === 'advanced' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <W id="adv-otp"    {...p} className="w-full"><div className="space-y-2"><OTPInput length={6} value={vals.otp} onChange={set('otp')} label="OTP Input (6-digit)" /></div></W>
                <W id="adv-rating" {...p} className="w-full"><div className="space-y-2"><RatingInput value={vals.rating} onChange={set('rating')} label="Rating Input" /></div></W>
                <W id="adv-range"   {...p} className="w-full"><RangeSlider value={vals.range} onChange={set('range')} label="Range Slider" min={0} max={100} showValue /></W>
                <W id="adv-stepper" {...p} className="w-full"><NumberStepper value={vals.stepper} onChange={set('stepper')} label="Number Stepper" min={0} max={10} /></W>
                <W id="adv-tags"  {...p} className="w-full"><TagsInput value={vals.tags} onChange={set('tags')} label="Tags Input" placeholder="Add tags…" suggestions={['JavaScript','TypeScript','Python','Rust','Go','Java','C++','Ruby','PHP','Swift']} /></W>
                <W id="adv-color" {...p} className="w-full"><ColorPicker value={vals.color} onChange={set('color')} label="Color Picker" /></W>
                <W id="adv-toggle" {...p} className="w-full">
                  <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Toggle Switches</p>
                    <div className="space-y-3">
                      <Toggle checked={vals.toggle1} onChange={set('toggle1')} label="Email notifications" description="Receive email alerts" size="md" />
                      <Toggle checked={vals.toggle2} onChange={set('toggle2')} label="Dark mode" description="Use dark theme" size="md" />
                      <Toggle checked={false} onChange={() => {}} label="Disabled toggle" disabled size="md" />
                    </div>
                  </div>
                </W>
                <W id="adv-radio" {...p} className="w-full">
                  <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Radio Buttons</p>
                    <div className="space-y-2">
                      {['Free','Starter','Pro','Enterprise'].map(plan => (
                        <label key={plan} className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="plan" value={plan} className="text-primary-600 focus:ring-primary-500 border-gray-300" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">{plan}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </W>
                <W id="adv-checkbox" {...p} className="w-full">
                  <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Checkboxes</p>
                    <div className="space-y-2">
                      {['Email notifications','SMS alerts','Push notifications','Newsletter','Marketing emails'].map(item => (
                        <label key={item} className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" className="rounded border-gray-300 dark:border-gray-600 text-primary-600 focus:ring-primary-500" defaultChecked={item.includes('Email')} />
                          <span className="text-sm text-gray-700 dark:text-gray-300">{item}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </W>
              </div>
            )}

            {/* ── FILE UPLOAD ── */}
            {activeTab === 'files' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <W id="file-single"   {...p} className="w-full"><FileUpload label="Single file upload"  onChange={f => console.log(f)} /></W>
                <W id="file-multiple" {...p} className="w-full"><FileUpload label="Multiple files" multiple onChange={f => console.log(f)} maxSizeMB={20} /></W>
                <W id="file-images"   {...p} className="w-full"><FileUpload label="Images only" accept="image/*" onChange={f => console.log(f)} helper="PNG, JPG, WebP — max 5MB" /></W>
                <W id="file-docs"     {...p} className="w-full"><FileUpload label="Documents" accept=".pdf,.doc,.docx,.txt" multiple onChange={f => console.log(f)} helper="PDF, DOC, TXT — max 10MB" /></W>
              </div>
            )}

            {/* ── VALIDATION ── */}
            {activeTab === 'validation' && (
              <div className="space-y-5">
                <Alert variant="info" title="Form validation demo">
                  Try submitting the form below with empty or invalid fields to see validation messages.
                </Alert>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <W id="val-required" {...p}><Input label="Required field"  required  placeholder="Required"        error="This field is required" /></W>
                  <W id="val-email"    {...p}><Input label="Invalid email"   type="email" value="notanemail" onChange={() => {}} error="Please enter a valid email address" /></W>
                  <W id="val-short"    {...p}><Input label="Too short"       value="abc"              onChange={() => {}} warning="Username must be at least 6 characters" /></W>
                  <W id="val-valid"    {...p}><Input label="Valid input"     value="valid@email.com"  onChange={() => {}} success="Looks good!" /></W>
                  <W id="val-server"   {...p}><Input label="Server error"    value="existing@user.com" onChange={() => {}} error="This email is already registered" /></W>
                </div>
                <div className="space-y-3">
                  <W id="val-alert-success" {...p} className="w-full"><Alert variant="success" title="Form submitted">All fields validated successfully. Data has been saved.</Alert></W>
                  <W id="val-alert-error"   {...p} className="w-full"><Alert variant="error"   title="Validation failed">Please fix the errors above before submitting.</Alert></W>
                  <W id="val-alert-warn"    {...p} className="w-full"><Alert variant="warning" title="Incomplete form">Some optional fields are missing. You can still submit.</Alert></W>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Code panel */}
        {sel && SNIPPETS[sel] && (
          <div className="w-72 xl:w-[360px] shrink-0 sticky top-20">
            <CodePanel id={sel} onClose={() => setSel(null)} />
          </div>
        )}
      </div>
    </div>
  )
}
