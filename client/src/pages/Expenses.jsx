import { useState } from 'react'
import { useTransactions } from '../hooks/useTransactions'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/axios'

const CATS = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Others']

export default function Expenses() {
  const [month, setMonth] = useState('2025-10')
  const { data: txns = [], isLoading } = useTransactions(month)
  const qc = useQueryClient()

  const updateCategory = useMutation({
    mutationFn: ({ id, category }) => api.patch(`/transactions/${id}/category`, { category }),
    onSuccess: () => qc.invalidateQueries(['transactions'])
  })

  const expenses = txns.filter(t => t.type === 'debit')

  return (
    <div className="min-h-screen bg-[#060606] text-white px-5 pt-12 pb-20">
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-display text-3xl font-black">Expenses</h1>
        <input type="month" value={month}
          onChange={e => setMonth(e.target.value)}
          className="bg-[#161616] border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white"
        />
      </div>

      <p className="text-white/40 text-sm mb-6">Track and categorize your spending</p>

      {isLoading ? (
        <p className="text-white/30 text-sm">Loading expenses...</p>
      ) : expenses.length === 0 ? (
        <p className="text-white/30 text-sm">No expenses found for this month.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {expenses.map(t => (
            <div key={t._id} className="bg-[#161616] border border-white/10 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="font-display font-bold text-base mb-1">{t.description}</p>
                <p className="text-white/40 text-xs">{new Date(t.date).toLocaleDateString()}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-display font-bold text-red-400 text-lg">
                  -₹{t.amount.toLocaleString()}
                </span>
                <select
                  value={t.category}
                  onChange={e => updateCategory.mutate({ id: t._id, category: e.target.value })}
                  className="bg-[#0e0e0e] border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white outline-none focus:border-green"
                >
                  {CATS.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
