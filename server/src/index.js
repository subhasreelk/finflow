const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config()

const app = express()

app.use(cors({ origin: process.env.CLIENT_URL }))
app.use(express.json())

// Database connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.log('❌ DB error:', err))

// Health check route
app.get('/', (req, res) => {
  res.json({ message: 'FinFlow API running 🚀' })
})

// Routes go here later
app.use('/api/auth', require('./routes/auth'))
app.use('/api/transactions', require('./routes/transactions'))
app.use('/api/budgets', require('./routes/budgets'))
app.use('/api/analytics', require('./routes/analytics'))
app.use('/api/reports', require('./routes/reports'))


app.listen(process.env.PORT, () => {
  console.log(`🚀 Server on port ${process.env.PORT}`)
})