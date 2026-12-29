import {
  clearBackendCooldown,
  getBackendCooldownMessage,
  hasBackendCooldown,
  isBackendUnavailableResponse,
  markBackendUnavailable,
} from '../shared/http/backendAvailability'
import { toast } from 'react-toastify'

const BASE_URL = '/api'

function getToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('ironex_admin_token')
}

export function getErrorMessage(error: unknown, fallback = 'Something went wrong'): string {
  if (error instanceof Error && error.message) return error.message
  return fallback
}

export function setToken(token: string) {
  localStorage.setItem('ironex_admin_token', token)
  document.cookie = `ironex_admin_token=${token}; path=/; max-age=${60 * 60 * 24 * 7}`
}

export function clearToken() {
  localStorage.removeItem('ironex_admin_token')
  document.cookie = 'ironex_admin_token=; path=/; max-age=0'
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  if (hasBackendCooldown()) {
    throw new Error(getBackendCooldownMessage())
  }

  const token = getToken()
  let res: Response
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'ngrok-skip-browser-warning': 'true',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch (error) {
    const message = getErrorMessage(
      error,
      'Failed to connect to the backend. Start the API server and retry.',
    )
    markBackendUnavailable(message)
    throw new Error(message)
  }

  if (res.status === 204) {
    clearBackendCooldown()
    return undefined as T
  }

  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    const message = data?.detail || `HTTP ${res.status}`
    if (isBackendUnavailableResponse(res.status, data)) {
      markBackendUnavailable(message)
    }
    throw new Error(message)
  }

  clearBackendCooldown()
  return data as T
}

export const api = {
  get: <T>(path: string) => request<T>('GET', path),
  post: <T>(path: string, body: unknown) => request<T>('POST', path, body),
  put: <T>(path: string, body: unknown) => request<T>('PUT', path, body),
  patch: <T>(path: string, body?: unknown) => request<T>('PATCH', path, body),
  delete: (path: string) => request<void>('DELETE', path),
}

export const notify = {
  success: (msg: string) => toast.success(msg),
  error: (msg: string) => toast.error(msg),
  info: (msg: string) => toast.info(msg),
}

