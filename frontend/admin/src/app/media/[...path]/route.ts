import type { NextRequest } from 'next/server'
import { proxyToBackend } from '../../../infrastructure/http/proxyToBackend'

type ProxyRouteContext = {
  params: Promise<{ path?: string[] }>
}

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

async function handleProxy(request: NextRequest, context: ProxyRouteContext) {
  const { path = [] } = await context.params
  return proxyToBackend(request, 'media', path)
}

export const GET = handleProxy
export const HEAD = handleProxy
