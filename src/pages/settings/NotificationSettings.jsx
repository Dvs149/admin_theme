import { useState } from 'react'
import { Save, Bell, Mail, Smartphone, Globe } from 'lucide-react'
import Card, { CardHeader } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Toggle from '../../components/ui/Toggle'
import { Select } from '../../components/ui/Select'
import { useToast } from '../../context/ToastContext'

const NOTIFICATION_GROUPS = [
  {
    title: 'Account Activity',
    icon: Bell,
    items: [
      { key: 'login', label: 'New sign-in detected', description: 'Get notified when your account is accessed from a new device' },
      { key: 'password', label: 'Password changed', description: 'Alerts when your password is updated' },
      { key: 'profile', label: 'Profile updates', description: 'When your profile information is changed' },
    ]
  },
  {
    title: 'Orders & Transactions',
    icon: Globe,
    items: [
      { key: 'order_new', label: 'New order received', description: 'When a new order is placed' },
      { key: 'order_status', label: 'Order status change', description: 'Updates on order processing, shipping, delivery' },
      { key: 'payment', label: 'Payment received', description: 'Confirmation when payment is processed' },
      { key: 'refund', label: 'Refund processed', description: 'When a refund is issued' },
    ]
  },
  {
    title: 'Team & Collaboration',
    icon: Smartphone,
    items: [
      { key: 'team_invite', label: 'Team invitations', description: 'When someone invites you to a workspace' },
      { key: 'mention', label: 'Mentions', description: 'When you are @mentioned in comments' },
      { key: 'task_assign', label: 'Task assignments', description: 'When a task is assigned to you' },
    ]
  },
]

export default function NotificationSettings() {
  const toast = useToast()
  const [loading, setLoading] = useState(false)
  const [settings, setSettings] = useState(() => {
    const initial = {}
    NOTIFICATION_GROUPS.forEach(g => g.items.forEach(item => {
      initial[item.key] = { email: true, push: true, sms: false }
    }))
    return initial
  })
  const [digest, setDigest] = useState('daily')
  const [quietHours, setQuietHours] = useState(true)

  const toggle = (key, channel) => {
    setSettings(s => ({ ...s, [key]: { ...s[key], [channel]: !s[key][channel] } }))
  }

  const handleSave = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    toast.success('Notification preferences saved!')
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <Card>
        <CardHeader title="Delivery Channels" description="Choose how you want to receive notifications" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: Mail, label: 'Email', desc: 'Receive via email', key: 'email' },
            { icon: Bell, label: 'Push', desc: 'Browser push notifications', key: 'push' },
            { icon: Smartphone, label: 'SMS', desc: 'Text messages to your phone', key: 'sms' },
          ].map(ch => (
            <div key={ch.key} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-primary-100 dark:bg-primary-900/40 rounded-xl flex items-center justify-center">
                  <ch.icon size={16} className="text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{ch.label}</p>
                  <p className="text-xs text-gray-400">{ch.desc}</p>
                </div>
              </div>
              <Toggle checked={ch.key !== 'sms'} onChange={() => {}} size="sm" />
            </div>
          ))}
        </div>
      </Card>

      {NOTIFICATION_GROUPS.map(group => (
        <Card key={group.title}>
          <CardHeader title={group.title} />
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-700">
                  <th className="pb-2 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 pr-4">Notification</th>
                  {['Email','Push','SMS'].map(c => <th key={c} className="pb-2 text-center text-xs font-semibold text-gray-500 dark:text-gray-400 w-16">{c}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                {group.items.map(item => (
                  <tr key={item.key}>
                    <td className="py-3 pr-4">
                      <p className="font-medium text-gray-800 dark:text-gray-200">{item.label}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{item.description}</p>
                    </td>
                    {['email','push','sms'].map(c => (
                      <td key={c} className="py-3 text-center">
                        <div className="flex justify-center">
                          <Toggle checked={settings[item.key]?.[c] ?? false} onChange={() => toggle(item.key, c)} size="sm" />
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ))}

      <Card>
        <CardHeader title="Notification Schedule" description="Customize when you receive notifications" />
        <div className="space-y-4 max-w-sm">
          <Select label="Email digest frequency" value={digest} onChange={e => setDigest(e.target.value)}
            options={[{ value: 'realtime', label: 'Real-time' },{ value: 'hourly', label: 'Hourly' },{ value: 'daily', label: 'Daily digest' },{ value: 'weekly', label: 'Weekly digest' }]} />
          <Toggle checked={quietHours} onChange={setQuietHours} label="Quiet hours (10 PM – 8 AM)" description="Pause non-urgent notifications during off hours" />
        </div>
      </Card>

      <div className="flex justify-end">
        <Button leftIcon={Save} loading={loading} onClick={handleSave}>
          {loading ? 'Saving…' : 'Save preferences'}
        </Button>
      </div>
    </div>
  )
}
