import { useState } from 'react'
import { useTransactions } from '../hooks/useTransactions'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/axios'
import BottomNav from '../components/BottomNav'

const CATS = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Groceries', 'ATM', 'Other']

// helper — get current month as "YYYY-MM"
const currentMonth = () => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
}

export default function Expenses() {
  const [month, setMonth] = useState(currentMonth)
  const { data: txns = [], isLoading } = useTransactions(month)
  const qc = useQueryClient()

  const updateCategory = useMutation({
    mutationFn: ({ id, category }) =>
      api.patch(`/transactions/${id}/category`, { category }),
    onSuccess: () => qc.invalidateQueries(['transactions']),
  })

  const expenses = txns.filter(t => t.type === 'debit')

  return (
    <div className="min-h-screen bg-[#060606] text-white px-5 pt-12 pb-24">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-2">
        <h1 className="font-display text-3xl font-black">Expenses</h1>
        <input
          type="month"
          value={month}
          onChange={e => setMonth(e.target.value)}
          className="bg-[#161616] border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white"
        />
      </div>
      <p className="text-white/40 text-sm mb-6">Track and categorise your spending</p>

      {isLoading ? (
        <p className="text-white/30 text-sm">Loading expenses...</p>
      ) : expenses.length === 0 ? (
        <p className="text-white/30 text-sm text-center py-10">
          No expenses found for this month
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {expenses.map(t => (
            <div
              key={t._id}
              className="bg-[#161616] border border-white/10 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="font-display font-bold text-sm truncate">{t.description}</p>
                <p className="text-white/40 text-xs mt-0.5">
                  {new Date(t.date).toLocaleDateString()}
                </p>
              </div>

              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="font-display font-bold text-red-400 text-base">
                  -₹{t.amount.toLocaleString()}
                </span>
                <select
                  value={t.category}
                  onChange={e => updateCategory.mutate({ id: t._id, category: e.target.value })}
                  className="bg-[#0e0e0e] border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white outline-none focus:border-green"
                >
                  {CATS.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      <BottomNav />
    </div>
  )
}