import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/axios'

const MONTH = '2025-10'
const CATS = ['Food','Transport','Shopping','Bills','Entertainment','Health']

export default function Budget() {
  const [form, setForm] = useState({ category:'Food', monthlyLimit:'' })
  const qc = useQueryClient()

  const { data: budgets = [] } = useQuery({
    queryKey: ['budgets', MONTH],
    queryFn: async () => (await api.get(`/budgets?month=${MONTH}`)).data
  })

  const addBudget = useMutation({
    mutationFn: () => api.post('/budgets', { ...form, month:MONTH }),
    onSuccess: () => qc.invalidateQueries(['budgets'])
  })

  return (
    <div className="min-h-screen bg-[#060606] text-white px-5 pt-12 pb-20">
      <h1 className="font-display text-3xl font-black mb-6">Budget Control</h1>

      {/* ADD BUDGET FORM */}
      <div className="bg-[#161616] border border-white/10 rounded-2xl p-4 mb-6">
        <p className="font-display font-bold text-sm mb-3">Set a budget</p>
        <select value={form.category}
          onChange={e => setForm({...form,category:e.target.value})}
          className="w-full bg-[#0e0e0e] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white mb-3">
          {CATS.map(c => <option key={c}>{c}</option>)}
        </select>
        <input type="number" placeholder="Monthly limit (₹)"
          value={form.monthlyLimit}
          onChange={e => setForm({...form,monthlyLimit:e.target.value})}
          className="w-full bg-[#0e0e0e] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white mb-3"
        />
        <button onClick={() => addBudget.mutate()}
          className="w-full bg-green text-black font-display font-bold py-3 rounded-xl text-sm">
          Save budget
        </button>
      </div>

      {/* BUDGET LIST */}
      {budgets.map(b => (
        <div key={b._id} className="bg-[#161616] border border-white/10 rounded-xl p-4 mb-3">
          <div className="flex justify-between mb-2">
            <p className="font-display font-bold text-sm">{b.category}</p>
            <p className={`font-display font-bold text-sm ${b.percentage>100?'text-red-400':'text-white'}`}>
              ₹{b.spent.toLocaleString()} / ₹{b.monthlyLimit.toLocaleString()}
            </p>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-2">
            <div className={`h-full rounded-full ${b.percentage>100?'bg-red-400':'bg-green'}`}
              style={{ width:`${Math.min(b.percentage,100)}%` }} />
          </div>
          <p className={`text-xs ${b.remaining<0?'text-red-400':'text-green'}`}>
            {b.remaining < 0 ? `₹${Math.abs(b.remaining).toLocaleString()} over` : `₹${b.remaining.toLocaleString()} remaining`}
          </p>
        </div>
      ))}
    </div>
  )
}