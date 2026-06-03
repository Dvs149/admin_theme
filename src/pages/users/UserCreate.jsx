import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Save, ArrowLeft, User, Mail, Lock, Phone, Globe, Building2 } from 'lucide-react'
import Card, { CardHeader } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Input, { Textarea } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import Toggle from '../../components/ui/Toggle'
import Breadcrumb from '../../components/ui/Breadcrumb'
import { FileUpload } from '../../components/forms/SpecialInputs'
import { useToast } from '../../context/ToastContext'

export default function UserCreate() {
  const toast = useToast()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', password: '', confirmPassword: '',
    role: '', department: '', title: '', bio: '', website: '', timezone: '',
    sendInvite: true, requirePasswordChange: false, twoFactor: false,
    notifications: { email: true, sms: false, push: true },
  })
  const [errors, setErrors] = useState({})

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target?.value ?? e }))

  const validate = () => {
    const e = {}
    if (!form.firstName) e.firstName = 'First name is required'
    if (!form.lastName) e.lastName = 'Last name is required'
    if (!form.email) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.role) e.role = 'Role is required'
    if (form.password && form.password.length < 8) e.password = 'Minimum 8 characters'
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    toast.success('User created successfully!', { title: 'Success' })
    navigate('/users')
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <Breadcrumb items={[{ label: 'Users', href: '/users' }, { label: 'Create User' }]} />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">Create New User</h1>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/users"><Button variant="outline" size="sm" leftIcon={ArrowLeft}>Cancel</Button></Link>
          <Button size="sm" leftIcon={Save} loading={loading} onClick={handleSubmit}>
            {loading ? 'Creating…' : 'Create User'}
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <Card>
            <CardHeader title="Basic Information" description="Personal details and contact information" />
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input label="First name" required leftIcon={User} placeholder="John" value={form.firstName} onChange={set('firstName')} error={errors.firstName} />
                <Input label="Last name" required leftIcon={User} placeholder="Doe" value={form.lastName} onChange={set('lastName')} error={errors.lastName} />
              </div>
              <Input label="Email address" type="email" required leftIcon={Mail} placeholder="john.doe@company.com" value={form.email} onChange={set('email')} error={errors.email} />
              <div className="grid grid-cols-2 gap-4">
                <Input label="Phone number" leftIcon={Phone} placeholder="+1 (555) 000-0000" value={form.phone} onChange={set('phone')} />
                <Input label="Website" leftIcon={Globe} placeholder="https://example.com" value={form.website} onChange={set('website')} />
              </div>
              <Textarea label="Bio" placeholder="Brief description about the user…" value={form.bio} onChange={set('bio')} rows={3} maxLength={500} counter />
            </div>
          </Card>

          <Card>
            <CardHeader title="Role & Department" />
            <div className="grid grid-cols-2 gap-4">
              <Select label="Role" required value={form.role} onChange={set('role')} error={errors.role}
                options={['Admin','Manager','Editor','Developer','Viewer'].map(r => ({ value: r, label: r }))} />
              <Select label="Department" value={form.department} onChange={set('department')}
                options={['Engineering','Design','Marketing','Sales','Support','Finance','HR'].map(d => ({ value: d, label: d }))} />
              <Input label="Job title" leftIcon={Building2} placeholder="Senior Developer" value={form.title} onChange={set('title')} />
              <Select label="Timezone" value={form.timezone} onChange={set('timezone')}
                options={['UTC-8 (PST)','UTC-5 (EST)','UTC+0 (GMT)','UTC+1 (CET)','UTC+5:30 (IST)','UTC+8 (CST)','UTC+9 (JST)'].map(t => ({ value: t, label: t }))} />
            </div>
          </Card>

          <Card>
            <CardHeader title="Security" description="Set a temporary password or send an email invite" />
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input label="Temporary password" type="password" leftIcon={Lock} placeholder="Leave blank to auto-generate" value={form.password} onChange={set('password')} error={errors.password} />
                <Input label="Confirm password" type="password" leftIcon={Lock} placeholder="Repeat password" value={form.confirmPassword} onChange={set('confirmPassword')} error={errors.confirmPassword} />
              </div>
              <div className="space-y-3">
                <Toggle checked={form.sendInvite} onChange={v => setForm(f => ({ ...f, sendInvite: v }))} label="Send email invitation" description="User will receive a setup link via email" />
                <Toggle checked={form.requirePasswordChange} onChange={v => setForm(f => ({ ...f, requirePasswordChange: v }))} label="Require password change on first login" />
                <Toggle checked={form.twoFactor} onChange={v => setForm(f => ({ ...f, twoFactor: v }))} label="Enforce two-factor authentication" />
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader title="Profile Photo" />
            <FileUpload accept="image/*" label="Upload avatar" helper="PNG, JPG, WebP up to 5MB" />
          </Card>

          <Card>
            <CardHeader title="Notification Preferences" />
            <div className="space-y-3">
              <Toggle checked={form.notifications.email} onChange={v => setForm(f => ({ ...f, notifications: { ...f.notifications, email: v } }))} label="Email notifications" size="sm" />
              <Toggle checked={form.notifications.sms} onChange={v => setForm(f => ({ ...f, notifications: { ...f.notifications, sms: v } }))} label="SMS notifications" size="sm" />
              <Toggle checked={form.notifications.push} onChange={v => setForm(f => ({ ...f, notifications: { ...f.notifications, push: v } }))} label="Push notifications" size="sm" />
            </div>
          </Card>

          <Card>
            <h3 className="font-semibold text-sm text-gray-800 dark:text-gray-200 mb-3">User checklist</h3>
            <div className="space-y-2">
              {[
                { label: 'Basic info',     done: !!(form.firstName && form.lastName) },
                { label: 'Email set',      done: !!form.email },
                { label: 'Role assigned',  done: !!form.role },
                { label: 'Photo uploaded', done: false },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-2 text-sm">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center ${item.done ? 'bg-green-500' : 'bg-gray-200 dark:bg-gray-700'}`}>
                    {item.done && <span className="text-white text-[9px] font-bold">✓</span>}
                  </div>
                  <span className={item.done ? 'text-gray-700 dark:text-gray-300' : 'text-gray-400'}>{item.label}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </form>
    </div>
  )
}
