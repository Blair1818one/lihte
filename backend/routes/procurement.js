const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Procurement = require('../models/Procurement');
const Stock = require('../models/Stock');

// GET all procurements
router.get('/', async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const procurements = await Procurement.find().sort({ date: -1 });
      res.json(procurements);
    } else {
      // Mock procurement data
      const mockProcurements = [
        {
          _id: '1',
          produceName: 'Maize',
          tonnage: 100,
          cost: 40000,
          pricePerTonne: 400,
          date: new Date('2024-01-10'),
          supplierName: 'Farmers Cooperative',
          paymentStatus: 'Paid'
        },
        {
          _id: '2',
          produceName: 'Beans',
          tonnage: 75,
          cost: 33750,
          pricePerTonne: 450,
          date: new Date('2024-01-12'),
          supplierName: 'Green Valley Farms',
          paymentStatus: 'Paid'
        },
        {
          _id: '3',
          produceName: 'Rice',
          tonnage: 50,
          cost: 35000,
          pricePerTonne: 700,
          date: new Date('2024-01-14'),
          supplierName: 'Rice Growers Ltd',
          paymentStatus: 'Pending'
        }
      ];
      res.json(mockProcurements);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST new procurement
router.post('/', async (req, res) => {
  try {
    const procurement = new Procurement(req.body);
    
    // Validate the data
    if (!procurement.produceName || !procurement.tonnage || !procurement.cost) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Save procurement
    const savedProcurement = await procurement.save();
    
    // Update stock
    let stock = await Stock.findOne({ produceName: procurement.produceName });
    if (!stock) {
      stock = new Stock({ produceName: procurement.produceName, currentStock: 0 });
    }
    await stock.addStock(procurement.tonnage);
    
    res.status(201).json(savedProcurement);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET procurement by ID
router.get('/:id', async (req, res) => {
  try {
    const procurement = await Procurement.findById(req.params.id);
    if (!procurement) {
      return res.status(404).json({ message: 'Procurement not found' });
    }
    res.json(procurement);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE procurement
router.put('/:id', async (req, res) => {
  try {
    const procurement = await Procurement.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!procurement) {
      return res.status(404).json({ message: 'Procurement not found' });
    }
    res.json(procurement);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE procurement
router.delete('/:id', async (req, res) => {
  try {
    const procurement = await Procurement.findByIdAndDelete(req.params.id);
    if (!procurement) {
      return res.status(404).json({ message: 'Procurement not found' });
    }
    res.json({ message: 'Procurement deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;