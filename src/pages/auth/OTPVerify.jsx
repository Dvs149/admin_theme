import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Shield, ArrowLeft } from 'lucide-react'
import { OTPInput } from '../../components/forms/SpecialInputs'
import Button from '../../components/ui/Button'
import Alert from '../../components/ui/Alert'

export default function OTPVerify() {
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [resending, setResending] = useState(false)
  const navigate = useNavigate()

  const handleVerify = async (e) => {
    e.preventDefault()
    if (otp.length < 6) { setError('Please enter the complete 6-digit code'); return }
    setLoading(true); setError('')
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    if (otp === '000000') { setError('Invalid verification code. Please try again.'); return }
    navigate('/')
  }

  const handleResend = async () => {
    setResending(true)
    await new Promise(r => setTimeout(r, 1000))
    setResending(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
            <Shield size={22} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Verify your email</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            We've sent a 6-digit code to <strong className="text-gray-700 dark:text-gray-200">s***@company.com</strong>
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-elevated border border-gray-200 dark:border-gray-700 p-6 space-y-5">
          {error && <Alert variant="error" onClose={() => setError('')}>{error}</Alert>}

          <form onSubmit={handleVerify} className="space-y-5" noValidate>
            <OTPInput length={6} value={otp} onChange={setOtp} label="Verification code" />
            <Button type="submit" className="w-full" loading={loading} size="lg" disabled={otp.length < 6}>
              {loading ? 'Verifying…' : 'Verify email'}
            </Button>
          </form>

          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            Didn't receive the code?{' '}
            <button onClick={handleResend} disabled={resending} className="text-primary-600 dark:text-primary-400 hover:underline font-medium disabled:opacity-60">
              {resending ? 'Sending…' : 'Resend code'}
            </button>
          </p>

          <div className="text-center">
            <Link to="/auth/login" className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors">
              <ArrowLeft size={14} /> Back to sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
