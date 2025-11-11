const mongoose = require('mongoose');

const creditSaleSchema = new mongoose.Schema({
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
  amountDue: {
    type: Number,
    required: true,
    min: 0
  },
  buyerName: {
    type: String,
    required: true
  },
  buyerNationalId: {
    type: String,
    required: true,
    validate: {
      validator: function(v) {
        return /^[A-Z0-9]{8,14}$/.test(v);
      },
      message: 'Please enter a valid national ID'
    }
  },
  buyerLocation: {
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
  dueDate: {
    type: Date,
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
  status: {
    type: String,
    required: true,
    enum: ['pending', 'paid', 'overdue'],
    default: 'pending'
  },
  paymentDate: {
    type: Date
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('CreditSale', creditSaleSchema);