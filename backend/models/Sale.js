const mongoose = require('mongoose');

const salesSchema = new mongoose.Schema({
  produceName: {
    type: String,
    required: true,
    enum: ['beans', 'grain maize', 'cowpeas', 'groundnuts', 'rice', 'soybeans']
  },
  tonnage: {
    type: Number,
    required: true,
    min: 0
  },
  amountPaid: {
    type: Number,
    required: true,
    min: 0
  },
  buyerName: {
    type: String,
    required: true
  },
  salesAgentName: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  time: {
    type: String,
    required: true
  },
  buyerContact: {
    type: String,
    required: true,
    validate: {
      validator: function(v) {
        return /^\+?[\d\s-()]+$/.test(v);
      },
      message: 'Please enter a valid phone number'
    }
  },
  saleType: {
    type: String,
    required: true,
    enum: ['cash', 'credit']
  },
  receiptNumber: {
    type: String,
    unique: true,
    default: function() {
      return 'RCP-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
    }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Sale', salesSchema);