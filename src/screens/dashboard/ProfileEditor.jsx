import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Camera, Save, Plus, Trash2, GripVertical, Clock,
  DollarSign, ToggleLeft, ToggleRight, BadgeCheck, Star
} from 'lucide-react'
import { dashboardArtist } from '../../data/dashboard'

export default function ProfileEditor() {
  const [artist, setArtist] = useState(dashboardArtist)
  const [shows, setShows] = useState(dashboardArtist.shows)

  const toggleShow = (id) => {
    setShows(prev => prev.map(s => s.id === id ? { ...s, active: !s.active } : s))
  }

  return (
    <div className="p-8 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1 className="text-2xl font-display font-bold text-text-primary">Profile & Shows</h1>
          <p className="text-sm text-text-muted mt-1">Manage how clients see you on IOVIS</p>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-5 py-2.5 bg-purple-brand text-white text-sm font-bold rounded-xl hover:bg-purple-light transition-colors"
        >
          <Save size={16} />
          Save Changes
        </motion.button>
      </motion.div>

      <div className="space-y-6">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-6 bg-surface-card rounded-2xl border border-white/5"
        >
          <h2 className="text-base font-bold text-text-primary mb-5">Profile Photo</h2>
          <div className="flex items-center gap-6">
            <div className="relative group">
              <img
                src={artist.image}
                alt={artist.name}
                className="w-24 h-24 rounded-2xl object-cover"
              />
              <div className="absolute inset-0 bg-black/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                <Camera size={24} className="text-white" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg font-bold text-text-primary">{artist.name}</span>
                {artist.verified && <BadgeCheck size={18} className="text-purple-light fill-purple-brand" />}
              </div>
              <p className="text-sm text-text-muted mb-3">Member since {artist.memberSince}</p>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-surface-elevated rounded-lg text-sm text-text-secondary hover:text-text-primary transition-colors">
                  Upload New Photo
                </button>
                <button className="px-4 py-2 bg-surface-elevated rounded-lg text-sm text-text-secondary hover:text-accent-red transition-colors">
                  Remove
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Basic Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="p-6 bg-surface-card rounded-2xl border border-white/5"
        >
          <h2 className="text-base font-bold text-text-primary mb-5">Basic Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-text-muted mb-2 block">Display Name</label>
              <input
                type="text"
                value={artist.name}
                onChange={(e) => setArtist({ ...artist, name: e.target.value })}
                className="w-full bg-surface-input rounded-xl px-4 py-3 text-sm text-text-primary border border-white/5 outline-none focus:border-purple-brand/40 transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-text-muted mb-2 block">Professional Title</label>
              <input
                type="text"
                value={artist.title}
                onChange={(e) => setArtist({ ...artist, title: e.target.value })}
                className="w-full bg-surface-input rounded-xl px-4 py-3 text-sm text-text-primary border border-white/5 outline-none focus:border-purple-brand/40 transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-text-muted mb-2 block">City</label>
              <input
                type="text"
                value={artist.city}
                onChange={(e) => setArtist({ ...artist, city: e.target.value })}
                className="w-full bg-surface-input rounded-xl px-4 py-3 text-sm text-text-primary border border-white/5 outline-none focus:border-purple-brand/40 transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-text-muted mb-2 block">Area</label>
              <input
                type="text"
                value={artist.location}
                onChange={(e) => setArtist({ ...artist, location: e.target.value })}
                className="w-full bg-surface-input rounded-xl px-4 py-3 text-sm text-text-primary border border-white/5 outline-none focus:border-purple-brand/40 transition-colors"
              />
            </div>
            <div className="col-span-2">
              <label className="text-xs text-text-muted mb-2 block">Bio</label>
              <textarea
                value={artist.bio}
                onChange={(e) => setArtist({ ...artist, bio: e.target.value })}
                rows={4}
                className="w-full bg-surface-input rounded-xl px-4 py-3 text-sm text-text-primary border border-white/5 outline-none focus:border-purple-brand/40 transition-colors resize-none"
              />
            </div>
          </div>

          {/* Genres */}
          <div className="mt-5">
            <label className="text-xs text-text-muted mb-2 block">Genres</label>
            <div className="flex gap-2 flex-wrap">
              {artist.genre.map((g) => (
                <span key={g} className="px-3 py-1.5 rounded-lg bg-purple-brand/15 text-purple-light text-sm font-medium border border-purple-brand/25 flex items-center gap-2">
                  {g}
                  <button className="hover:text-white transition-colors">
                    <Trash2 size={12} />
                  </button>
                </span>
              ))}
              <button className="px-3 py-1.5 rounded-lg bg-surface-elevated text-text-muted text-sm font-medium border border-white/5 hover:border-purple-brand/30 hover:text-text-secondary transition-all flex items-center gap-1">
                <Plus size={12} />
                Add Genre
              </button>
            </div>
          </div>
        </motion.div>

        {/* Shows Management */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-6 bg-surface-card rounded-2xl border border-white/5"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold text-text-primary">Your Shows</h2>
              <p className="text-xs text-text-muted mt-0.5">These are the packages clients can book</p>
            </div>
            <button className="flex items-center gap-1.5 px-4 py-2 bg-purple-brand/15 text-purple-light text-sm font-medium rounded-xl border border-purple-brand/25 hover:bg-purple-brand/25 transition-colors">
              <Plus size={14} />
              Add Show
            </button>
          </div>

          <div className="space-y-3">
            {shows.map((show, i) => (
              <motion.div
                key={show.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + i * 0.05 }}
                className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                  show.active
                    ? 'bg-surface-elevated/50 border-white/5'
                    : 'bg-surface-elevated/20 border-white/3 opacity-60'
                }`}
              >
                <GripVertical size={16} className="text-text-muted cursor-grab shrink-0" />
                <div className="flex-1 grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-4">
                    <input
                      type="text"
                      value={show.name}
                      className="w-full bg-transparent text-sm font-semibold text-text-primary outline-none border-b border-transparent focus:border-purple-brand/40 pb-0.5 transition-colors"
                      readOnly
                    />
                    <p className="text-xs text-text-muted mt-0.5">{show.description}</p>
                  </div>
                  <div className="col-span-2 flex items-center gap-1.5">
                    <Clock size={13} className="text-text-muted" />
                    <span className="text-sm text-text-secondary">{show.duration}</span>
                  </div>
                  <div className="col-span-2 flex items-center gap-1.5">
                    <DollarSign size={13} className="text-text-muted" />
                    <span className="text-sm font-bold text-text-primary">£{show.price}</span>
                  </div>
                  <div className="col-span-2 flex items-center gap-2">
                    <button onClick={() => toggleShow(show.id)} className="text-text-muted hover:text-purple-light transition-colors">
                      {show.active
                        ? <ToggleRight size={24} className="text-purple-light" />
                        : <ToggleLeft size={24} />
                      }
                    </button>
                    <span className={`text-xs font-medium ${show.active ? 'text-accent-green' : 'text-text-muted'}`}>
                      {show.active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <div className="col-span-2 flex justify-end gap-1.5">
                    <button className="w-8 h-8 rounded-lg bg-surface-input flex items-center justify-center hover:bg-surface-elevated transition-colors text-text-muted hover:text-text-secondary">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
                    </button>
                    <button className="w-8 h-8 rounded-lg bg-surface-input flex items-center justify-center hover:bg-accent-red/15 transition-colors text-text-muted hover:text-accent-red">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
