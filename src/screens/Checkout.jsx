import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft, Calendar, Clock, MapPin, CreditCard, Check, Music, Zap, Volume2
} from 'lucide-react'

const timeSlots = [
  '17:00', '17:30', '18:00', '18:30', '19:00', '19:30',
  '20:00', '20:30', '21:00', '21:30', '22:00'
]

const addOns = [
  { id: 'amp', name: 'Amplification System', price: 150, icon: Volume2 },
  { id: 'extra-set', name: 'Extra 30-min Set', price: 120, icon: Music },
  { id: 'lighting', name: 'Stage Lighting', price: 200, icon: Zap },
]

function generateCalendarDays() {
  const days = []
  const today = new Date()
  for (let i = 0; i < 28; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    days.push({
      date: d,
      day: d.getDate(),
      weekday: d.toLocaleDateString('en-US', { weekday: 'short' }),
      month: d.toLocaleDateString('en-US', { month: 'short' }),
      full: d.toISOString().split('T')[0],
    })
  }
  return days
}

const calendarDays = generateCalendarDays()

export default function Checkout({ artist, show, onBack, onComplete }) {
  const [step, setStep] = useState(1)
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [location, setLocation] = useState('')
  const [selectedAddOns, setSelectedAddOns] = useState([])
  const [isComplete, setIsComplete] = useState(false)

  if (!artist || !show) return null

  const toggleAddOn = (id) => {
    setSelectedAddOns(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    )
  }

  const addOnTotal = selectedAddOns.reduce((sum, id) => {
    const addon = addOns.find(a => a.id === id)
    return sum + (addon?.price || 0)
  }, 0)

  const subtotal = show.price + addOnTotal
  const commission = Math.round(subtotal * 0.1)
  const total = subtotal + commission
  const canProceedStep1 = selectedDate && selectedTime && location
  const steps = ['Date & Time', 'Summary', 'Payment']

  const handleConfirm = () => {
    setIsComplete(true)
    setTimeout(() => onComplete?.(), 3000)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-[1400px] mx-auto px-8 py-8"
    >
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => step > 1 ? setStep(step - 1) : onBack()}
        className="flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors mb-6"
      >
        <ArrowLeft size={18} />
        {step > 1 ? 'Back' : 'Back to Artist'}
      </motion.button>

      {!isComplete && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left — Main content */}
          <div className="lg:col-span-2">
            {/* Progress */}
            <div className="flex gap-3 mb-8">
              {steps.map((s, i) => (
                <div key={s} className="flex-1">
                  <div className={`h-1.5 rounded-full transition-all duration-500 mb-2 ${
                    i + 1 <= step ? 'bg-purple-brand' : 'bg-surface-elevated'
                  }`} />
                  <span className={`text-xs font-medium ${
                    i + 1 <= step ? 'text-purple-light' : 'text-text-muted'
                  }`}>
                    {i + 1}. {s}
                  </span>
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  className="space-y-8"
                >
                  {/* Date */}
                  <div>
                    <h3 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
                      <Calendar size={20} className="text-purple-light" />
                      Select Date
                    </h3>
                    <div className="grid grid-cols-7 gap-2">
                      {calendarDays.slice(0, 14).map((d) => (
                        <motion.button
                          key={d.full}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setSelectedDate(d)}
                          className={`flex flex-col items-center gap-1 py-3 rounded-xl border transition-all ${
                            selectedDate?.full === d.full
                              ? 'bg-purple-brand border-purple-light text-white'
                              : 'bg-surface-card border-white/5 text-text-secondary hover:border-purple-brand/30'
                          }`}
                        >
                          <span className="text-[10px] font-medium opacity-60">{d.weekday}</span>
                          <span className="text-lg font-bold">{d.day}</span>
                          <span className="text-[10px] font-medium opacity-60">{d.month}</span>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Time */}
                  <div>
                    <h3 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
                      <Clock size={20} className="text-purple-light" />
                      Select Time
                    </h3>
                    <div className="grid grid-cols-6 gap-2">
                      {timeSlots.map((t) => (
                        <motion.button
                          key={t}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setSelectedTime(t)}
                          className={`py-3 rounded-xl text-sm font-medium border transition-all ${
                            selectedTime === t
                              ? 'bg-purple-brand border-purple-light text-white'
                              : 'bg-surface-card border-white/5 text-text-secondary hover:border-purple-brand/30'
                          }`}
                        >
                          {t}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <h3 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
                      <MapPin size={20} className="text-purple-light" />
                      Event Location
                    </h3>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Enter venue name or address..."
                      className="w-full bg-surface-card rounded-xl px-5 py-4 text-sm text-text-primary placeholder:text-text-muted border border-white/5 outline-none focus:border-purple-brand/40 transition-colors"
                    />
                  </div>

                  {/* Add-ons */}
                  <div>
                    <h3 className="text-lg font-bold text-text-primary mb-4">Optional Add-ons</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {addOns.map((addon) => {
                        const Icon = addon.icon
                        const isSelected = selectedAddOns.includes(addon.id)
                        return (
                          <motion.button
                            key={addon.id}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => toggleAddOn(addon.id)}
                            className={`flex items-center gap-3 p-4 rounded-xl border transition-all text-left ${
                              isSelected
                                ? 'bg-purple-brand/10 border-purple-brand/40'
                                : 'bg-surface-card border-white/5 hover:border-purple-brand/20'
                            }`}
                          >
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              isSelected ? 'bg-purple-brand' : 'bg-surface-elevated'
                            }`}>
                              <Icon size={18} className={isSelected ? 'text-white' : 'text-text-muted'} />
                            </div>
                            <div className="flex-1">
                              <span className="text-sm font-medium text-text-primary block">{addon.name}</span>
                              <span className="text-xs text-text-muted">+£{addon.price}</span>
                            </div>
                            <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                              isSelected ? 'bg-purple-brand border-purple-brand' : 'border-white/20'
                            }`}>
                              {isSelected && <Check size={12} className="text-white" />}
                            </div>
                          </motion.button>
                        )
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  className="space-y-6"
                >
                  <div className="p-6 bg-surface-card rounded-2xl border border-white/5 space-y-5">
                    <h3 className="text-lg font-bold text-text-primary">Order Summary</h3>
                    <div className="flex justify-between items-center pb-3 border-b border-white/5">
                      <div>
                        <p className="text-sm font-medium text-text-primary">{show.name}</p>
                        <p className="text-xs text-text-muted">{show.duration} · {artist.name}</p>
                      </div>
                      <span className="text-sm font-bold text-text-primary">£{show.price}</span>
                    </div>
                    {selectedAddOns.map((id) => {
                      const addon = addOns.find(a => a.id === id)
                      if (!addon) return null
                      return (
                        <div key={id} className="flex justify-between items-center">
                          <p className="text-sm text-text-secondary">{addon.name}</p>
                          <span className="text-sm text-text-secondary">£{addon.price}</span>
                        </div>
                      )
                    })}
                    <div className="pt-3 border-t border-white/5 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-text-muted">Artist Fee</span>
                        <span className="text-sm text-text-secondary">£{subtotal}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-text-muted">IOVIS Service Fee (10%)</span>
                        <span className="text-sm text-text-secondary">£{commission}</span>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-white/5">
                      <div className="flex justify-between">
                        <span className="text-lg font-bold text-text-primary">Total</span>
                        <span className="text-lg font-bold text-purple-light">£{total}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-surface-card rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-lg font-bold text-text-primary">Booking Details</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-3">
                        <Calendar size={18} className="text-purple-light shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-text-primary">{selectedDate?.weekday}, {selectedDate?.month} {selectedDate?.day}</p>
                          <p className="text-xs text-text-muted">Date</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock size={18} className="text-purple-light shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-text-primary">{selectedTime}</p>
                          <p className="text-xs text-text-muted">Time</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 col-span-2">
                        <MapPin size={18} className="text-purple-light shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-text-primary">{location}</p>
                          <p className="text-xs text-text-muted">Location</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  className="space-y-6"
                >
                  <div className="flex gap-3">
                    <motion.button whileTap={{ scale: 0.98 }} className="flex-1 py-4 rounded-xl bg-black text-white text-sm font-bold flex items-center justify-center gap-2 border border-white/10 hover:bg-white/10 transition-colors">
                      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
                      Apple Pay
                    </motion.button>
                    <motion.button whileTap={{ scale: 0.98 }} className="flex-1 py-4 rounded-xl bg-white text-black text-sm font-bold flex items-center justify-center gap-2 hover:bg-white/90 transition-colors">
                      <svg viewBox="0 0 24 24" className="w-5 h-5"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                      Google Pay
                    </motion.button>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-px bg-white/5" />
                    <span className="text-xs text-text-muted">or pay with card</span>
                    <div className="flex-1 h-px bg-white/5" />
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-text-muted mb-2 block">Card Number</label>
                      <div className="flex items-center gap-3 bg-surface-card rounded-xl px-5 py-4 border border-white/5 focus-within:border-purple-brand/40 transition-colors">
                        <CreditCard size={18} className="text-text-muted shrink-0" />
                        <input type="text" placeholder="1234 5678 9012 3456" className="bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none w-full" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-text-muted mb-2 block">Expiry</label>
                        <input type="text" placeholder="MM / YY" className="w-full bg-surface-card rounded-xl px-5 py-4 text-sm text-text-primary placeholder:text-text-muted border border-white/5 outline-none focus:border-purple-brand/40 transition-colors" />
                      </div>
                      <div>
                        <label className="text-xs text-text-muted mb-2 block">CVC</label>
                        <input type="text" placeholder="123" className="w-full bg-surface-card rounded-xl px-5 py-4 text-sm text-text-primary placeholder:text-text-muted border border-white/5 outline-none focus:border-purple-brand/40 transition-colors" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right — Sidebar summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              <div className="p-5 bg-surface-card rounded-2xl border border-white/5">
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/5">
                  <img src={artist.image} alt="" className="w-14 h-14 rounded-xl object-cover" />
                  <div>
                    <p className="text-sm font-bold text-text-primary">{artist.name}</p>
                    <p className="text-xs text-text-muted">{show.name}</p>
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">{show.name}</span>
                    <span className="text-text-secondary">£{show.price}</span>
                  </div>
                  {selectedAddOns.map((id) => {
                    const addon = addOns.find(a => a.id === id)
                    if (!addon) return null
                    return (
                      <div key={id} className="flex justify-between text-sm">
                        <span className="text-text-muted">{addon.name}</span>
                        <span className="text-text-secondary">£{addon.price}</span>
                      </div>
                    )
                  })}
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Service fee</span>
                    <span className="text-text-secondary">£{commission}</span>
                  </div>
                </div>
                <div className="pt-3 border-t border-white/5 flex justify-between">
                  <span className="font-bold text-text-primary">Total</span>
                  <span className="font-bold text-purple-light text-lg">£{total}</span>
                </div>
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  if (step === 1 && canProceedStep1) setStep(2)
                  else if (step === 2) setStep(3)
                  else if (step === 3) handleConfirm()
                }}
                disabled={step === 1 && !canProceedStep1}
                className={`w-full py-4 rounded-2xl text-sm font-bold transition-all ${
                  step === 1 && !canProceedStep1
                    ? 'bg-surface-elevated text-text-muted cursor-not-allowed'
                    : 'bg-purple-brand text-white hover:bg-purple-light'
                }`}
              >
                {step === 1 ? 'Continue' : step === 2 ? 'Continue to Payment' : `Confirm — £${total}`}
              </motion.button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation */}
      {isComplete && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
            className="w-24 h-24 rounded-full bg-accent-green/20 flex items-center justify-center mb-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4 }}
              className="w-16 h-16 rounded-full bg-accent-green flex items-center justify-center"
            >
              <Check size={32} className="text-white" strokeWidth={3} />
            </motion.div>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="text-3xl font-display font-bold text-text-primary mb-3">
            Booking Confirmed!
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="text-base text-text-secondary mb-1">
            Your artist has been notified.
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="text-sm text-text-muted">
            You'll receive a confirmation email shortly.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-10 p-5 bg-surface-card rounded-2xl border border-white/5 min-w-[320px]">
            <div className="flex items-center gap-4">
              <img src={artist.image} alt="" className="w-14 h-14 rounded-xl object-cover" />
              <div className="text-left">
                <p className="text-base font-bold text-text-primary">{artist.name}</p>
                <p className="text-sm text-text-muted">{show.name}</p>
                <p className="text-sm text-purple-light font-medium mt-1">
                  {selectedDate?.weekday}, {selectedDate?.month} {selectedDate?.day} at {selectedTime}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}
