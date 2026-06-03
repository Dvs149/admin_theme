import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Zap, ArrowLeft, CheckCircle } from 'lucide-react'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) { setError('Email is required'); return }
    if (!/\S+@\S+\.\S+/.test(email)) { setError('Enter a valid email address'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
            <Zap size={22} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Forgot password?</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">No worries, we'll send you reset instructions</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-elevated border border-gray-200 dark:border-gray-700 p-6">
          {!sent ? (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <Input label="Email address" id="email" type="email" required leftIcon={Mail}
                placeholder="you@company.com" value={email}
                onChange={e => { setEmail(e.target.value); setError('') }} error={error} />
              <Button type="submit" className="w-full" loading={loading} size="lg">
                {loading ? 'Sending…' : 'Send reset email'}
              </Button>
            </form>
          ) : (
            <div className="text-center space-y-4 py-2">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle size={32} className="text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Check your email</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  We sent a password reset link to <strong className="text-gray-700 dark:text-gray-200">{email}</strong>
                </p>
              </div>
              <p className="text-xs text-gray-400">
                Didn't receive it?{' '}
                <button onClick={() => setSent(false)} className="text-primary-600 dark:text-primary-400 hover:underline font-medium">
                  Try again
                </button>
              </p>
            </div>
          )}

          <div className="mt-5 text-center">
            <Link to="/auth/login" className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors">
              <ArrowLeft size={14} /> Back to sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
