import { motion } from 'framer-motion'
import { Bell, User, ChevronDown, LayoutDashboard } from 'lucide-react'

const navLinks = [
  { id: 'home', label: 'Explore' },
  { id: 'bookings', label: 'My Bookings' },
]

export default function Navigation({ onNavigate, currentScreen }) {
  const isOnDashboard = currentScreen.startsWith('dashboard')

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 w-full border-b border-white/5 bg-surface-primary/80 backdrop-blur-2xl"
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-8 h-16">
        {/* Logo */}
        <div className="flex items-center gap-10">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-light to-purple-brand flex items-center justify-center shadow-lg shadow-purple-brand/25">
              <span className="text-white font-bold text-base font-display">I</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-text-primary font-display">IOVIS</span>
          </motion.button>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = currentScreen === link.id
              return (
                <motion.button
                  key={link.id}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onNavigate(link.id)}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive ? 'text-text-primary' : 'text-text-muted hover:text-text-secondary'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute inset-0 bg-surface-elevated rounded-lg"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('dashboard')}
            className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              isOnDashboard
                ? 'bg-purple-brand text-white'
                : 'text-text-muted hover:text-text-secondary hover:bg-surface-elevated'
            }`}
          >
            <LayoutDashboard size={16} />
            Artist Dashboard
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            className="relative w-9 h-9 rounded-full bg-surface-elevated flex items-center justify-center hover:bg-surface-input transition-colors"
          >
            <Bell size={17} className="text-text-secondary" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-purple-light rounded-full" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-surface-elevated hover:bg-surface-input transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-brand to-purple-light flex items-center justify-center">
              <User size={14} className="text-white" />
            </div>
            <ChevronDown size={14} className="text-text-muted" />
          </motion.button>
        </div>
      </div>
    </motion.nav>
  )
}
