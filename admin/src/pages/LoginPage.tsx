import { Compass, Lock, Mail } from 'lucide-react'
import { useId, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { getErrorMessage } from '../api/client'
import { useAuth } from '../auth/useAuth'
import { cn } from '../utils/cn'

// Admin sign-in. A centred white card on a dark navy background.

export default function LoginPage() {
  const { status, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const id = useId()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showResetHelp, setShowResetHelp] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Where to go after signing in: the page that sent us here, or the dashboard.
  const from = (location.state as { from?: string } | null)?.from ?? '/'

  if (status === 'signed-in') return <Navigate to={from} replace />

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.trim() || !password) {
      setError('Enter your email and password.')
      return
    }
    setIsSubmitting(true)
    setError(null)
    try {
      await login(email.trim(), password)
      navigate(from, { replace: true })
    } catch (err) {
      setError(getErrorMessage(err))
      setPassword('')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-linear-to-br from-orange-50/70 via-amber-50/40 to-orange-100/60 px-4 py-10">
      <title>Sign in | Your Trip Admin</title>
      {/* Soft orange glows, as on the SaveYoo HR portal sign-in */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 right-0 size-[420px] translate-x-1/3 -translate-y-1/3 rounded-full bg-linear-to-br from-orange-200/40 to-amber-300/20 blur-3xl sm:size-[600px]" />
        <div className="absolute bottom-0 left-0 size-[360px] -translate-x-1/4 translate-y-1/4 rounded-full bg-linear-to-tr from-orange-300/30 to-orange-100/10 blur-3xl sm:size-[500px]" />
      </div>

      <div className="relative w-full max-w-[410px] overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-2xl shadow-orange-950/10">
        {/* Orange strip along the top edge */}
        <div className="h-1.5 bg-linear-to-r from-brand-600 via-brand-500 to-amber-400" aria-hidden="true" />

        <div className="px-9 pt-9 pb-10">
          <div className="flex flex-col items-center text-center">
            <span className="flex size-[68px] items-center justify-center rounded-2xl bg-white shadow-[0_8px_24px_-6px_rgb(234_88_12/0.25)] ring-1 ring-brand-100">
              <span className="flex size-11 items-center justify-center rounded-full bg-linear-to-br from-brand-500 to-brand-700 text-white">
                <Compass className="size-6" aria-hidden="true" />
              </span>
            </span>
            <h1 className="mt-4 text-2xl font-black tracking-tight text-ink">Your Trip</h1>
            <p className="mt-0.5 text-sm font-medium text-muted">Admin console</p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-8">
            <label htmlFor={`${id}-email`} className="block text-xs font-bold text-slate-800 sm:text-sm">
              Email <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-700" aria-hidden="true" />
              <input
                id={`${id}-email`}
                type="email"
                required
                autoComplete="username"
                autoFocus
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={inputClass}
              />
            </div>

            <label htmlFor={`${id}-password`} className="mt-5 block text-xs font-bold text-slate-800 sm:text-sm">
              Password <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-700" aria-hidden="true" />
              <input
                id={`${id}-password`}
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className={cn(inputClass, 'pr-16')}
              />
              <button
                type="button"
                onClick={() => setShowPassword((show) => !show)}
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-lg px-2 py-1 text-xs font-bold text-brand-600 hover:bg-brand-50 hover:text-brand-700"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowResetHelp((show) => !show)}
              aria-expanded={showResetHelp}
              className="mt-4 cursor-pointer text-xs font-bold text-brand-600 hover:underline"
            >
              Forgot password?
            </button>
            {showResetHelp && (
              <p className="mt-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs leading-relaxed text-muted">
                Passwords are reset on the server: put a new <code>ADMIN_PASSWORD</code> in <code>backend/.env</code> and
                run <code>npm run db:seed</code>.
              </p>
            )}

            {error && (
              <p role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-7 h-11 w-full cursor-pointer rounded-xl bg-brand-600 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition-all hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 active:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? 'Signing in…' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

const inputClass =
  'h-11 w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-4 text-sm font-medium text-ink outline-none transition-all ' +
  'focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100'
