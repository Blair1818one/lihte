const mongoose = require('mongoose');

const stockSchema = new mongoose.Schema({
  produceName: {
    type: String,
    required: true,
    enum: ['beans', 'grain maize', 'cowpeas', 'groundnuts', 'rice', 'soybeans'],
    unique: true
  },
  currentStock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  minimumStock: {
    type: Number,
    required: true,
    min: 0,
    default: 5 // Default minimum stock level
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Method to update stock after procurement
stockSchema.methods.addStock = function(tonnage) {
  this.currentStock += tonnage;
  this.lastUpdated = new Date();
  return this.save();
};

// Method to update stock after sale
stockSchema.methods.removeStock = function(tonnage) {
  if (this.currentStock >= tonnage) {
    this.currentStock -= tonnage;
    this.lastUpdated = new Date();
    return this.save();
  } else {
    throw new Error('Insufficient stock');
  }
};

module.exports = mongoose.model('Stock', stockSchema);