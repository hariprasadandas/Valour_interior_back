const mongoose = require('mongoose')

const quoteSchema = new mongoose.Schema(
  {
    quotationNumber: { type: String, required: true, unique: true },
    customer: {
      name: { type: String, required: true },
      email: String,
      phone: String,
      address: String,
      city: String,
      state: String,
      pincode: String,
      gstin: String,
    },
    projectName: String,
    amount: { type: Number, required: true },
    items: [
      {
        category: { type: String, default: '' },
        description: { type: String, required: true },
        quantity: { type: Number, required: true },
        unitPrice: { type: Number, required: true },
      },
    ],
    status: {
      type: String,
      enum: ['Created', 'Sent', 'Delivered'],
      default: 'Created',
    },
    quotationDate: { type: Date, default: Date.now },
    deliveredOn: { type: Date, default: null },
    validityDays: Number,
    taxRate: Number,
    notes: String,
  },
  { timestamps: true },
)

const Quote = mongoose.models.Quote || mongoose.model('Quote', quoteSchema)

module.exports = Quote
