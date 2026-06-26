const router = require('express').Router()
const auth = require('../middleware/auth')
const Transaction = require('../models/Transaction')

const getRange = (month) => {
  const [y, m] = month.split('-')
  return { start: new Date(y, m-1, 1), end: new Date(y, m, 1) }
}

// GET /api/analytics/summary?month=2025-10
router.get('/summary', auth, async (req, res) => {
  const { start, end } = getRange(req.query.month)
  const txns = await Transaction.find({ userId:req.user.id, date:{$gte:start,$lt:end} })
  const income = txns.filter(t=>t.type==='credit').reduce((s,t)=>s+t.amount,0)
  const spent  = txns.filter(t=>t.type==='debit').reduce((s,t)=>s+t.amount,0)
  res.json({ totalIncome:income, totalSpent:spent, totalSaved:income-spent })
})

// GET /api/analytics/by-category?month=2025-10
router.get('/by-category', auth, async (req, res) => {
  const { start, end } = getRange(req.query.month)
  const result = await Transaction.aggregate([
    { $match: { userId:req.user.id, date:{$gte:start,$lt:end}, type:'debit' } },
    { $group: { _id:'$category', total:{ $sum:'$amount' } } },
    { $sort: { total:-1 } }
  ])
  res.json(result.map(r => ({ category:r._id, total:r.total })))
})

// GET /api/analytics/trend?months=6
router.get('/trend', auth, async (req, res) => {
  const months = parseInt(req.query.months) || 6
  const result = []
  for (let i = months-1; i >= 0; i--) {
    const d = new Date(); d.setMonth(d.getMonth()-i)
    const y = d.getFullYear(), m = d.getMonth()
    const start = new Date(y,m,1), end = new Date(y,m+1,1)
    const txns = await Transaction.find({ userId:req.user.id, date:{$gte:start,$lt:end} })
    result.push({
      month: `${y}-${String(m+1).padStart(2,'0')}`,
      spent:  txns.filter(t=>t.type==='debit').reduce((s,t)=>s+t.amount,0),
      income: txns.filter(t=>t.type==='credit').reduce((s,t)=>s+t.amount,0)
    })
  }
  res.json(result)
})

module.exports = router