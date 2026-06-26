const router = require('express').Router()
const multer = require('multer')
const Papa = require('papaparse')
const fs = require('fs')
const crypto = require('crypto')
const auth = require('../middleware/auth')
const Transaction = require('../models/Transaction')
const { categorise } = require('../config/categories')

// Multer — save uploaded files to uploads/ folder
const upload = multer({ dest: 'src/uploads/' })

// POST /api/transactions/upload
router.post('/upload', auth, upload.single('file'), async (req, res) => {
  try {
    // Read the uploaded file
    const fileContent = fs.readFileSync(req.file.path, 'utf8')

    // Parse CSV — skip empty lines
    const { data } = Papa.parse(fileContent, {
      header: true,
      skipEmptyLines: true
    })

    // Find header row (skip bank metadata rows at top)
    const headerKeywords = ['date','narration','description','amount','balance']
    const rows = data.filter(row => {
      const vals = Object.values(row).map(v => String(v).toLowerCase())
      return !headerKeywords.some(k => vals.some(v => v.includes(k)))
    })

    const saved = []
    const batchId = crypto.randomUUID()

    for (const row of rows) {
      // Get the right column names (different per bank)
      const keys = Object.keys(row)
      const dateKey = keys.find(k => k.toLowerCase().includes('date'))
      const descKey = keys.find(k => ['narration','description','details'].some(d => k.toLowerCase().includes(d)))
      const drKey   = keys.find(k => ['withdrawal','debit'].some(d => k.toLowerCase().includes(d)))
      const crKey   = keys.find(k => ['deposit','credit'].some(d => k.toLowerCase().includes(d)))

      if (!dateKey || !descKey) continue

      const date = new Date(row[dateKey])
      if (isNaN(date)) continue // skip rows with invalid dates

      const debit  = parseFloat((row[drKey] || '').replace(/,/g, '')) || 0
      const credit = parseFloat((row[crKey] || '').replace(/,/g, '')) || 0
      const amount = debit || credit
      if (!amount) continue

      const description = String(row[descKey]).trim()

      // Deduplication hash
      const hash = crypto.createHash('sha256')
        .update(`${req.user.id}${date}${description}${amount}`)
        .digest('hex')

      const exists = await Transaction.findOne({ uploadBatchId: hash })
      if (exists) continue

      const txn = await Transaction.create({
        userId: req.user.id,
        date, description, amount,
        type: debit > 0 ? 'debit' : 'credit',
        category: categorise(description),
        uploadBatchId: hash
      })
      saved.push(txn)
    }

    // Delete the temp file
    fs.unlinkSync(req.file.path)

    res.json({ imported: saved.length, transactions: saved })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// GET /api/transactions?month=2025-10
router.get('/', auth, async (req, res) => {
  const { month } = req.query
  const [y, m] = month.split('-')
  const start = new Date(y, m-1, 1)
  const end   = new Date(y, m, 1)
  const txns = await Transaction.find({
    userId: req.user.id, date: { $gte: start, $lt: end }
  }).sort({ date: -1 })
  res.json(txns)
})

// PATCH /api/transactions/:id/category — manual correction
router.patch('/:id/category', auth, async (req, res) => {
  const txn = await Transaction.findByIdAndUpdate(
    req.params.id,
    { category: req.body.category, categorySource: 'manual' },
    { new: true }
  )
  res.json(txn)
})

module.exports = router