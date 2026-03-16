import { motion } from 'framer-motion'
import { ChevronRight, TrendingUp, Calendar, Star, Building2, Sparkles, Play } from 'lucide-react'
import SearchBar from '../components/SearchBar'
import ArtistCard from '../components/ArtistCard'
import { artists, segments } from '../data/artists'

const segmentIcons = {
  trending: TrendingUp,
  weekend: Calendar,
  'top-rated': Star,
  corporate: Building2,
  new: Sparkles,
}

export default function Home({ onArtistClick }) {
  return (
    <div className="max-w-[1400px] mx-auto px-8 py-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-3xl overflow-hidden mb-10 h-[340px]"
      >
        <img
          src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1400&h=600&fit=crop"
          alt="Live music"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface-primary via-surface-primary/70 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center px-16 max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-display text-5xl font-bold text-white leading-tight mb-4"
          >
            Live music,<br />booked instantly.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-white/60 mb-6"
          >
            Discover 2,000+ incredible artists for any occasion. From intimate jazz sets to full bands — book in minutes.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex gap-3"
          >
            <button className="px-6 py-3 bg-purple-brand text-white text-sm font-bold rounded-xl hover:bg-purple-light transition-colors">
              Explore Artists
            </button>
            <button className="px-6 py-3 bg-white/10 backdrop-blur-sm text-white text-sm font-medium rounded-xl border border-white/10 hover:bg-white/20 transition-colors flex items-center gap-2">
              <Play size={16} fill="white" />
              Watch How It Works
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Search */}
      <div className="max-w-3xl mb-10">
        <SearchBar />
      </div>

      {/* Category Filters */}
      <div className="flex gap-2 mb-10 flex-wrap">
        {['All', 'Jazz', 'Classical', 'Electronic', 'Acoustic', 'Bands', 'DJs', 'World', 'Funk & Soul', 'Afrobeats'].map((cat, i) => (
          <motion.button
            key={cat}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.02 }}
            whileTap={{ scale: 0.95 }}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
              i === 0
                ? 'bg-purple-brand text-white shadow-lg shadow-purple-brand/20'
                : 'bg-surface-card text-text-secondary hover:bg-surface-elevated border border-white/5'
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </div>

      {/* Segments */}
      {segments.map((segment, segIdx) => {
        const Icon = segmentIcons[segment.id] || TrendingUp
        const segmentArtists = segment.artistIds.map(id => artists.find(a => a.id === id)).filter(Boolean)

        return (
          <motion.section
            key={segment.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + segIdx * 0.08 }}
            className="mb-12"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-brand/15 flex items-center justify-center">
                  <Icon size={16} className="text-purple-light" />
                </div>
                <h2 className="text-xl font-bold text-text-primary">{segment.label}</h2>
              </div>
              <button className="flex items-center gap-1 text-sm text-purple-light font-medium hover:text-purple-glow transition-colors">
                See all <ChevronRight size={16} />
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {segmentArtists.map((artist, i) => (
                <ArtistCard
                  key={artist.id}
                  artist={artist}
                  index={i}
                  onClick={() => onArtistClick(artist)}
                />
              ))}
            </div>
          </motion.section>
        )
      })}
    </div>
  )
}
