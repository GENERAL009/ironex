import { fileURLToPath } from 'node:url'
import type { NextConfig } from 'next'

const adminRoot = fileURLToPath(new URL('.', import.meta.url))

const config: NextConfig = {
  output: 'standalone',
  outputFileTracingRoot: adminRoot,
  reactStrictMode: false,
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  turbopack: {
    root: adminRoot,
  },
  async rewrites() {
    const backend = process.env.BACKEND_URL || 'http://localhost:8000'
    return [
      { source: '/api/:path*', destination: `${backend}/api/:path*` },
      { source: '/auth/:path*', destination: `${backend}/api/auth/:path*` },
      { source: '/products/:path*', destination: `${backend}/api/products/:path*` },
      { source: '/services/:path*', destination: `${backend}/api/services/:path*` },
      { source: '/settings/:path*', destination: `${backend}/api/settings/:path*` },
      { source: '/gallery/:path*', destination: `${backend}/api/gallery/:path*` },
      { source: '/testimonials/:path*', destination: `${backend}/api/testimonials/:path*` },
      { source: '/team/:path*', destination: `${backend}/api/team/:path*` },
      { source: '/jobs/:path*', destination: `${backend}/api/jobs/:path*` },
      { source: '/contacts', destination: `${backend}/api/contacts` },
      { source: '/contacts/:path*', destination: `${backend}/api/contacts/:path*` },
      { source: '/applications', destination: `${backend}/api/applications` },
      { source: '/applications/:path*', destination: `${backend}/api/applications/:path*` },
      { source: '/media/:path*', destination: `${backend}/media/:path*` },
    ]
  },
}

export default config
