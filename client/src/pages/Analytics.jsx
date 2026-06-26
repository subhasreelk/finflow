import { useQuery } from '@tanstack/react-query'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import api from '../api/axios'

const COLORS = ['#4ade80','#f87171','#c084fc','#60a5fa','#fbbf24','#34d399']
const MONTH = '2025-10'

export default function Analytics() {
  const { data: summary } = useQuery({
    queryKey: ['summary'],
    queryFn: async () => (await api.get(`/analytics/summary?month=${MONTH}`)).data
  })
  const { data: byCategory = [] } = useQuery({
    queryKey: ['byCategory'],
    queryFn: async () => (await api.get(`/analytics/by-category?month=${MONTH}`)).data
  })
  const { data: trend = [] } = useQuery({
    queryKey: ['trend'],
    queryFn: async () => (await api.get('/analytics/trend?months=6')).data
  })

  return (
    <div className="min-h-screen bg-[#060606] text-white px-5 pt-12 pb-20">
      <p className="text-green text-xs tracking-widest uppercase mb-1">Understand your money</p>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-display text-3xl font-black">Analytics</h1>
        <button onClick={downloadPDF}
          className="bg-green text-black font-display font-bold px-4 py-2 rounded-xl text-xs">
          Download PDF
        </button>
      </div>

      {/* STAT TILES */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-[#161616] border border-white/10 rounded-xl p-4">
          <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Total spent</p>
          <p className="font-display text-2xl font-black text-red-400">₹{summary?.totalSpent?.toLocaleString()}</p>
        </div>
        <div className="bg-[#161616] border border-white/10 rounded-xl p-4">
          <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Total saved</p>
          <p className="font-display text-2xl font-black text-green">₹{summary?.totalSaved?.toLocaleString()}</p>
        </div>
      </div>

      {/* DONUT CHART */}
      <div className="bg-[#161616] border border-white/10 rounded-2xl p-4 mb-4">
        <p className="font-display font-bold text-sm mb-4">Category split</p>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={byCategory} dataKey="total" nameKey="category"
              cx="50%" cy="50%" innerRadius={55} outerRadius={80}>
              {byCategory.map((_,i) => <Cell key={i} fill={COLORS[i%COLORS.length]} />)}
            </Pie>
            <Tooltip formatter={(v) => `₹${v.toLocaleString()}`} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* BAR CHART — 6 month trend */}
      <div className="bg-[#161616] border border-white/10 rounded-2xl p-4">
        <p className="font-display font-bold text-sm mb-4">6-month trend</p>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={trend}>
            <XAxis dataKey="month" stroke="#ffffff30" tick={{ fontSize:10, fill:'#ffffff50' }} />
            <YAxis stroke="#ffffff30" tick={{ fontSize:10, fill:'#ffffff50' }} />
            <Tooltip formatter={(v) => `₹${v.toLocaleString()}`} />
            <Bar dataKey="spent" fill="#4ade80" radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

const downloadPDF = async () => {
  const res = await api.get(`/reports/pdf?month=${MONTH}`, { responseType:'blob' })
  const url = URL.createObjectURL(res.data)
  const a = document.createElement('a')
  a.href = url
  a.download = `finflow-${MONTH}.pdf`
  a.click()
}