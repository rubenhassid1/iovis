import { motion } from 'framer-motion'
import {
  TrendingUp, TrendingDown, DollarSign, CalendarDays, Star, Clock,
  ArrowUpRight, Eye, Users, ChevronRight, MapPin
} from 'lucide-react'
import { dashboardBookings, earningsData, dashboardArtist } from '../../data/dashboard'

const statCards = [
  {
    label: 'Total Earnings',
    value: `£${earningsData.totalEarnings.toLocaleString()}`,
    change: '+18%',
    changeType: 'up',
    icon: DollarSign,
    color: 'purple',
  },
  {
    label: 'This Month',
    value: `£${earningsData.thisMonth.toLocaleString()}`,
    change: '+30%',
    changeType: 'up',
    icon: TrendingUp,
    color: 'green',
  },
  {
    label: 'Upcoming Bookings',
    value: dashboardBookings.filter(b => b.status !== 'completed').length.toString(),
    change: '2 this week',
    changeType: 'neutral',
    icon: CalendarDays,
    color: 'blue',
  },
  {
    label: 'Profile Views',
    value: '1,284',
    change: '+12%',
    changeType: 'up',
    icon: Eye,
    color: 'gold',
  },
]

const colorMap = {
  purple: { bg: 'bg-purple-brand/15', icon: 'text-purple-light' },
  green: { bg: 'bg-accent-green/15', icon: 'text-accent-green' },
  blue: { bg: 'bg-accent-blue/15', icon: 'text-accent-blue' },
  gold: { bg: 'bg-accent-gold/15', icon: 'text-accent-gold' },
}

const statusStyles = {
  confirmed: 'bg-accent-green/15 text-accent-green',
  pending: 'bg-accent-gold/15 text-accent-gold',
  completed: 'bg-text-muted/15 text-text-muted',
}

export default function Overview({ onTabChange }) {
  const upcoming = dashboardBookings
    .filter(b => b.status !== 'completed')
    .slice(0, 4)

  const maxEarning = Math.max(...earningsData.monthlyData.map(d => d.earnings))

  return (
    <div className="p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-display font-bold text-text-primary">Welcome back, {dashboardArtist.name.split(' ')[0]}</h1>
        <p className="text-sm text-text-muted mt-1">Here's what's happening with your performances</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {statCards.map((stat, i) => {
          const Icon = stat.icon
          const colors = colorMap[stat.color]
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-5 bg-surface-card rounded-2xl border border-white/5 hover:border-purple-brand/15 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${colors.bg} flex items-center justify-center`}>
                  <Icon size={20} className={colors.icon} />
                </div>
                {stat.changeType === 'up' && (
                  <span className="flex items-center gap-0.5 text-xs font-medium text-accent-green">
                    <TrendingUp size={12} /> {stat.change}
                  </span>
                )}
                {stat.changeType === 'neutral' && (
                  <span className="text-xs font-medium text-text-muted">{stat.change}</span>
                )}
              </div>
              <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
              <p className="text-xs text-text-muted mt-1">{stat.label}</p>
            </motion.div>
          )
        })}
      </div>

      <div className="grid grid-cols-5 gap-6">
        {/* Earnings Chart (3 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-3 p-6 bg-surface-card rounded-2xl border border-white/5"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-bold text-text-primary">Earnings Overview</h2>
              <p className="text-xs text-text-muted mt-0.5">Last 6 months</p>
            </div>
            <button
              onClick={() => onTabChange('earnings')}
              className="flex items-center gap-1 text-xs text-purple-light font-medium hover:text-purple-glow transition-colors"
            >
              View All <ChevronRight size={14} />
            </button>
          </div>
          {/* Bar chart */}
          <div className="flex items-end gap-3 h-[200px]">
            {earningsData.monthlyData.map((d, i) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-[10px] text-text-muted font-medium">£{d.earnings}</span>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(d.earnings / maxEarning) * 100}%` }}
                  transition={{ delay: 0.4 + i * 0.08, duration: 0.5, ease: 'easeOut' }}
                  className={`w-full rounded-lg ${
                    i === earningsData.monthlyData.length - 1
                      ? 'bg-gradient-to-t from-purple-brand to-purple-light'
                      : 'bg-surface-elevated hover:bg-purple-brand/30'
                  } transition-colors min-h-[4px]`}
                />
                <span className="text-xs text-text-muted">{d.month}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Upcoming bookings (2 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="col-span-2 p-6 bg-surface-card rounded-2xl border border-white/5"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-bold text-text-primary">Upcoming</h2>
            <button
              onClick={() => onTabChange('bookings')}
              className="flex items-center gap-1 text-xs text-purple-light font-medium hover:text-purple-glow transition-colors"
            >
              View All <ChevronRight size={14} />
            </button>
          </div>
          <div className="space-y-3">
            {upcoming.map((booking, i) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-surface-elevated/50 hover:bg-surface-elevated transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-purple-brand/15 flex items-center justify-center shrink-0">
                  <CalendarDays size={18} className="text-purple-light" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">{booking.showName}</p>
                  <p className="text-xs text-text-muted">{new Date(booking.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} · {booking.time}</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${statusStyles[booking.status]}`}>
                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-3 gap-4 mt-6"
      >
        {[
          { label: 'Edit Profile', desc: 'Update your bio and photos', action: 'profile', icon: Users },
          { label: 'View Calendar', desc: 'Manage your availability', action: 'calendar', icon: CalendarDays },
          { label: 'View Messages', desc: '2 unread messages', action: 'messages', icon: ArrowUpRight },
        ].map((item, i) => {
          const Icon = item.icon
          return (
            <motion.button
              key={item.label}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onTabChange(item.action)}
              className="p-5 bg-surface-card rounded-2xl border border-white/5 text-left hover:border-purple-brand/20 transition-all group"
            >
              <Icon size={20} className="text-purple-light mb-3" />
              <p className="text-sm font-bold text-text-primary group-hover:text-purple-light transition-colors">{item.label}</p>
              <p className="text-xs text-text-muted mt-0.5">{item.desc}</p>
            </motion.button>
          )
        })}
      </motion.div>
    </div>
  )
}
