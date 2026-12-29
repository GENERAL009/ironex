import { NextRequest, NextResponse } from 'next/server'

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8000'
const BACKEND_RETRY_DELAY_MS = 10_000
const HOP_BY_HOP_HEADERS = new Set([
  'connection',
  'content-length',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
])

let backendUnavailableUntil = 0

function createBackendUrl(namespace: string, path: string[], search: string) {
  const baseUrl = BACKEND_URL.endsWith('/') ? BACKEND_URL : `${BACKEND_URL}/`
  const targetUrl = new URL(
    [namespace, ...path.map(segment => encodeURIComponent(segment))].join('/'),
    baseUrl,
  )

  targetUrl.search = search
  return targetUrl
}

function createUpstreamRequestHeaders(headers: Headers) {
  const nextHeaders = new Headers(headers)

  nextHeaders.delete('connection')
  nextHeaders.delete('content-length')
  nextHeaders.delete('host')

  return nextHeaders
}

function createDownstreamResponseHeaders(headers: Headers) {
  const nextHeaders = new Headers(headers)

  for (const header of HOP_BY_HOP_HEADERS) {
    nextHeaders.delete(header)
  }

  return nextHeaders
}

function createBackendUnavailableResponse() {
  const retryAfterSeconds = Math.max(
    1,
    Math.ceil((backendUnavailableUntil - Date.now()) / 1000) || 1,
  )

  return NextResponse.json(
    {
      code: 'BACKEND_UNAVAILABLE',
      detail: `Backend is unavailable. Start the API server on ${BACKEND_URL} or update BACKEND_URL.`,
    },
    {
      status: 503,
      headers: {
        'cache-control': 'no-store',
        'retry-after': String(retryAfterSeconds),
      },
    },
  )
}

export async function proxyToBackend(
  request: NextRequest,
  namespace: 'api' | 'media',
  path: string[],
) {
  if (Date.now() < backendUnavailableUntil) {
    return createBackendUnavailableResponse()
  }

  const targetUrl = createBackendUrl(namespace, path, request.nextUrl.search)
  const requestInit: RequestInit = {
    method: request.method,
    headers: createUpstreamRequestHeaders(request.headers),
    cache: 'no-store',
    redirect: 'manual',
  }

  if (!['GET', 'HEAD'].includes(request.method.toUpperCase())) {
    const body = await request.arrayBuffer()

    if (body.byteLength > 0) {
      requestInit.body = body
    }
  }

  try {
    const upstreamResponse = await fetch(targetUrl, requestInit)
    backendUnavailableUntil = 0

    return new NextResponse(upstreamResponse.body, {
      status: upstreamResponse.status,
      headers: createDownstreamResponseHeaders(upstreamResponse.headers),
    })
  } catch {
    backendUnavailableUntil = Date.now() + BACKEND_RETRY_DELAY_MS
    return createBackendUnavailableResponse()
  }
}
