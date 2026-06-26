const router = require('express').Router()
const auth = require('../middleware/auth')
const Budget = require('../models/Budget')
const Transaction = require('../models/Transaction')

// POST /api/budgets — create or update a budget
router.post('/', auth, async (req, res) => {
  const { category, monthlyLimit, month } = req.body
  // upsert: update if exists, create if not
  const budget = await Budget.findOneAndUpdate(
    { userId:req.user.id, category, month },
    { monthlyLimit },
    { upsert: true, new: true }
  )
  res.json(budget)
})

// GET /api/budgets?month=2025-10
router.get('/', auth, async (req, res) => {
  const { month } = req.query
  const [y, m] = month.split('-')
  const start = new Date(y, m-1, 1)
  const end   = new Date(y, m, 1)

  const budgets = await Budget.find({ userId:req.user.id, month })

  // For each budget, calculate actual spend
  const result = await Promise.all(budgets.map(async b => {
    const txns = await Transaction.find({
      userId:req.user.id, category:b.category,
      type:'debit', date:{$gte:start,$lt:end}
    })
    const spent = txns.reduce((s,t) => s+t.amount, 0)
    return {
      ...b.toObject(),
      spent,
      remaining: b.monthlyLimit - spent,
      percentage: Math.round((spent/b.monthlyLimit)*100)
    }
  }))

  res.json(result)
})

module.exports = router