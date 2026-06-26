const mongoose = require('mongoose')

const txnSchema = new mongoose.Schema({
  userId:         { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date:           { type: Date, required: true },
  description:    { type: String, required: true },
  amount:         { type: Number, required: true },
  type:           { type: String, enum: ['debit', 'credit'] },
  category:       { type: String, default: 'Other' },
  categorySource: { type: String, enum: ['auto', 'manual'], default: 'auto' },
  uploadBatchId:  { type: String },
}, { timestamps: true })

module.exports = mongoose.model('Transaction', txnSchema)