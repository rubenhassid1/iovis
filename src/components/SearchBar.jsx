import { motion } from 'framer-motion'
import { Search, Sparkles, SlidersHorizontal } from 'lucide-react'

export default function SearchBar() {
  return (
    <motion.div
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.1 }}
    >
      <div className="relative flex items-center gap-3">
        <div className="flex-1 flex items-center gap-3 bg-surface-card rounded-2xl px-5 py-4 border border-white/5 focus-within:border-purple-brand/40 transition-colors group">
          <Search size={20} className="text-text-muted shrink-0 group-focus-within:text-purple-light transition-colors" />
          <input
            type="text"
            placeholder="Jazz duo for a rooftop dinner in Shoreditch..."
            className="bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none w-full"
          />
          <div className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-brand/15 border border-purple-brand/30">
            <Sparkles size={13} className="text-purple-light" />
            <span className="text-xs font-medium text-purple-light">AI</span>
          </div>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="shrink-0 w-12 h-12 rounded-2xl bg-surface-card border border-white/5 flex items-center justify-center hover:bg-surface-elevated transition-colors"
        >
          <SlidersHorizontal size={18} className="text-text-secondary" />
        </motion.button>
      </div>
    </motion.div>
  )
}
