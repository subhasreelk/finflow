const router = require('express').Router()
const auth = require('../middleware/auth')
const Transaction = require('../models/Transaction')

// FIX: guard against undefined month before calling split()
const getRange = (month) => {
  if (!month) throw new Error('month query param is required (e.g. ?month=2025-10)')
  const parts = month.split('-')
  if (parts.length !== 2) throw new Error('month must be in format YYYY-MM')
  const [y, m] = parts
  return {
    start: new Date(y, m - 1, 1),
    end:   new Date(y, m, 1),
  }
}

// GET /api/analytics/summary?month=2025-10
router.get('/summary', auth, async (req, res) => {
  try {
    const { start, end } = getRange(req.query.month)
    const txns = await Transaction.find({
      userId: req.user.id,
      date: { $gte: start, $lt: end },
    })
    const income = txns.filter(t => t.type === 'credit').reduce((s, t) => s + t.amount, 0)
    const spent  = txns.filter(t => t.type === 'debit').reduce((s, t) => s + t.amount, 0)
    res.json({ totalIncome: income, totalSpent: spent, totalSaved: income - spent })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// GET /api/analytics/by-category?month=2025-10
router.get('/by-category', auth, async (req, res) => {
  try {
    const { start, end } = getRange(req.query.month)

    // Use userId as ObjectId for $match to work correctly with aggregation
    const mongoose = require('mongoose')
    const result = await Transaction.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(req.user.id),
          date: { $gte: start, $lt: end },
          type: 'debit',
        }
      },
      { $group: { _id: '$category', total: { $sum: '$amount' } } },
      { $sort: { total: -1 } },
    ])

    res.json(result.map(r => ({ category: r._id, total: r.total })))
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// GET /api/analytics/trend?months=6
router.get('/trend', auth, async (req, res) => {
  try {
    const months = parseInt(req.query.months) || 6
    const result = []

    for (let i = months - 1; i >= 0; i--) {
      const d = new Date()
      d.setDate(1)
      d.setMonth(d.getMonth() - i)
      const y = d.getFullYear()
      const m = d.getMonth()
      const start = new Date(y, m, 1)
      const end   = new Date(y, m + 1, 1)

      const txns = await Transaction.find({
        userId: req.user.id,
        date: { $gte: start, $lt: end },
      })

      result.push({
        month:  `${y}-${String(m + 1).padStart(2, '0')}`,
        spent:  txns.filter(t => t.type === 'debit').reduce((s, t) => s + t.amount, 0),
        income: txns.filter(t => t.type === 'credit').reduce((s, t) => s + t.amount, 0),
      })
    }

    res.json(result)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router