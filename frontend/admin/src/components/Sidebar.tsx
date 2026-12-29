import {
  LayoutDashboard,
  Package,
  Wrench,
  Users,
  Images,
  Phone,
  Briefcase,
  Star,
  MessageSquare,
  LogOut,
  FileText,
} from 'lucide-react'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Home Page', icon: LayoutDashboard },

  { id: 'about_page', label: 'About Page', icon: Briefcase },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'services', label: 'Services', icon: Wrench },
  { id: 'team', label: 'Team', icon: Users },
  { id: 'gallery', label: 'Gallery', icon: Images },
  { id: 'testimonials', label: 'Testimonials', icon: Star },
  { id: 'contacts', label: 'Contacts', icon: Phone },
  { id: 'careers', label: 'Applications', icon: MessageSquare },
]

function IronexLogo() {
  return (
    <svg width="130" height="22" viewBox="0 0 177 30.0023" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M44.6462 4.97817H40.5209V25.0207H44.6462V4.97817Z" fill="#FDC700" />
      <path d="M68.9511 15.8925C70.073 15.5576 70.9829 14.6211 70.9829 12.5567V9.76768C70.9829 6.16294 69.829 4.97807 64.5498 4.97807H48.8651V25.0206H52.9903V17.1959H64.5498C66.283 17.1959 66.9785 17.8043 66.9785 19.6226V25.0206H71.1038V19.2261C71.1038 17.0478 70.016 16.1386 68.9511 15.8925ZM52.9903 7.82859H63.5487C66.3719 7.82859 66.9511 8.55546 66.9511 10.5264V12.2855C66.9511 13.8919 66.4038 14.5915 64.7642 14.5915H52.9926V7.83087L52.9903 7.82859Z" fill="#FDC700" />
      <path d="M91.2514 4.97807H81.8766C76.6248 4.97807 74.8073 5.76874 74.8073 9.76768V20.2287C74.8073 24.198 76.5677 25.0183 81.8766 25.0183H91.2514C96.5625 25.0183 98.38 24.2299 98.38 20.2287V9.76768C98.38 5.76646 96.5603 4.97807 91.2514 4.97807ZM78.9348 10.6199C78.9348 8.31393 79.9656 7.83087 83.0031 7.83087H90.1933C93.2856 7.83087 94.2867 8.34355 94.2867 10.6199V19.4084C94.2867 21.6506 93.2856 22.1701 90.1933 22.1701H83.0031C79.8447 22.1701 78.9348 21.6255 78.9348 19.4084V10.6199Z" fill="#FDC700" />
      <path d="M124.356 4.97807V25.0206H120.263L106.362 10.4057V25.0206H102.419V4.97807H106.788L120.384 19.9257V4.97807H124.356Z" fill="#FDC700" />
      <path d="M132.73 7.82859V13.6208H143.261V16.3164H132.73V22.1701H150.027V25.0206H128.577V4.97807H150.027V7.82859H132.73Z" fill="#FDC700" />
      <path d="M177 25.0206H172.022L165.044 17.5309L158.1 25.0206H152.878L162.437 15.0449L153.151 4.97807H158.13L164.987 12.3767L171.995 4.97807H176.818L167.564 14.833L177 25.0206Z" fill="#FDC700" />
      <path d="M0 0V27.7191C0 28.9792 1.02163 30.0023 2.28499 30.0023H21.6527V15.3008C21.6527 14.0407 20.631 13.0176 19.3677 13.0176H13.1011V4.37946H25.9353V30H30.3183V2.28315C30.3183 1.02309 29.2967 0 28.0333 0H11.0373C9.7762 0 8.75228 1.02081 8.75228 2.28315V15.0775C8.75228 16.3375 9.77392 17.3606 11.0373 17.3606H17.3039V25.6205H4.38298V0H0Z" fill="#FDC700" />
    </svg>
  )
}

interface SidebarProps {
  active: string
  onNavigate: (id: string) => void
  onLogout: () => void
}

export default function Sidebar({ active, onNavigate, onLogout }: SidebarProps) {
  return (
    <aside
      className="flex flex-col w-[280px] min-h-screen shrink-0"
      style={{
        background: 'rgba(255,255,255,0.03)',
        borderRight: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      {/* Logo */}
      <div className="px-5 py-6 flex items-center justify-center">
        <IronexLogo />
      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', margin: '0 20px' }} />

      {/* Nav */}
      <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto custom-scrollbar">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = active === id
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium transition-all shrink-0"
              style={
                isActive
                  ? { background: 'linear-gradient(90deg, #FDC700, #F0B100)', color: '#000' }
                  : { color: '#99A1AF' }
              }
              onMouseEnter={e => {
                if (!isActive) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                  e.currentTarget.style.color = '#fff'
                }
              }}
              onMouseLeave={e => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = '#99A1AF'
                }
              }}
            >
              <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
              {label}
            </button>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-5 mt-auto">
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', marginBottom: '16px' }} />
        <button
          onClick={onLogout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl font-semibold text-sm text-black hover:opacity-90 active:scale-[0.98] transition-all"
          style={{ background: 'linear-gradient(90deg, #FDC700, #F0B100)' }}
        >
          <LogOut size={18} strokeWidth={2.5} />
          Logout
        </button>
      </div>
    </aside>
  )
}
