import { useState } from 'react'
import { useTransactions } from '../hooks/useTransactions'
import CSVUploader from '../components/CSVUploader'
import { useQueryClient } from '@tanstack/react-query'
import BottomNav from '../components/BottomNav'

const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
]

const today = () => {
  const d = new Date()
  return { year: d.getFullYear(), month: d.getMonth() }
}

const toApiMonth = ({ year, month }) =>
  `${year}-${String(month + 1).padStart(2, '0')}`

export default function Dashboard() {
  const [sel, setSel] = useState(today)
  const [showPicker, setShowPicker] = useState(false)

  const apiMonth = toApiMonth(sel)
  const { data: txns = [], isLoading } = useTransactions(apiMonth)
  const qc = useQueryClient()

  const income = txns.filter(t => t.type === 'credit').reduce((s, t) => s + t.amount, 0)
  const spent  = txns.filter(t => t.type === 'debit').reduce((s, t) => s + t.amount, 0)
  const saved  = income - spent

  const byCategory = txns
    .filter(t => t.type === 'debit')
    .reduce((acc, t) => { acc[t.category] = (acc[t.category] || 0) + t.amount; return acc }, {})
  const categoryValues = Object.values(byCategory)
  const maxSpend = categoryValues.length ? Math.max(...categoryValues) : 1

  const prevMonth = () => setSel(s =>
    s.month === 0 ? { year: s.year - 1, month: 11 } : { ...s, month: s.month - 1 }
  )
  const nextMonth = () => setSel(s => {
    const now = today()
    if (s.year === now.year && s.month === now.month) return s
    return s.month === 11 ? { year: s.year + 1, month: 0 } : { ...s, month: s.month + 1 }
  })

  const isCurrentMonth = sel.year === today().year && sel.month === today().month

  return (
    <div className="min-h-screen bg-[#060606] text-white pb-24">

      {/* TOPBAR */}
      <div className="flex justify-between items-center px-5 pt-12 pb-3">
        <div className="font-display text-xl font-black">
          Fin<span className="text-green">Flow</span>.
        </div>

        {/* Month navigator */}
        <div className="flex items-center gap-1 bg-[#161616] border border-white/10 rounded-xl px-2 py-1.5">
          <button
            onClick={prevMonth}
            className="text-white/40 hover:text-white text-base px-1 transition-colors leading-none"
            aria-label="Previous month"
          >‹</button>
          <span
            className="font-display font-bold text-xs text-white min-w-[90px] text-center cursor-pointer select-none"
            onClick={() => setShowPicker(p => !p)}
          >
            {MONTHS[sel.month]} {sel.year}
          </span>
          <button
            onClick={nextMonth}
            disabled={isCurrentMonth}
            className="text-white/40 hover:text-white disabled:opacity-20 text-base px-1 transition-colors leading-none"
            aria-label="Next month"
          >›</button>
        </div>
      </div>

      {/* Month grid picker */}
      {showPicker && (
        <div className="mx-5 mb-3 bg-[#161616] border border-white/10 rounded-xl p-4 grid grid-cols-4 gap-2">
          {MONTHS.map((m, i) => (
            <button
              key={m}
              onClick={() => { setSel(s => ({ ...s, month: i })); setShowPicker(false) }}
              className={`text-xs py-2 px-1 rounded-lg transition-colors ${
                i === sel.month
                  ? 'bg-green text-black font-bold'
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}
            >
              {m.slice(0, 3)}
            </button>
          ))}
          <div className="col-span-4 border-t border-white/10 mt-2 pt-3 flex items-center justify-between">
            <button
              onClick={() => setSel(s => ({ ...s, year: s.year - 1 }))}
              className="text-white/40 hover:text-white text-sm px-2 transition-colors"
            >‹ {sel.year - 1}</button>
            <span className="font-display font-bold text-sm text-white">{sel.year}</span>
            <button
              onClick={() => setSel(s => ({ ...s, year: s.year + 1 }))}
              disabled={sel.year >= today().year}
              className="text-white/40 hover:text-white disabled:opacity-20 text-sm px-2 transition-colors"
            >{sel.year + 1} ›</button>
          </div>
        </div>
      )}

      <div className="px-5">

        {/* BALANCE CARD */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-5 mb-4">
          <p className="text-white/40 text-xs uppercase tracking-widest mb-1">
            {MONTHS[sel.month]} {sel.year}
          </p>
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
                <span className="text-xs text-white/40 w-24 truncate">{cat}</span>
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
            No transactions for {MONTHS[sel.month]} {sel.year}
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
                  {t.category} · {new Date(t.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                </p>
              </div>
              <p className={`font-display font-bold text-sm flex-shrink-0 ${t.type === 'credit' ? 'text-green' : 'text-red-400'}`}>
                {t.type === 'credit' ? '+' : '−'}₹{t.amount.toLocaleString()}
              </p>
            </div>
          ))
        )}

      </div>

      <BottomNav />
    </div>
  )
}