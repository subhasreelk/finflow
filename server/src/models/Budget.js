const mongoose = require('mongoose')

const budgetSchema = new mongoose.Schema({
  userId:       { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  category:     { type: String, required: true },
  monthlyLimit: { type: Number, required: true },
  month:        { type: String, required: true }, // "2025-10"
}, { timestamps: true })

module.exports = mongoose.model('Budget', budgetSchema)