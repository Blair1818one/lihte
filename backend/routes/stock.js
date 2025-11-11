const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Stock = require('../models/Stock');

// GET all stock
router.get('/', async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const stocks = await Stock.find().sort({ produceName: 1 });
      res.json(stocks);
    } else {
      // Mock stock data
      const mockStocks = [
        {
          _id: '1',
          produceName: 'Maize',
          currentStock: 500,
          minimumStock: 100,
          lastUpdated: new Date()
        },
        {
          _id: '2',
          produceName: 'Beans',
          currentStock: 200,
          minimumStock: 50,
          lastUpdated: new Date()
        },
        {
          _id: '3',
          produceName: 'Rice',
          currentStock: 150,
          minimumStock: 75,
          lastUpdated: new Date()
        }
      ];
      res.json(mockStocks);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET stock by produce name
router.get('/:produceName', async (req, res) => {
  try {
    const stock = await Stock.findOne({ produceName: req.params.produceName });
    if (!stock) {
      return res.status(404).json({ message: 'Stock not found for this produce' });
    }
    res.json(stock);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE stock levels
router.put('/:produceName', async (req, res) => {
  try {
    const { currentStock, minimumStock } = req.body;
    const stock = await Stock.findOneAndUpdate(
      { produceName: req.params.produceName },
      { currentStock, minimumStock, lastUpdated: new Date() },
      { new: true, runValidators: true, upsert: true }
    );
    res.json(stock);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET low stock alerts
router.get('/alerts/low-stock', async (req, res) => {
  try {
    const lowStockItems = await Stock.find({
      $expr: { $lte: ['$currentStock', '$minimumStock'] }
    });
    res.json(lowStockItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;