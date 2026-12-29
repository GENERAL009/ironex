import { useEffect, useState } from 'react'
import { api, getErrorMessage } from '../../api/client'
import { Package, Users, Wrench, Images, Phone, Briefcase, MessageSquare, Star } from 'lucide-react'

interface Stats {
  products: number
  team: number
  services: number
  gallery: number
  testimonials: number
  jobs: number
  contacts: number
  applications: number
}

const STAT_CARDS = [
  { key: 'products', label: 'Products', icon: Package, color: '#FDC700' },
  { key: 'team', label: 'Team Members', icon: Users, color: '#3B82F6' },
  { key: 'services', label: 'Services', icon: Wrench, color: '#10B981' },
  { key: 'gallery', label: 'Gallery Images', icon: Images, color: '#8B5CF6' },
  { key: 'testimonials', label: 'Testimonials', icon: Star, color: '#F59E0B' },
  { key: 'jobs', label: 'Job Listings', icon: Briefcase, color: '#EF4444' },
  { key: 'contacts', label: 'Contact Messages', icon: Phone, color: '#06B6D4' },
  { key: 'applications', label: 'Applications', icon: MessageSquare, color: '#EC4899' },
]

export default function OverviewAdmin() {
  const emptyStats: Stats = {
    products: 0,
    team: 0,
    services: 0,
    gallery: 0,
    testimonials: 0,
    jobs: 0,
    contacts: 0,
    applications: 0,
  }
  const [stats, setStats] = useState<Stats>({
    products: 0, team: 0, services: 0, gallery: 0,
    testimonials: 0, jobs: 0, contacts: 0, applications: 0,
  })
  const [error, setError] = useState('')

  useEffect(() => {
    const endpoints: [keyof Stats, string][] = [
      ['products', '/products/admin'],
      ['team', '/team/admin'],
      ['services', '/services/admin'],
      ['gallery', '/gallery/admin'],
      ['testimonials', '/testimonials/admin'],
      ['jobs', '/jobs/admin'],
      ['contacts', '/contacts'],
      ['applications', '/applications'],
    ]

    Promise.allSettled(
      endpoints.map(async ([key, path]) => [key, (await api.get<any[]>(path)).length] as const),
    ).then(results => {
      const nextStats = { ...emptyStats }
      let loadError = ''

      for (const result of results) {
        if (result.status === 'fulfilled') {
          const [key, count] = result.value
          nextStats[key] = count
          continue
        }

        loadError = getErrorMessage(
          result.reason,
          'Some dashboard statistics could not be loaded.',
        )
      }

      setStats(nextStats)
      setError(loadError)
    })
  }, [])

  return (
    <div>
      {!!error && (
        <div
          className="mb-4 rounded-xl px-4 py-3 text-sm"
          style={{
            background: 'rgba(239,68,68,0.1)',
            border: '1px solid rgba(239,68,68,0.25)',
            color: '#FCA5A5',
          }}
        >
          {error}
        </div>
      )}
      <p className="text-sm mb-8" style={{ color: '#99A1AF' }}>
        Overview of all content managed through the Ironex admin panel.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {STAT_CARDS.map(({ key, label, icon: Icon, color }) => (
          <div
            key={key}
            className="rounded-xl p-6"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${color}22` }}>
                <Icon size={18} style={{ color }} />
              </div>
              <span className="text-sm" style={{ color: '#99A1AF' }}>{label}</span>
            </div>
            <div className="text-3xl font-bold text-white">{stats[key as keyof Stats]}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
