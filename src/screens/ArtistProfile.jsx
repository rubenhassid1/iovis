import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft, Star, Clock, MapPin, BadgeCheck, Play,
  MessageSquare, Music, User, Share2, Heart
} from 'lucide-react'

const tabs = [
  { id: 'shows', label: 'Shows', icon: Music },
  { id: 'about', label: 'About', icon: User },
  { id: 'reviews', label: 'Reviews', icon: MessageSquare },
]

export default function ArtistProfile({ artist, onBack, onBook }) {
  const [activeTab, setActiveTab] = useState('shows')

  if (!artist) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-[1400px] mx-auto px-8 py-8"
    >
      {/* Back */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors mb-6"
      >
        <ArrowLeft size={18} />
        Back to Explore
      </motion.button>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left — Hero */}
        <div className="lg:col-span-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative rounded-3xl overflow-hidden aspect-[16/10]"
          >
            <img
              src={artist.image}
              alt={artist.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.button
                whileTap={{ scale: 0.9 }}
                whileHover={{ scale: 1.1 }}
                className="w-16 h-16 rounded-full bg-purple-brand/80 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-2xl"
              >
                <Play size={28} className="text-white ml-1" fill="white" />
              </motion.button>
            </div>
            <div className="absolute top-4 right-4 flex gap-2">
              <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/10 hover:bg-black/60 transition-colors">
                <Heart size={18} className="text-white" />
              </button>
              <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/10 hover:bg-black/60 transition-colors">
                <Share2 size={18} className="text-white" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right — Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2"
        >
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-3xl font-display font-bold text-text-primary">{artist.name}</h1>
            {artist.verified && (
              <BadgeCheck size={24} className="text-purple-light fill-purple-brand" />
            )}
          </div>
          <p className="text-base text-text-secondary mb-5">{artist.title}</p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="p-3 bg-surface-card rounded-xl border border-white/5 text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Star size={14} className="text-accent-gold fill-accent-gold" />
                <span className="text-lg font-bold text-text-primary">{artist.rating}</span>
              </div>
              <span className="text-[11px] text-text-muted">{artist.reviewCount} reviews</span>
            </div>
            <div className="p-3 bg-surface-card rounded-xl border border-white/5 text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Clock size={14} className="text-purple-light" />
                <span className="text-sm font-bold text-text-primary">{artist.responseTime}</span>
              </div>
              <span className="text-[11px] text-text-muted">Response time</span>
            </div>
            <div className="p-3 bg-surface-card rounded-xl border border-white/5 text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <MapPin size={14} className="text-purple-light" />
                <span className="text-sm font-bold text-text-primary">{artist.city}</span>
              </div>
              <span className="text-[11px] text-text-muted">{artist.location}</span>
            </div>
          </div>

          {/* Genre pills */}
          <div className="flex gap-2 mb-6 flex-wrap">
            {artist.genre.map((g) => (
              <span
                key={g}
                className="px-4 py-2 rounded-full bg-purple-brand/15 text-purple-light text-sm font-medium border border-purple-brand/25"
              >
                {g}
              </span>
            ))}
          </div>

          {/* About snippet */}
          <p className="text-sm text-text-secondary leading-relaxed mb-6 line-clamp-3">{artist.bio}</p>

          {/* Starting price */}
          <div className="p-4 bg-surface-card rounded-2xl border border-white/5 flex items-center justify-between">
            <div>
              <span className="text-xs text-text-muted">Starting from</span>
              <p className="text-2xl font-bold text-purple-light">£{artist.price}</p>
            </div>
            <button
              onClick={() => onBook(artist, artist.shows[0])}
              className="px-6 py-3 bg-purple-brand text-white text-sm font-bold rounded-xl hover:bg-purple-light transition-colors"
            >
              Book Now
            </button>
          </div>
        </motion.div>
      </div>

      {/* Tabs Section */}
      <div className="mt-10">
        <div className="flex gap-1 mb-6 border-b border-white/5 pb-0">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all ${
                  isActive ? 'text-purple-light' : 'text-text-muted hover:text-text-secondary'
                }`}
              >
                <Icon size={16} />
                {tab.label}
                {isActive && (
                  <motion.div
                    layoutId="profileTabDesktop"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-light rounded-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'shows' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {artist.shows.map((show) => (
                  <motion.div
                    key={show.id}
                    whileHover={{ y: -2 }}
                    className="p-5 bg-surface-card rounded-2xl border border-white/5 hover:border-purple-brand/20 transition-all"
                  >
                    <h3 className="text-base font-bold text-text-primary mb-1">{show.name}</h3>
                    <p className="text-sm text-text-muted mb-3">{show.description}</p>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="flex items-center gap-1 text-xs text-text-secondary bg-surface-elevated px-2.5 py-1 rounded-lg">
                        <Clock size={12} />
                        {show.duration}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-text-primary">£{show.price}</span>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onBook(artist, show)}
                        className="px-5 py-2.5 bg-purple-brand text-white text-sm font-bold rounded-xl hover:bg-purple-light transition-colors"
                      >
                        Book
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === 'about' && (
              <div className="max-w-2xl">
                <div className="p-6 bg-surface-card rounded-2xl border border-white/5 mb-6">
                  <p className="text-base text-text-secondary leading-relaxed">{artist.bio}</p>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-5 bg-surface-card rounded-2xl border border-white/5 text-center">
                    <span className="text-3xl font-bold font-display text-purple-light">{artist.reviewCount}</span>
                    <p className="text-sm text-text-muted mt-1">Performances</p>
                  </div>
                  <div className="p-5 bg-surface-card rounded-2xl border border-white/5 text-center">
                    <span className="text-3xl font-bold font-display text-purple-light">{artist.rating}</span>
                    <p className="text-sm text-text-muted mt-1">Avg. Rating</p>
                  </div>
                  <div className="p-5 bg-surface-card rounded-2xl border border-white/5 text-center">
                    <span className="text-3xl font-bold font-display text-purple-light">{artist.responseTime}</span>
                    <p className="text-sm text-text-muted mt-1">Response</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
                {artist.reviews.map((review, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-5 bg-surface-card rounded-2xl border border-white/5"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-surface-elevated flex items-center justify-center">
                          <span className="text-sm font-bold text-purple-light">{review.author[0]}</span>
                        </div>
                        <div>
                          <span className="text-sm font-semibold text-text-primary">{review.author}</span>
                          <p className="text-xs text-text-muted">{review.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: review.rating }).map((_, j) => (
                          <Star key={j} size={12} className="text-accent-gold fill-accent-gold" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed">{review.text}</p>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
