import { motion } from 'framer-motion'
import {
  LayoutDashboard, CalendarDays, DollarSign, MessageSquare,
  User, Music, Settings, LogOut, ChevronRight, BadgeCheck, Star
} from 'lucide-react'
import { dashboardArtist } from '../../data/dashboard'

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'bookings', label: 'Bookings', icon: CalendarDays, badge: 2 },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
  { id: 'earnings', label: 'Earnings', icon: DollarSign },
  { id: 'messages', label: 'Messages', icon: MessageSquare, badge: 2 },
  { id: 'profile', label: 'Profile & Shows', icon: Music },
]

export default function DashboardLayout({ activeTab, onTabChange, children }) {
  return (
    <div className="flex min-h-[calc(100vh-64px)]">
      {/* Sidebar */}
      <aside className="w-[280px] shrink-0 bg-surface-sidebar border-r border-white/5 flex flex-col">
        {/* Artist card */}
        <div className="p-5 border-b border-white/5">
          <div className="flex items-center gap-3 mb-3">
            <img
              src={dashboardArtist.image}
              alt={dashboardArtist.name}
              className="w-11 h-11 rounded-xl object-cover"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-text-primary truncate">{dashboardArtist.name}</span>
                {dashboardArtist.verified && (
                  <BadgeCheck size={14} className="text-purple-light fill-purple-brand shrink-0" />
                )}
              </div>
              <p className="text-xs text-text-muted truncate">{dashboardArtist.title}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Star size={11} className="text-accent-gold fill-accent-gold" />
              <span className="text-xs font-bold text-text-primary">{dashboardArtist.rating}</span>
            </div>
            <span className="text-xs text-text-muted">{dashboardArtist.reviewCount} reviews</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent-green/15 text-accent-green font-medium">Active</span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            return (
              <motion.button
                key={item.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all relative ${
                  isActive
                    ? 'bg-purple-brand/15 text-purple-light'
                    : 'text-text-muted hover:text-text-secondary hover:bg-surface-elevated/50'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="dashboardSidebarActive"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-purple-light rounded-r-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon size={18} />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <span className="w-5 h-5 rounded-full bg-purple-brand text-white text-[10px] font-bold flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </motion.button>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-white/5 space-y-0.5">
          <button className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-text-muted hover:text-text-secondary hover:bg-surface-elevated/50 transition-all">
            <Settings size={18} />
            Settings
          </button>
          <button className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-text-muted hover:text-accent-red hover:bg-accent-red/5 transition-all">
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto bg-surface-primary">
        {children}
      </main>
    </div>
  )
}
