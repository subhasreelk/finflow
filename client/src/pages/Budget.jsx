import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/axios'
import BottomNav from '../components/BottomNav'

const CATS = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Groceries', 'ATM']

// helper — get current month as "YYYY-MM"
const currentMonth = () => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
}

export default function Budget() {
  // FIX: month is now dynamic state, not hardcoded '2025-10'
  const [month, setMonth] = useState(currentMonth)
  const [form, setForm] = useState({ category: 'Food', monthlyLimit: '' })
  const qc = useQueryClient()

  const { data: budgets = [], isLoading } = useQuery({
    queryKey: ['budgets', month],
    queryFn: async () => (await api.get(`/budgets?month=${month}`)).data,
    enabled: !!month,
  })

  const addBudget = useMutation({
    mutationFn: () => api.post('/budgets', {
      category: form.category,
      monthlyLimit: Number(form.monthlyLimit),
      month,
    }),
    onSuccess: () => {
      qc.invalidateQueries(['budgets', month])
      setForm(f => ({ ...f, monthlyLimit: '' }))
    },
  })

  return (
    <div className="min-h-screen bg-[#060606] text-white px-5 pt-12 pb-24">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-display text-3xl font-black">Budget Control</h1>
        <input
          type="month"
          value={month}
          onChange={e => setMonth(e.target.value)}
          className="bg-[#161616] border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white"
        />
      </div>

      {/* ADD BUDGET FORM */}
      <div className="bg-[#161616] border border-white/10 rounded-2xl p-4 mb-6">
        <p className="font-display font-bold text-sm mb-3">Set a budget</p>

        <select
          value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
          className="w-full bg-[#0e0e0e] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white mb-3 outline-none focus:border-green"
        >
          {CATS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <input
          type="number"
          placeholder="Monthly limit (₹)"
          value={form.monthlyLimit}
          onChange={e => setForm({ ...form, monthlyLimit: e.target.value })}
          className="w-full bg-[#0e0e0e] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white mb-3 outline-none focus:border-green"
        />

        <button
          onClick={() => {
            if (!form.monthlyLimit || Number(form.monthlyLimit) <= 0) {
              alert('Please enter a valid limit')
              return
            }
            addBudget.mutate()
          }}
          disabled={addBudget.isPending}
          className="w-full bg-green text-black font-display font-bold py-3 rounded-xl text-sm disabled:opacity-50"
        >
          {addBudget.isPending ? 'Saving...' : 'Save budget'}
        </button>
      </div>

      {/* BUDGET LIST */}
      {isLoading ? (
        <p className="text-white/30 text-sm text-center py-6">Loading budgets...</p>
      ) : budgets.length === 0 ? (
        <p className="text-white/30 text-sm text-center py-6">
          No budgets set for this month yet
        </p>
      ) : (
        budgets.map(b => (
          <div key={b._id} className="bg-[#161616] border border-white/10 rounded-xl p-4 mb-3">
            <div className="flex justify-between mb-2">
              <p className="font-display font-bold text-sm">{b.category}</p>
              <p className={`font-display font-bold text-sm ${b.percentage > 100 ? 'text-red-400' : 'text-white'}`}>
                ₹{b.spent.toLocaleString()} / ₹{b.monthlyLimit.toLocaleString()}
              </p>
            </div>

            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-2">
              <div
                className={`h-full rounded-full transition-all duration-500 ${b.percentage > 100 ? 'bg-red-400' : 'bg-green'}`}
                style={{ width: `${Math.min(b.percentage, 100)}%` }}
              />
            </div>

            <div className="flex justify-between">
              <p className={`text-xs font-medium ${b.remaining < 0 ? 'text-red-400' : 'text-green'}`}>
                {b.remaining < 0
                  ? `₹${Math.abs(b.remaining).toLocaleString()} over budget`
                  : `₹${b.remaining.toLocaleString()} remaining`}
              </p>
              <p className="text-xs text-white/30">{b.percentage}%</p>
            </div>
          </div>
        ))
      )}

      <BottomNav />
    </div>
  )
}