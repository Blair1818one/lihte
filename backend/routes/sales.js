const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Sale = require('../models/Sale');
const Stock = require('../models/Stock');

// GET all sales
router.get('/', async (req, res) => {
  try {
    // Try to fetch from database first
    if (mongoose.connection.readyState === 1) {
      const sales = await Sale.find().sort({ date: -1 });
      res.json(sales);
    } else {
      // Provide mock data if database is not connected
      const mockSales = [
        {
          _id: '1',
          produceName: 'Maize',
          tonnage: 50,
          amountPaid: 25000,
          pricePerTonne: 500,
          date: new Date('2024-01-15'),
          customerName: 'ABC Foods Ltd',
          paymentMethod: 'Cash'
        },
        {
          _id: '2',
          produceName: 'Beans',
          tonnage: 30,
          amountPaid: 18000,
          pricePerTonne: 600,
          date: new Date('2024-01-16'),
          customerName: 'Green Grocers',
          paymentMethod: 'Bank Transfer'
        },
        {
          _id: '3',
          produceName: 'Rice',
          tonnage: 25,
          amountPaid: 20000,
          pricePerTonne: 800,
          date: new Date('2024-01-17'),
          customerName: 'Rice Traders Inc',
          paymentMethod: 'Cash'
        }
      ];
      res.json(mockSales);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST new sale
router.post('/', async (req, res) => {
  try {
    const sale = new Sale(req.body);
    
    // Validate the data
    if (!sale.produceName || !sale.tonnage || !sale.amountPaid) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Check stock availability
    const stock = await Stock.findOne({ produceName: sale.produceName });
    if (!stock || stock.currentStock < sale.tonnage) {
      return res.status(400).json({ message: 'Insufficient stock' });
    }

    // Save sale
    const savedSale = await sale.save();
    
    // Update stock
    await stock.removeStock(sale.tonnage);
    
    res.status(201).json(savedSale);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET sale by ID
router.get('/:id', async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id);
    if (!sale) {
      return res.status(404).json({ message: 'Sale not found' });
    }
    res.json(sale);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE sale
router.put('/:id', async (req, res) => {
  try {
    const sale = await Sale.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!sale) {
      return res.status(404).json({ message: 'Sale not found' });
    }
    res.json(sale);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE sale
router.delete('/:id', async (req, res) => {
  try {
    const sale = await Sale.findByIdAndDelete(req.params.id);
    if (!sale) {
      return res.status(404).json({ message: 'Sale not found' });
    }
    res.json({ message: 'Sale deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;