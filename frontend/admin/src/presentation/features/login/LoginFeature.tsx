'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { api, setAuthToken } from '../../../infrastructure/http/ApiClient'

import { useAuthStore } from '../../../api/authStore'
import { Eye, EyeOff, Lock, Mail, LogIn } from 'lucide-react'

export function LoginFeature() {
  const router = useRouter()
  const { login, isAuthenticated } = useAuthStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/')
    }
  }, [isAuthenticated, router])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/auth/login', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': '69420'
        },
        body: JSON.stringify({ email, password })
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.detail || 'Invalid credentials')
      }

      const { access_token } = await res.json()
      login(access_token, { email }) // Basic user info from form
      await useAuthStore.getState().fetchMe() // Fetch full profile from /auth/me
      router.push('/')
    } catch (e: any) {
      setError(e.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg,#000 0%,#101828 50%,#000 100%)' }}>
      {/* Decorative elements */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-[#fdc700]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-[#fdc700]/5 rounded-full blur-3xl" />

      <div className="w-full max-w-md p-10 rounded-2xl relative z-10" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(20px)' }}>
        {/* Logo */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-gradient-to-br from-[#fdc700] to-[#f0b100] rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-[#fdc700]/20">
            <span className="text-black text-xl font-black tracking-tight">IR</span>
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">IRONEX Admin</div>
          <div className="text-gray-500 text-sm mt-1">Tizimga kirish</div>
        </div>

        <form onSubmit={submit} className="space-y-5">
          {/* Email Field */}
          <div className="space-y-2">
            <label className="block text-sm text-gray-400 font-medium">Email manzil</label>
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white text-sm focus:outline-none focus:border-[#fdc700]/50 focus:ring-1 focus:ring-[#fdc700]/20 transition-all placeholder:text-gray-600"
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <label className="block text-sm text-gray-400 font-medium">Parol</label>
            <div className="relative">
              <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••••"
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl pl-11 pr-12 py-3 text-white text-sm focus:outline-none focus:border-[#fdc700]/50 focus:ring-1 focus:ring-[#fdc700]/20 transition-all placeholder:text-gray-600"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-all"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl font-bold text-black text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#fdc700]/20 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ background: 'linear-gradient(135deg,#FDC700,#F0B100)' }}
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-black/30 border-t-black animate-spin rounded-full" />
                Kirish...
              </>
            ) : (
              <>
                <LogIn size={18} />
                Tizimga kirish
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-gray-600 text-xs">© {new Date().getFullYear()} IRONEX. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </div>
  )
}
