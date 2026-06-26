const router = require('express').Router()
const PDFDocument = require('pdfkit')
const auth = require('../middleware/auth')
const Transaction = require('../models/Transaction')

// GET /api/reports/pdf?month=2025-10
router.get('/pdf', auth, async (req, res) => {
  const { month } = req.query
  const [y, m] = month.split('-')
  const start = new Date(y, m-1, 1)
  const end   = new Date(y, m, 1)

  const txns = await Transaction.find({
    userId:req.user.id, date:{$gte:start,$lt:end}
  })

  const income = txns.filter(t=>t.type==='credit').reduce((s,t)=>s+t.amount,0)
  const spent  = txns.filter(t=>t.type==='debit').reduce((s,t)=>s+t.amount,0)

  // Group by category
  const byCat = txns.reduce((acc,t) => {
    if(t.type==='debit') acc[t.category] = (acc[t.category]||0) + t.amount
    return acc
  }, {})

  // Build PDF
  const doc = new PDFDocument({ margin:50 })
  res.setHeader('Content-Type', 'application/pdf')
  res.setHeader('Content-Disposition', `attachment; filename=finflow-${month}.pdf`)
  doc.pipe(res)

  doc.fontSize(22).font('Helvetica-Bold').text('FinFlow Report', 50, 50)
  doc.fontSize(12).font('Helvetica').text(`Month: ${month}`, 50, 80)
  doc.moveDown()

  doc.font('Helvetica-Bold').text('Summary')
  doc.font('Helvetica')
    .text(`Income:  ₹${income.toLocaleString()}`)
    .text(`Spent:   ₹${spent.toLocaleString()}`)
    .text(`Saved:   ₹${(income-spent).toLocaleString()}`)

  doc.moveDown().font('Helvetica-Bold').text('Spending by category')
  Object.entries(byCat).forEach(([cat, amt]) => {
    doc.font('Helvetica').text(`${cat}: ₹${amt.toLocaleString()}`)
  })

  doc.moveDown().font('Helvetica-Bold').text('All transactions')
  doc.font('Helvetica').fontSize(9)
  txns.forEach(t => {
    doc.text(`${new Date(t.date).toLocaleDateString()}  ${t.description.slice(0,30)}  ${t.category}  ₹${t.amount}`)
  })

  doc.end()
})

module.exports = router