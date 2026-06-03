import { useState } from 'react'
import { Shield, Lock, Smartphone, LogOut, AlertTriangle, Key, Eye, Monitor, Globe, Clock } from 'lucide-react'
import Card, { CardHeader } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Toggle from '../../components/ui/Toggle'
import Alert from '../../components/ui/Alert'
import { ConfirmModal } from '../../components/ui/Modal'
import { useToast } from '../../context/ToastContext'
import { StatusBadge } from '../../components/ui/Badge'

const SESSIONS = [
  { device: 'MacBook Pro', os: 'macOS Sonoma', browser: 'Chrome 128', location: 'San Francisco, CA', ip: '192.168.1.1', current: true, lastActive: 'Active now' },
  { device: 'iPhone 15 Pro', os: 'iOS 18', browser: 'Safari', location: 'San Francisco, CA', ip: '192.168.1.2', current: false, lastActive: '2h ago' },
  { device: 'Windows PC', os: 'Windows 11', browser: 'Firefox 130', location: 'New York, NY', ip: '10.0.0.1', current: false, lastActive: 'Yesterday' },
]

export default function SecuritySettings() {
  const toast = useToast()
  const [twoFactor, setTwoFactor] = useState(false)
  const [passwordForm, setPasswordForm] = useState({ current: '', newPass: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [revokeModal, setRevokeModal] = useState(null)

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    const e2 = {}
    if (!passwordForm.current) e2.current = 'Current password required'
    if (!passwordForm.newPass || passwordForm.newPass.length < 8) e2.newPass = 'Minimum 8 characters'
    if (passwordForm.newPass !== passwordForm.confirm) e2.confirm = 'Passwords do not match'
    setErrors(e2)
    if (Object.keys(e2).length > 0) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    toast.success('Password changed successfully!')
    setPasswordForm({ current: '', newPass: '', confirm: '' })
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <Alert variant="info" title="Security recommendation">
        Enable two-factor authentication to add an extra layer of security to your account.
      </Alert>

      <Card>
        <CardHeader title="Change Password" description="Use a strong, unique password" icon={Lock} />
        <form onSubmit={handlePasswordChange} className="space-y-4 max-w-md">
          <Input label="Current password" type="password" leftIcon={Lock} required
            value={passwordForm.current} onChange={e => setPasswordForm(f => ({ ...f, current: e.target.value }))}
            error={errors.current} />
          <Input label="New password" type="password" leftIcon={Lock} required
            value={passwordForm.newPass} onChange={e => setPasswordForm(f => ({ ...f, newPass: e.target.value }))}
            error={errors.newPass} helper="Must be at least 8 characters with numbers and symbols" />
          <Input label="Confirm new password" type="password" leftIcon={Lock} required
            value={passwordForm.confirm} onChange={e => setPasswordForm(f => ({ ...f, confirm: e.target.value }))}
            error={errors.confirm}
            success={passwordForm.confirm && passwordForm.confirm === passwordForm.newPass ? 'Passwords match' : undefined} />
          <Button type="submit" size="sm" leftIcon={Key} loading={loading}>
            {loading ? 'Updating…' : 'Update password'}
          </Button>
        </form>
      </Card>

      <Card>
        <div className="flex items-start justify-between">
          <div>
            <CardHeader title="Two-Factor Authentication" description="Add an extra security layer using your phone" />
          </div>
          <Toggle checked={twoFactor} onChange={setTwoFactor} />
        </div>
        {twoFactor && (
          <div className="mt-4 p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-xl">
            <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
              <Shield size={16} />
              <p className="text-sm font-medium">Two-factor authentication is enabled</p>
            </div>
            <p className="text-xs text-green-600 dark:text-green-500 mt-1">Your account is now more secure. You'll need your phone when you sign in.</p>
            <Button size="xs" variant="outline" className="mt-3">View recovery codes</Button>
          </div>
        )}
        {!twoFactor && (
          <div className="mt-4 flex items-center gap-3">
            <Button size="sm" leftIcon={Smartphone} onClick={() => setTwoFactor(true)}>Setup 2FA</Button>
            <Button size="sm" variant="outline">Use authenticator app</Button>
          </div>
        )}
      </Card>

      <Card>
        <CardHeader title="Active Sessions" description="Manage where you're logged in" />
        <div className="space-y-3">
          {SESSIONS.map((session, i) => (
            <div key={i} className="flex items-start justify-between p-3.5 rounded-xl border border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-gray-100 dark:bg-gray-700 rounded-xl flex items-center justify-center">
                  <Monitor size={16} className="text-gray-500" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{session.device}</p>
                    {session.current && <span className="text-xs bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 px-1.5 py-0.5 rounded-full font-medium">Current</span>}
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{session.os} · {session.browser}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-xs text-gray-400"><Globe size={11} />{session.location}</span>
                    <span className="flex items-center gap-1 text-xs text-gray-400"><Clock size={11} />{session.lastActive}</span>
                  </div>
                </div>
              </div>
              {!session.current && (
                <Button size="xs" variant="ghost" className="text-red-600 dark:text-red-400" onClick={() => setRevokeModal(i)}>
                  Revoke
                </Button>
              )}
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
          <Button size="sm" variant="danger" leftIcon={LogOut} onClick={() => toast.warning('All other sessions terminated')}>
            Sign out all other sessions
          </Button>
        </div>
      </Card>

      <Card>
        <CardHeader title="Danger Zone" description="Irreversible account actions" />
        <div className="flex items-center justify-between p-4 rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/20">
          <div>
            <p className="font-medium text-red-800 dark:text-red-300 text-sm">Delete account</p>
            <p className="text-xs text-red-600 dark:text-red-400 mt-0.5">Permanently delete your account and all data</p>
          </div>
          <Button size="sm" variant="danger" leftIcon={AlertTriangle}>Delete account</Button>
        </div>
      </Card>

      <ConfirmModal
        open={!!revokeModal} onClose={() => setRevokeModal(null)} type="warning"
        title="Revoke session?" message="This will sign out the selected device immediately."
        confirmText="Revoke" cancelText="Cancel"
        onConfirm={() => { setRevokeModal(null); toast.success('Session revoked') }}
      />
    </div>
  )
}
