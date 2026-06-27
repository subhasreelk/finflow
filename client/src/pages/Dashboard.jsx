import { useState } from 'react'
import { useTransactions } from '../hooks/useTransactions'
import CSVUploader from '../components/CSVUploader'
import { useQueryClient } from '@tanstack/react-query'
import BottomNav from '../components/BottomNav'

// helper — get current month as "YYYY-MM"
const currentMonth = () => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
}

export default function Dashboard() {
  const [month, setMonth] = useState(currentMonth)
  const { data: txns = [], isLoading } = useTransactions(month)
  const qc = useQueryClient()

  // Compute totals from transactions
  const income = txns.filter(t => t.type === 'credit').reduce((s, t) => s + t.amount, 0)
  const spent  = txns.filter(t => t.type === 'debit').reduce((s, t) => s + t.amount, 0)
  const saved  = income - spent

  // Group by category for spending bars
  const byCategory = txns
    .filter(t => t.type === 'debit')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount
      return acc
    }, {})

  // FIX: guard against empty array → Math.max returns -Infinity
  const categoryValues = Object.values(byCategory)
  const maxSpend = categoryValues.length ? Math.max(...categoryValues) : 1

  return (
    <div className="min-h-screen bg-[#060606] text-white pb-24">

      {/* TOPBAR */}
      <div className="flex justify-between items-center px-5 pt-12 pb-3">
        <div className="font-display text-xl font-black">
          Fin<span className="text-green">Flow</span>.
        </div>
        <input
          type="month"
          value={month}
          onChange={e => setMonth(e.target.value)}
          className="bg-[#161616] border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white"
        />
      </div>

      <div className="px-5">

        {/* BALANCE CARD */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-5 mb-4">
          <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Total balance</p>
          <p className="font-display text-4xl font-black mb-4">₹{saved.toLocaleString()}</p>
          <div className="grid grid-cols-3 gap-2">
            {[['Income', income, 'text-green'], ['Spent', spent, 'text-red-400'], ['Saved', saved, 'text-green']]
              .map(([l, v, c]) => (
                <div key={l} className="bg-white/5 rounded-xl p-3">
                  <p className="text-white/40 text-xs mb-1">{l}</p>
                  <p className={`font-display text-sm font-bold ${c}`}>₹{v.toLocaleString()}</p>
                </div>
              ))}
          </div>
        </div>

        {/* CSV UPLOAD */}
        <div className="mb-4">
          <CSVUploader onSuccess={() => qc.invalidateQueries(['transactions'])} />
        </div>

        {/* SPENDING BARS */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-4 mb-4">
          <p className="font-display font-bold text-sm mb-3">Spending breakdown</p>
          {categoryValues.length === 0 ? (
            <p className="text-white/30 text-sm text-center py-3">
              No spending data yet — upload a bank CSV above
            </p>
          ) : (
            Object.entries(byCategory).map(([cat, amt]) => (
              <div key={cat} className="flex items-center gap-3 mb-2">
                <span className="text-xs text-white/40 w-20 truncate">{cat}</span>
                <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green rounded-full transition-all duration-500"
                    style={{ width: `${(amt / maxSpend) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-bold w-16 text-right">₹{amt.toLocaleString()}</span>
              </div>
            ))
          )}
        </div>

        {/* RECENT TRANSACTIONS */}
        <p className="font-display font-bold text-sm mb-3">Recent transactions</p>
        {isLoading ? (
          <p className="text-white/30 text-sm">Loading...</p>
        ) : txns.length === 0 ? (
          <p className="text-white/30 text-sm text-center py-6">
            No transactions for this month
          </p>
        ) : (
          txns.slice(0, 10).map(t => (
            <div
              key={t._id}
              className="bg-[#161616] border border-white/10 rounded-xl p-3 flex items-center gap-3 mb-2"
            >
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-sm truncate">
                  {t.description.slice(0, 28)}
                </p>
                <p className="text-white/30 text-xs mt-0.5">
                  {t.category} · {new Date(t.date).toLocaleDateString()}
                </p>
              </div>
              <p className={`font-display font-bold text-sm flex-shrink-0 ${t.type === 'credit' ? 'text-green' : 'text-red-400'}`}>
                {t.type === 'credit' ? '+' : '-'}₹{t.amount.toLocaleString()}
              </p>
            </div>
          ))
        )}

      </div>

      <BottomNav />
    </div>
  )
}