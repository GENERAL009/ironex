import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { setToken as setTokenInStorage, clearToken as clearTokenFromStorage } from './client'
import { api } from '../infrastructure/http/ApiClient'

interface AuthState {
  token: string | null
  user: any | null
  isAuthenticated: boolean
  login: (token: string, user: any) => void
  fetchMe: () => Promise<void>
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      login: (token, user) => {
        setTokenInStorage(token)
        set({ token, user, isAuthenticated: true })
      },
      fetchMe: async () => {
        try {
          const user = await api.get<any>('/auth/me')
          set({ user })
        } catch (e) {
          console.error('Failed to fetch user profile', e)
        }
      },
      logout: () => {
        clearTokenFromStorage()
        set({ token: null, user: null, isAuthenticated: false })
      },
    }),
    {
      name: 'ironex-auth-storage',
    }
  )
)
