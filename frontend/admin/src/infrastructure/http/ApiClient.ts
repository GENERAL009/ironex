import {
  clearBackendCooldown,
  getBackendCooldownMessage,
  hasBackendCooldown,
  isBackendUnavailableResponse,
  markBackendUnavailable,
} from '../../shared/http/backendAvailability'

const BASE_URL = '/api'
const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.BACKEND_URL || 'https://ironex.uz'

function getToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('ironex_admin_token')
}

export function setAuthToken(token: string) {
  if (typeof window === 'undefined') return
  localStorage.setItem('ironex_admin_token', token)
  document.cookie = `ironex_admin_token=${token}; path=/; max-age=${60 * 60 * 24 * 7}`
}

export function clearAuthToken() {
  if (typeof window === 'undefined') return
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
      headers: {
        'Content-Type': 'application/json',
        'ngrok-skip-browser-warning': 'true',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch (error) {
    const message = error instanceof Error && error.message
      ? error.message
      : 'Failed to connect to the backend. Start the API server and retry.'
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
  get:    <T>(path: string)                  => request<T>('GET',    path),
  post:   <T>(path: string, body: unknown)   => request<T>('POST',   path, body),
  put:    <T>(path: string, body: unknown)   => request<T>('PUT',    path, body),
  patch:  <T>(path: string, body?: unknown)  => request<T>('PATCH',  path, body),
  delete: (path: string)                     => request<void>('DELETE', path),
}

export async function uploadMedia(file: File): Promise<string> {
  if (hasBackendCooldown()) {
    throw new Error(getBackendCooldownMessage())
  }

  const token = getToken()
  const fd = new FormData()
  fd.append('file', file)
  let res: Response

  try {
    res = await fetch(`${BASE_URL}/media/upload`, {
      method: 'POST',
      headers: {
        'ngrok-skip-browser-warning': 'true',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: fd,
    })
  } catch (error) {
    const message = error instanceof Error && error.message
      ? error.message
      : 'Failed to connect to the backend. Start the API server and retry.'
    markBackendUnavailable(message)
    throw new Error(message)
  }

  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    const message = data?.detail || 'Upload failed'
    if (isBackendUnavailableResponse(res.status, data)) {
      markBackendUnavailable(message)
    }
    throw new Error(message)
  }

  clearBackendCooldown()
  const { url } = await res.json()
  let finalUrl = url as string
  if (finalUrl.startsWith(BACKEND_URL)) {
    finalUrl = finalUrl.replace(BACKEND_URL, '')
  }
  return finalUrl
}
