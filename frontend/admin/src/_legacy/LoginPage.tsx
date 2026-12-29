import { useState } from 'react'
import { Mail, Lock, LogIn, AlertCircle } from 'lucide-react'
import { api, setToken } from '../api/client'

interface LoginPageProps {
  onLogin: () => void
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await api.post<{ access_token: string }>('/auth/login', { email, password })
      setToken(res.access_token)
      onLogin()
    } catch (err: any) {
      setError(err?.message || 'Invalid email or password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: 'linear-gradient(135deg, #000 0%, #101828 50%, #000 100%)' }}
    >
      <div
        className="w-full max-w-[448px] rounded-xl p-8"
        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        <div className="flex justify-center mb-6">
          <div
            className="w-16 h-16 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #FDC700, #F0B100)' }}
          >
            <LogIn size={28} color="#000" strokeWidth={2.5} />
          </div>
        </div>

        <h1 className="text-center text-white font-semibold text-2xl mb-1">Admin Login</h1>
        <p className="text-center text-sm mb-6" style={{ color: '#99A1AF' }}>
          Sign in to access the admin panel
        </p>

        {error && (
          <div
            className="flex items-center gap-2 rounded-lg px-4 py-3 mb-5 text-sm"
            style={{ background: 'rgba(251,44,54,0.1)', border: '1px solid rgba(251,44,54,0.2)', color: '#FF6467' }}
          >
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#99A1AF' }} />
            <input
              type="email" placeholder="Email address" value={email}
              onChange={e => setEmail(e.target.value)} required
              className="w-full pl-10 pr-4 py-3 rounded-lg text-sm text-white placeholder-[#99A1AF] outline-none transition-colors"
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
              onFocus={e => (e.currentTarget.style.borderColor = 'rgba(253,199,0,0.5)')}
              onBlur={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
            />
          </div>

          <div className="relative">
            <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#99A1AF' }} />
            <input
              type="password" placeholder="Password" value={password}
              onChange={e => setPassword(e.target.value)} required
              className="w-full pl-10 pr-4 py-3 rounded-lg text-sm text-white placeholder-[#99A1AF] outline-none transition-colors"
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
              onFocus={e => (e.currentTarget.style.borderColor = 'rgba(253,199,0,0.5)')}
              onBlur={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
            />
          </div>

          <button
            type="submit" disabled={loading}
            className="w-full py-3 rounded-lg font-semibold text-sm text-black transition-opacity disabled:opacity-60"
            style={{ background: 'linear-gradient(90deg, #FDC700, #F0B100)' }}
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  )
}
