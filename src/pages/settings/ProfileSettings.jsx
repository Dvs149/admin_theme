import { useState } from 'react'
import { Save, Camera, User, Mail, Phone, Globe, MapPin, Calendar, Shield, Bell, CreditCard, Code, Palette, Key } from 'lucide-react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import Card, { CardHeader } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Input, { Textarea } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import Toggle from '../../components/ui/Toggle'
import Breadcrumb from '../../components/ui/Breadcrumb'
import Avatar from '../../components/ui/Avatar'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../utils/cn'

const SETTINGS_NAV = [
  { label: 'Profile',       icon: User,    href: '/settings/profile' },
  { label: 'Security',      icon: Shield,  href: '/settings/security' },
  { label: 'Notifications', icon: Bell,    href: '/settings/notifications' },
  { label: 'Billing',       icon: CreditCard, href: '/settings/billing' },
  { label: 'API Keys',      icon: Key,     href: '/settings/api' },
  { label: 'Integrations',  icon: Globe,   href: '/settings/integrations' },
  { label: 'Theme',         icon: Palette, href: '/settings/theme' },
]

function SettingsSidebar() {
  const location = useLocation()
  // Keep settings sub-nav within the active version (V1 = '', V3 = '/v3').
  const base = location.pathname.startsWith('/v3') ? '/v3' : ''
  return (
    <div className="card p-2">
      {SETTINGS_NAV.map(item => {
        const to = `${base}${item.href}`
        const active = location.pathname === to
        return (
          <Link key={item.href} to={to}
            className={cn('flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors',
              active
                ? 'bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-400'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'
            )}>
            <item.icon size={16} className={active ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400'} />
            {item.label}
          </Link>
        )
      })}
    </div>
  )
}

export function SettingsLayout() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <Breadcrumb items={[{ label: 'Settings' }]} />
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">Settings</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Manage your account preferences</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div><SettingsSidebar /></div>
        <div className="lg:col-span-3"><Outlet /></div>
      </div>
    </div>
  )
}

export default function ProfileSettings() {
  const toast = useToast()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    firstName: 'Divyesh', lastName: 'Lunagariya', email: '149dvs@gmail.com',
    phone: '+91 (555) 234-5678', bio: 'Full-stack developer building modern web applications.',
    website: 'https://divyeshlunagariya.dev', location: 'India',
    timezone: 'UTC-8 (PST)', language: 'English', birthday: '1992-03-15',
    publicProfile: true, showEmail: false, showPhone: false,
  })

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target?.value ?? e }))

  const handleSave = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    toast.success('Profile updated successfully!')
  }

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader title="Profile Photo" description="Update your profile picture" />
        <div className="flex items-center gap-5">
          <div className="relative">
            <Avatar name={`${form.firstName} ${form.lastName}`} size="2xl" />
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center shadow-lg hover:bg-primary-700 transition-colors">
              <Camera size={14} className="text-white" />
            </button>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-200">Upload a new photo</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">JPG, GIF or PNG. Max size 2MB</p>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline">Upload photo</Button>
              <Button size="sm" variant="ghost" className="text-red-600 dark:text-red-400">Remove</Button>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader title="Personal Information" description="Update your personal details" />
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="First name" leftIcon={User} value={form.firstName} onChange={set('firstName')} />
            <Input label="Last name" leftIcon={User} value={form.lastName} onChange={set('lastName')} />
          </div>
          <Input label="Email address" type="email" leftIcon={Mail} value={form.email} onChange={set('email')} />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Phone number" leftIcon={Phone} value={form.phone} onChange={set('phone')} />
            <Input label="Website" leftIcon={Globe} value={form.website} onChange={set('website')} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Location" leftIcon={MapPin} value={form.location} onChange={set('location')} />
            <Input label="Birthday" type="date" leftIcon={Calendar} value={form.birthday} onChange={set('birthday')} />
          </div>
          <Textarea label="Bio" value={form.bio} onChange={set('bio')} rows={3} maxLength={300} counter />
          <div className="grid grid-cols-2 gap-4">
            <Select label="Timezone" value={form.timezone} onChange={set('timezone')}
              options={['UTC-8 (PST)','UTC-5 (EST)','UTC+0 (GMT)','UTC+1 (CET)','UTC+5:30 (IST)'].map(t => ({ value: t, label: t }))} />
            <Select label="Language" value={form.language} onChange={set('language')}
              options={['English','Spanish','French','German','Japanese','Chinese'].map(l => ({ value: l, label: l }))} />
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader title="Privacy" description="Control what others can see on your profile" />
        <div className="space-y-4">
          <Toggle checked={form.publicProfile} onChange={v => setForm(f => ({ ...f, publicProfile: v }))} label="Public profile" description="Allow others to view your profile" />
          <Toggle checked={form.showEmail} onChange={v => setForm(f => ({ ...f, showEmail: v }))} label="Show email address" description="Display email on your public profile" />
          <Toggle checked={form.showPhone} onChange={v => setForm(f => ({ ...f, showPhone: v }))} label="Show phone number" description="Display phone on your public profile" />
        </div>
      </Card>

      <div className="flex items-center justify-between">
        <p className="text-xs text-gray-400">Last updated just now</p>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">Cancel</Button>
          <Button size="sm" leftIcon={Save} loading={loading} onClick={handleSave}>
            {loading ? 'Saving…' : 'Save changes'}
          </Button>
        </div>
      </div>
    </div>
  )
}
