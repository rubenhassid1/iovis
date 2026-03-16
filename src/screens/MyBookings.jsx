import { motion } from 'framer-motion'
import { Calendar, MapPin, ChevronRight, Search } from 'lucide-react'
import { bookings } from '../data/bookings'
import { artists } from '../data/artists'

const statusStyles = {
  confirmed: 'bg-accent-green/15 text-accent-green border-accent-green/30',
  pending: 'bg-accent-gold/15 text-accent-gold border-accent-gold/30',
  completed: 'bg-text-muted/15 text-text-muted border-text-muted/30',
}

const statusLabels = {
  confirmed: 'Confirmed',
  pending: 'Pending',
  completed: 'Completed',
}

export default function MyBookings({ onArtistClick }) {
  const upcoming = bookings.filter(b => b.status !== 'completed')
  const past = bookings.filter(b => b.status === 'completed')

  const formatDate = (dateStr) => {
    const d = new Date(dateStr)
    return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
  }

  return (
    <div className="max-w-[1400px] mx-auto px-8 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1 className="text-3xl font-display font-bold text-text-primary">My Bookings</h1>
          <p className="text-sm text-text-muted mt-1">{upcoming.length} upcoming events</p>
        </div>
        <div className="flex items-center gap-2 bg-surface-card rounded-xl px-4 py-2.5 border border-white/5 w-64">
          <Search size={16} className="text-text-muted" />
          <input type="text" placeholder="Search bookings..." className="bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none w-full" />
        </div>
      </motion.div>

      {/* Upcoming */}
      {upcoming.length > 0 && (
        <section className="mb-10">
          <h2 className="text-base font-bold text-text-secondary mb-4">Upcoming</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcoming.map((booking, i) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -2 }}
                className="bg-surface-card rounded-2xl border border-white/5 overflow-hidden hover:border-purple-brand/20 transition-all"
              >
                <div className="flex gap-4 p-5">
                  <img
                    src={booking.artistImage}
                    alt={booking.artistName}
                    className="w-24 h-24 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-base font-bold text-text-primary truncate">{booking.artistName}</h3>
                      <span className={`shrink-0 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${statusStyles[booking.status]}`}>
                        {statusLabels[booking.status]}
                      </span>
                    </div>
                    <p className="text-sm text-text-muted mb-3">{booking.showName}</p>
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 text-sm text-text-secondary">
                        <Calendar size={14} className="text-purple-light shrink-0" />
                        <span>{formatDate(booking.date)} · {booking.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-text-secondary">
                        <MapPin size={14} className="text-purple-light shrink-0" />
                        <span className="truncate">{booking.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between px-5 py-3 bg-surface-elevated/40 border-t border-white/5">
                  <span className="text-sm text-text-muted">Total: <span className="font-bold text-text-primary">£{booking.total}</span></span>
                  <button className="flex items-center gap-1 text-sm text-purple-light font-medium hover:text-purple-glow transition-colors">
                    View Details <ChevronRight size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Suggested */}
      <section className="mb-10">
        <h2 className="text-base font-bold text-text-secondary mb-4">You Might Also Like</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {artists.slice(3, 7).map((artist, i) => (
            <motion.button
              key={artist.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.05 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onArtistClick?.(artist)}
              className="flex items-center gap-3 bg-surface-card rounded-2xl p-4 border border-white/5 text-left hover:border-purple-brand/20 transition-all"
            >
              <img src={artist.image} alt={artist.name} className="w-14 h-14 rounded-xl object-cover" />
              <div>
                <p className="text-sm font-bold text-text-primary">{artist.name}</p>
                <p className="text-xs text-text-muted mt-0.5">{artist.genre[0]} · From £{artist.price}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Past */}
      {past.length > 0 && (
        <section>
          <h2 className="text-base font-bold text-text-secondary mb-4">Past Bookings</h2>
          <div className="space-y-3">
            {past.map((booking, i) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="flex items-center gap-4 p-5 bg-surface-card rounded-2xl border border-white/5 opacity-60 hover:opacity-80 transition-opacity"
              >
                <img src={booking.artistImage} alt={booking.artistName} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="text-sm font-bold text-text-primary truncate">{booking.artistName}</h3>
                    <span className={`shrink-0 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${statusStyles[booking.status]}`}>
                      {statusLabels[booking.status]}
                    </span>
                  </div>
                  <p className="text-sm text-text-muted">{formatDate(booking.date)} · {booking.location}</p>
                </div>
                <span className="text-base font-bold text-text-muted">£{booking.total}</span>
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
