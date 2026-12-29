import axios from 'axios';
import { toast } from 'sonner';

// Use relative path for Axios to let Next.js rewrites handle the proxy
export const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': 'true',
  },
});

// Add response interceptor for easier data handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || error.message || 'API Error';
    if (typeof window !== 'undefined') {
      toast.error(message);
    }
    console.error('API Error:', message);
    return Promise.reject(error);
  }
);

// ─── Simple in-memory cache (stale-while-revalidate) ───────────────────────
const cache = new Map<string, { data: any; ts: number }>();
const CACHE_TTL = 30_000; // 30 seconds

/**
 * Cached GET — returns cached data immediately if fresh,
 * otherwise fetches fresh data. On stale, returns old data
 * and revalidates in background.
 */
export async function cachedGet<T = any>(url: string): Promise<T> {
  const now = Date.now();
  const hit = cache.get(url);

  if (hit) {
    const age = now - hit.ts;
    if (age < CACHE_TTL) {
      // Fresh — return immediately
      return hit.data as T;
    }
    // Stale — return old data, revalidate in background
    api.get<T>(url).then((data) => cache.set(url, { data, ts: Date.now() })).catch(() => {});
    return hit.data as T;
  }

  // No cache — fetch and store
  const data = await api.get<T>(url);
  cache.set(url, { data, ts: now });
  return data as T;
}

/** Invalidate a cached endpoint (call after POST/PUT/DELETE) */
export function invalidateCache(url: string) {
  cache.delete(url);
}

// ─── Image URL helper ──────────────────────────────────────────────────────
export const getImageUrl = (path: string) => {
  if (!path) return '';

  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || '';

  if (path.startsWith('http')) {
    try {
      const url = new URL(path);
      const isInternal =
        url.hostname === 'backend' ||
        url.hostname === 'localhost' ||
        url.hostname === '127.0.0.1' ||
        url.hostname.includes('internal');
      if (isInternal) return `${BACKEND_URL}${url.pathname}`;
      return path;
    } catch {
      return path;
    }
  }

  return `${BACKEND_URL}${path.startsWith('/') ? '' : '/'}${path}`;
};
