import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, MapPin, Clock } from 'lucide-react'
import { calendarEvents } from '../../data/dashboard'

const statusColors = {
  confirmed: 'bg-accent-green',
  pending: 'bg-accent-gold',
}

const statusBg = {
  confirmed: 'bg-accent-green/10 border-accent-green/20',
  pending: 'bg-accent-gold/10 border-accent-gold/20',
}

export default function CalendarView() {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 2, 1)) // March 2026

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate()
  const firstDayOfWeek = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay()
  const adjustedFirst = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1 // Monday start

  const days = useMemo(() => {
    const result = []
    for (let i = 0; i < adjustedFirst; i++) result.push(null)
    for (let d = 1; d <= daysInMonth; d++) result.push(d)
    return result
  }, [daysInMonth, adjustedFirst])

  const getEventsForDay = (day) => {
    if (!day) return []
    const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return calendarEvents.filter(e => e.date === dateStr)
  }

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))
  }

  const monthLabel = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  const today = new Date()
  const isToday = (day) =>
    day &&
    currentMonth.getMonth() === today.getMonth() &&
    currentMonth.getFullYear() === today.getFullYear() &&
    day === today.getDate()

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-display font-bold text-text-primary">Calendar</h1>
        <p className="text-sm text-text-muted mt-1">Manage your availability and upcoming events</p>
      </motion.div>

      <div className="grid grid-cols-3 gap-6">
        {/* Calendar grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="col-span-2 p-6 bg-surface-card rounded-2xl border border-white/5"
        >
          {/* Month nav */}
          <div className="flex items-center justify-between mb-6">
            <button onClick={prevMonth} className="w-9 h-9 rounded-lg bg-surface-elevated flex items-center justify-center hover:bg-surface-input transition-colors">
              <ChevronLeft size={18} className="text-text-secondary" />
            </button>
            <h2 className="text-lg font-bold text-text-primary">{monthLabel}</h2>
            <button onClick={nextMonth} className="w-9 h-9 rounded-lg bg-surface-elevated flex items-center justify-center hover:bg-surface-input transition-colors">
              <ChevronRight size={18} className="text-text-secondary" />
            </button>
          </div>

          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
              <div key={d} className="text-center text-xs font-semibold text-text-muted py-2">{d}</div>
            ))}
          </div>

          {/* Days */}
          <div className="grid grid-cols-7 gap-1">
            {days.map((day, i) => {
              const events = getEventsForDay(day)
              const hasEvent = events.length > 0
              return (
                <div
                  key={i}
                  className={`relative min-h-[80px] p-2 rounded-xl border transition-all ${
                    day
                      ? hasEvent
                        ? 'bg-surface-elevated/50 border-purple-brand/20 hover:border-purple-brand/40'
                        : isToday(day)
                          ? 'bg-purple-brand/10 border-purple-brand/30'
                          : 'bg-transparent border-white/5 hover:bg-surface-elevated/30'
                      : 'border-transparent'
                  }`}
                >
                  {day && (
                    <>
                      <span className={`text-sm font-medium ${
                        isToday(day) ? 'text-purple-light font-bold' : 'text-text-secondary'
                      }`}>
                        {day}
                      </span>
                      {events.map((evt, j) => (
                        <div
                          key={j}
                          className={`mt-1 px-1.5 py-1 rounded-md text-[10px] font-medium border ${statusBg[evt.status]}`}
                        >
                          <span className={evt.status === 'confirmed' ? 'text-accent-green' : 'text-accent-gold'}>
                            {evt.time} {evt.title.length > 12 ? evt.title.slice(0, 12) + '...' : evt.title}
                          </span>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Upcoming events sidebar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-1 space-y-4"
        >
          <div className="p-6 bg-surface-card rounded-2xl border border-white/5">
            <h2 className="text-base font-bold text-text-primary mb-4">Upcoming Events</h2>
            <div className="space-y-3">
              {calendarEvents.map((evt, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className="p-3.5 rounded-xl bg-surface-elevated/50 border border-white/5"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-2 h-2 rounded-full ${statusColors[evt.status]}`} />
                    <span className="text-sm font-bold text-text-primary">{evt.title}</span>
                  </div>
                  <div className="space-y-1 pl-4">
                    <div className="flex items-center gap-1.5 text-xs text-text-muted">
                      <Clock size={11} />
                      {new Date(evt.date).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })} · {evt.time}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-text-muted">
                      <MapPin size={11} />
                      {evt.location}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Availability */}
          <div className="p-6 bg-surface-card rounded-2xl border border-white/5">
            <h2 className="text-base font-bold text-text-primary mb-4">Availability</h2>
            <div className="space-y-2">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                <div key={day} className="flex items-center justify-between py-2">
                  <span className="text-sm text-text-secondary w-10">{day}</span>
                  <div className={`flex-1 h-2 rounded-full mx-3 ${
                    i < 5 ? 'bg-accent-green/20' : i === 5 ? 'bg-accent-gold/20' : 'bg-surface-elevated'
                  }`}>
                    <div className={`h-full rounded-full ${
                      i < 5 ? 'bg-accent-green w-full' : i === 5 ? 'bg-accent-gold w-1/2' : 'bg-transparent'
                    }`} />
                  </div>
                  <span className="text-xs text-text-muted w-20 text-right">
                    {i < 5 ? '17:00–23:00' : i === 5 ? '19:00–23:00' : 'Unavailable'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
