import { motion } from 'framer-motion'
import {
  DollarSign, TrendingUp, ArrowDownRight, ArrowUpRight,
  Download, Clock, ChevronRight
} from 'lucide-react'
import { earningsData, dashboardBookings } from '../../data/dashboard'

const transactions = dashboardBookings
  .filter(b => b.status === 'completed' || b.status === 'confirmed')
  .map(b => ({
    id: b.id,
    description: `${b.showName} — ${b.clientName}`,
    date: b.date,
    amount: b.payout,
    status: b.status === 'completed' ? 'paid' : 'upcoming',
  }))

export default function Earnings() {
  const maxEarning = Math.max(...earningsData.monthlyData.map(d => d.earnings))

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1 className="text-2xl font-display font-bold text-text-primary">Earnings</h1>
          <p className="text-sm text-text-muted mt-1">Track your revenue and payouts</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-surface-card rounded-xl border border-white/5 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-surface-elevated transition-all">
          <Download size={16} />
          Export CSV
        </button>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Earnings', value: `£${earningsData.totalEarnings.toLocaleString()}`, icon: DollarSign, change: '+18% vs last quarter' },
          { label: 'This Month', value: `£${earningsData.thisMonth.toLocaleString()}`, icon: TrendingUp, change: '+30% vs last month' },
          { label: 'Pending Payout', value: `£${earningsData.pending.toLocaleString()}`, icon: Clock, change: 'Next payout: Mar 20' },
          { label: 'Average per Booking', value: '£465', icon: ArrowUpRight, change: '+8% vs average' },
        ].map((stat, i) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-5 bg-surface-card rounded-2xl border border-white/5"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-brand/15 flex items-center justify-center mb-3">
                <Icon size={20} className="text-purple-light" />
              </div>
              <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
              <p className="text-xs text-text-muted mt-1">{stat.label}</p>
              <p className="text-xs text-accent-green mt-2">{stat.change}</p>
            </motion.div>
          )
        })}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-2 p-6 bg-surface-card rounded-2xl border border-white/5"
        >
          <h2 className="text-base font-bold text-text-primary mb-6">Revenue Over Time</h2>
          <div className="flex items-end gap-4 h-[240px]">
            {earningsData.monthlyData.map((d, i) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-xs text-text-muted font-medium">£{d.earnings}</span>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(d.earnings / maxEarning) * 100}%` }}
                  transition={{ delay: 0.4 + i * 0.08, duration: 0.6, ease: 'easeOut' }}
                  className={`w-full rounded-xl ${
                    i === earningsData.monthlyData.length - 1
                      ? 'bg-gradient-to-t from-purple-brand to-purple-light shadow-lg shadow-purple-brand/25'
                      : 'bg-surface-elevated hover:bg-purple-brand/30'
                  } transition-colors min-h-[4px]`}
                />
                <span className="text-xs text-text-muted">{d.month}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="col-span-1 p-6 bg-surface-card rounded-2xl border border-white/5"
        >
          <h2 className="text-base font-bold text-text-primary mb-5">By Show Type</h2>
          <div className="space-y-4">
            {[
              { name: 'Intimate Jazz Set', amount: 1260, pct: 30, color: 'bg-purple-light' },
              { name: 'Full Jazz Experience', amount: 2100, pct: 50, color: 'bg-purple-brand' },
              { name: 'Cocktail Hour', amount: 855, pct: 20, color: 'bg-purple-dark' },
            ].map((item) => (
              <div key={item.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm text-text-secondary">{item.name}</span>
                  <span className="text-sm font-bold text-text-primary">£{item.amount}</span>
                </div>
                <div className="w-full h-2 bg-surface-elevated rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.pct}%` }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className={`h-full rounded-full ${item.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Transactions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 bg-surface-card rounded-2xl border border-white/5 overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-white/5">
          <h2 className="text-base font-bold text-text-primary">Transaction History</h2>
        </div>
        {transactions.map((tx, i) => (
          <div
            key={tx.id}
            className="flex items-center gap-4 px-6 py-4 border-b border-white/5 last:border-0 hover:bg-surface-elevated/30 transition-colors"
          >
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
              tx.status === 'paid' ? 'bg-accent-green/15' : 'bg-accent-gold/15'
            }`}>
              {tx.status === 'paid'
                ? <ArrowDownRight size={16} className="text-accent-green" />
                : <Clock size={16} className="text-accent-gold" />
              }
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">{tx.description}</p>
              <p className="text-xs text-text-muted">
                {new Date(tx.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-text-primary">£{tx.amount}</p>
              <p className={`text-[10px] font-medium ${tx.status === 'paid' ? 'text-accent-green' : 'text-accent-gold'}`}>
                {tx.status === 'paid' ? 'Paid' : 'Upcoming'}
              </p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
