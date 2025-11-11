const mongoose = require('mongoose');

const procurementSchema = new mongoose.Schema({
  produceName: {
    type: String,
    required: true,
    enum: ['beans', 'grain maize', 'cowpeas', 'groundnuts', 'rice', 'soybeans']
  },
  produceType: {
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
  tonnage: {
    type: Number,
    required: true,
    min: 1 // Minimum 1 ton per transaction
  },
  cost: {
    type: Number,
    required: true,
    min: 0
  },
  dealerName: {
    type: String,
    required: true
  },
  branch: {
    type: String,
    required: true,
    enum: ['Maganjo', 'Matugga']
  },
  contact: {
    type: String,
    required: true,
    validate: {
      validator: function(v) {
        return /^\+?[\d\s-()]+$/.test(v);
      },
      message: 'Please enter a valid phone number'
    }
  },
  sellingPrice: {
    type: Number,
    required: true,
    min: 0
  },
  dealerType: {
    type: String,
    required: true,
    enum: ['individual', 'company', 'own_farm']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Procurement', procurementSchema);