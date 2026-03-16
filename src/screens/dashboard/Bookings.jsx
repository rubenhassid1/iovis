import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Calendar, MapPin, Clock, Search, Filter,
  ChevronDown, Check, X, ExternalLink, MoreHorizontal
} from 'lucide-react'
import { dashboardBookings } from '../../data/dashboard'

const statusStyles = {
  confirmed: { bg: 'bg-accent-green/15', text: 'text-accent-green', border: 'border-accent-green/30', label: 'Confirmed' },
  pending: { bg: 'bg-accent-gold/15', text: 'text-accent-gold', border: 'border-accent-gold/30', label: 'Pending' },
  completed: { bg: 'bg-text-muted/15', text: 'text-text-muted', border: 'border-text-muted/30', label: 'Completed' },
}

const filters = ['All', 'Confirmed', 'Pending', 'Completed']

export default function Bookings() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = dashboardBookings.filter(b => {
    if (activeFilter !== 'All' && b.status !== activeFilter.toLowerCase()) return false
    if (searchQuery && !b.clientName.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !b.id.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <div>
          <h1 className="text-2xl font-display font-bold text-text-primary">Bookings</h1>
          <p className="text-sm text-text-muted mt-1">{dashboardBookings.length} total bookings</p>
        </div>
      </motion.div>

      {/* Filters & Search */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-4 mb-6"
      >
        <div className="flex gap-1.5">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeFilter === f
                  ? 'bg-purple-brand text-white'
                  : 'bg-surface-card text-text-muted hover:text-text-secondary border border-white/5'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-2 bg-surface-card rounded-lg px-3.5 py-2 border border-white/5 w-72">
          <Search size={16} className="text-text-muted" />
          <input
            type="text"
            placeholder="Search by name or booking ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none w-full"
          />
        </div>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-surface-card rounded-2xl border border-white/5 overflow-hidden"
      >
        {/* Table header */}
        <div className="grid grid-cols-12 gap-4 px-6 py-3.5 bg-surface-elevated/50 border-b border-white/5 text-xs font-semibold text-text-muted uppercase tracking-wider">
          <span className="col-span-1">ID</span>
          <span className="col-span-2">Client</span>
          <span className="col-span-2">Show</span>
          <span className="col-span-2">Date & Time</span>
          <span className="col-span-2">Location</span>
          <span className="col-span-1">Payout</span>
          <span className="col-span-1">Status</span>
          <span className="col-span-1"></span>
        </div>

        {/* Rows */}
        {filtered.map((booking, i) => {
          const status = statusStyles[booking.status]
          return (
            <motion.div
              key={booking.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 + i * 0.03 }}
              className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-white/5 last:border-0 hover:bg-surface-elevated/30 transition-colors items-center"
            >
              <span className="col-span-1 text-xs text-text-muted font-mono">{booking.id.slice(-3)}</span>
              <div className="col-span-2">
                <p className="text-sm font-medium text-text-primary truncate">{booking.clientName}</p>
                <p className="text-xs text-text-muted truncate">{booking.clientEmail}</p>
              </div>
              <span className="col-span-2 text-sm text-text-secondary truncate">{booking.showName}</span>
              <div className="col-span-2">
                <p className="text-sm text-text-primary">
                  {new Date(booking.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                </p>
                <p className="text-xs text-text-muted">{booking.time}</p>
              </div>
              <span className="col-span-2 text-sm text-text-secondary truncate">{booking.location}</span>
              <span className="col-span-1 text-sm font-bold text-text-primary">£{booking.payout}</span>
              <div className="col-span-1">
                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${status.bg} ${status.text}`}>
                  {status.label}
                </span>
              </div>
              <div className="col-span-1 flex justify-end">
                {booking.status === 'pending' && (
                  <div className="flex gap-1.5">
                    <button className="w-7 h-7 rounded-lg bg-accent-green/15 flex items-center justify-center hover:bg-accent-green/25 transition-colors">
                      <Check size={14} className="text-accent-green" />
                    </button>
                    <button className="w-7 h-7 rounded-lg bg-accent-red/15 flex items-center justify-center hover:bg-accent-red/25 transition-colors">
                      <X size={14} className="text-accent-red" />
                    </button>
                  </div>
                )}
                {booking.status !== 'pending' && (
                  <button className="w-7 h-7 rounded-lg bg-surface-elevated flex items-center justify-center hover:bg-surface-input transition-colors">
                    <MoreHorizontal size={14} className="text-text-muted" />
                  </button>
                )}
              </div>
            </motion.div>
          )
        })}

        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-sm text-text-muted">No bookings found</p>
          </div>
        )}
      </motion.div>
    </div>
  )
}
