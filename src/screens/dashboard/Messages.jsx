import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Send, Paperclip, Image, MoreHorizontal, Phone, Video } from 'lucide-react'
import { dashboardMessages } from '../../data/dashboard'

const chatMessages = [
  { id: 1, sender: 'client', text: "Hi Maya! Really excited about the event on the 22nd.", time: "10:30 AM" },
  { id: 2, sender: 'artist', text: "Thank you James! I'm looking forward to it as well. Do you have any specific song requests?", time: "10:45 AM" },
  { id: 3, sender: 'client', text: "We'd love some classic Ella Fitzgerald and Nina Simone if possible.", time: "11:00 AM" },
  { id: 4, sender: 'artist', text: "Absolutely! Those are some of my favorites. I'll prepare a curated setlist and send it over for your review.", time: "11:15 AM" },
  { id: 5, sender: 'client', text: "Looking forward to the event! Could you bring a setlist beforehand?", time: "2:30 PM" },
]

export default function Messages() {
  const [selectedChat, setSelectedChat] = useState(dashboardMessages[0])
  const [messageInput, setMessageInput] = useState('')

  return (
    <div className="flex h-[calc(100vh-64px)]">
      {/* Chat list */}
      <div className="w-[340px] shrink-0 border-r border-white/5 flex flex-col bg-surface-sidebar">
        <div className="p-4 border-b border-white/5">
          <h2 className="text-lg font-bold text-text-primary mb-3">Messages</h2>
          <div className="flex items-center gap-2 bg-surface-input rounded-lg px-3 py-2">
            <Search size={14} className="text-text-muted" />
            <input
              type="text"
              placeholder="Search conversations..."
              className="bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none w-full"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {dashboardMessages.map((msg, i) => (
            <motion.button
              key={msg.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => setSelectedChat(msg)}
              className={`w-full flex items-start gap-3 px-4 py-3.5 text-left transition-colors border-b border-white/5 ${
                selectedChat?.id === msg.id
                  ? 'bg-purple-brand/10'
                  : 'hover:bg-surface-elevated/50'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                msg.unread ? 'bg-purple-brand' : 'bg-surface-elevated'
              }`}>
                <span className={`text-sm font-bold ${msg.unread ? 'text-white' : 'text-text-muted'}`}>
                  {msg.clientAvatar}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <span className={`text-sm font-semibold ${msg.unread ? 'text-text-primary' : 'text-text-secondary'}`}>
                    {msg.clientName}
                  </span>
                  <span className="text-[10px] text-text-muted shrink-0">{msg.time}</span>
                </div>
                <p className={`text-xs truncate ${msg.unread ? 'text-text-secondary font-medium' : 'text-text-muted'}`}>
                  {msg.lastMessage}
                </p>
              </div>
              {msg.unread && (
                <div className="w-2 h-2 rounded-full bg-purple-light shrink-0 mt-2" />
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Chat area */}
      {selectedChat ? (
        <div className="flex-1 flex flex-col">
          {/* Chat header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-brand/15 flex items-center justify-center">
                <span className="text-sm font-bold text-purple-light">{selectedChat.clientAvatar}</span>
              </div>
              <div>
                <p className="text-sm font-bold text-text-primary">{selectedChat.clientName}</p>
                <p className="text-xs text-text-muted">Booking {selectedChat.bookingId}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="w-9 h-9 rounded-lg bg-surface-elevated flex items-center justify-center hover:bg-surface-input transition-colors">
                <Phone size={16} className="text-text-secondary" />
              </button>
              <button className="w-9 h-9 rounded-lg bg-surface-elevated flex items-center justify-center hover:bg-surface-input transition-colors">
                <Video size={16} className="text-text-secondary" />
              </button>
              <button className="w-9 h-9 rounded-lg bg-surface-elevated flex items-center justify-center hover:bg-surface-input transition-colors">
                <MoreHorizontal size={16} className="text-text-secondary" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {chatMessages.map((msg, i) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`flex ${msg.sender === 'artist' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[60%] p-3.5 rounded-2xl ${
                  msg.sender === 'artist'
                    ? 'bg-purple-brand text-white rounded-br-md'
                    : 'bg-surface-card text-text-primary border border-white/5 rounded-bl-md'
                }`}>
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                  <p className={`text-[10px] mt-1.5 ${
                    msg.sender === 'artist' ? 'text-white/50' : 'text-text-muted'
                  }`}>{msg.time}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/5">
            <div className="flex items-center gap-3">
              <button className="w-9 h-9 rounded-lg bg-surface-elevated flex items-center justify-center hover:bg-surface-input transition-colors shrink-0">
                <Paperclip size={16} className="text-text-muted" />
              </button>
              <button className="w-9 h-9 rounded-lg bg-surface-elevated flex items-center justify-center hover:bg-surface-input transition-colors shrink-0">
                <Image size={16} className="text-text-muted" />
              </button>
              <div className="flex-1 flex items-center bg-surface-card rounded-xl px-4 py-3 border border-white/5 focus-within:border-purple-brand/40 transition-colors">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Type a message..."
                  className="bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none w-full"
                />
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-xl bg-purple-brand flex items-center justify-center hover:bg-purple-light transition-colors shrink-0"
              >
                <Send size={16} className="text-white" />
              </motion.button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-sm text-text-muted">Select a conversation</p>
        </div>
      )}
    </div>
  )
}
