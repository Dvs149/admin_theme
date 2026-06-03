import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, User, Building2, Zap, Check } from 'lucide-react'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import Toggle from '../../components/ui/Toggle'
import { cn } from '../../utils/cn'

const PasswordStrength = ({ password }) => {
  const checks = [
    { label: 'At least 8 characters', pass: password.length >= 8 },
    { label: 'One uppercase letter', pass: /[A-Z]/.test(password) },
    { label: 'One number', pass: /\d/.test(password) },
    { label: 'One special character', pass: /[!@#$%^&*]/.test(password) },
  ]
  const score = checks.filter(c => c.pass).length
  const strength = ['', 'Weak', 'Fair', 'Good', 'Strong'][score]
  const colors = ['', 'bg-red-500', 'bg-yellow-500', 'bg-blue-500', 'bg-green-500']
  const textColors = ['', 'text-red-600', 'text-yellow-600', 'text-blue-600', 'text-green-600']

  if (!password) return null

  return (
    <div className="space-y-2 mt-1">
      <div className="flex gap-1">
        {[1,2,3,4].map(i => <div key={i} className={cn('h-1 flex-1 rounded-full transition-all', i <= score ? colors[score] : 'bg-gray-200 dark:bg-gray-700')} />)}
        <span className={cn('text-xs font-medium ml-2', textColors[score])}>{strength}</span>
      </div>
      <div className="grid grid-cols-2 gap-1">
        {checks.map(c => (
          <div key={c.label} className={cn('flex items-center gap-1 text-xs', c.pass ? 'text-green-600 dark:text-green-400' : 'text-gray-400')}>
            <Check size={10} className={c.pass ? '' : 'opacity-0'} />
            {c.label}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', company: '', password: '', confirm: '', terms: false })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target?.value ?? e }))

  const validate = () => {
    const e = {}
    if (!form.name) e.name = 'Full name is required'
    if (!form.email) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.password) e.password = 'Password is required'
    else if (form.password.length < 8) e.password = 'Password must be at least 8 characters'
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match'
    if (!form.terms) e.terms = 'You must accept the terms'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    navigate('/auth/otp-verify')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
            <Zap size={22} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Create your account</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Start your 14-day free trial, no credit card required</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-elevated border border-gray-200 dark:border-gray-700 p-6">
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-2 gap-3">
              <Input label="Full name" id="name" required leftIcon={User} placeholder="John Doe"
                value={form.name} onChange={set('name')} error={errors.name} />
              <Input label="Company" id="company" leftIcon={Building2} placeholder="Acme Inc."
                value={form.company} onChange={set('company')} />
            </div>
            <Input label="Email address" id="email" type="email" required leftIcon={Mail} placeholder="you@company.com"
              value={form.email} onChange={set('email')} error={errors.email} />
            <div>
              <Input label="Password" id="password" type="password" required leftIcon={Lock} placeholder="Create a strong password"
                value={form.password} onChange={set('password')} error={errors.password} />
              <PasswordStrength password={form.password} />
            </div>
            <Input label="Confirm password" id="confirm" type="password" required leftIcon={Lock} placeholder="Repeat your password"
              value={form.confirm} onChange={set('confirm')} error={errors.confirm}
              success={form.confirm && form.confirm === form.password ? 'Passwords match!' : undefined} />

            <div className="space-y-1">
              <Toggle checked={form.terms} onChange={v => setForm(f => ({ ...f, terms: v }))}
                label={<span>I agree to the <a href="#" className="text-primary-600 dark:text-primary-400 hover:underline">Terms of Service</a> and <a href="#" className="text-primary-600 dark:text-primary-400 hover:underline">Privacy Policy</a></span>}
                size="sm" />
              {errors.terms && <p className="text-xs text-red-600 dark:text-red-400 ml-10">{errors.terms}</p>}
            </div>

            <Button type="submit" className="w-full" loading={loading} size="lg">
              {loading ? 'Creating account…' : 'Create account'}
            </Button>
          </form>

          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
            Already have an account?{' '}
            <Link to="/auth/login" className="text-primary-600 dark:text-primary-400 hover:underline font-medium">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
