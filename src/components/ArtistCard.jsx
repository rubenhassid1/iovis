import { motion } from 'framer-motion'
import { Star, MapPin, BadgeCheck } from 'lucide-react'

export default function ArtistCard({ artist, onClick, index = 0 }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.35 }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="w-full rounded-2xl overflow-hidden bg-surface-card border border-white/5 text-left group hover:border-purple-brand/20 transition-colors"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={artist.image}
          alt={artist.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

        {/* Price tag */}
        <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10">
          <span className="text-xs font-bold text-white">From £{artist.price}</span>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="flex items-center gap-1.5 mb-1">
            <h3 className="text-base font-bold text-white leading-tight">{artist.name}</h3>
            {artist.verified && (
              <BadgeCheck size={16} className="text-purple-light fill-purple-brand shrink-0" />
            )}
          </div>
          <p className="text-xs text-white/60 mb-2.5">{artist.title}</p>
          <div className="flex items-center gap-2 flex-wrap">
            {artist.genre.slice(0, 2).map((g) => (
              <span
                key={g}
                className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-purple-brand/40 text-purple-glow backdrop-blur-sm"
              >
                {g}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Star size={13} className="text-accent-gold fill-accent-gold" />
          <span className="text-sm font-bold text-text-primary">{artist.rating}</span>
          <span className="text-xs text-text-muted">({artist.reviewCount})</span>
        </div>
        <div className="flex items-center gap-1 text-text-muted">
          <MapPin size={12} />
          <span className="text-xs">{artist.location}, {artist.city}</span>
        </div>
      </div>
    </motion.button>
  )
}
