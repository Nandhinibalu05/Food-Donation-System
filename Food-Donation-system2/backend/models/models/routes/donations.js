const express = require('express');
const router = express.Router();
const Donation = require('../models/Donation');

// CREATE
router.post('/', async (req, res) => {
  try {
    const donation = new Donation(req.body);
    await donation.save();
    res.status(201).json(donation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// READ ALL
router.get('/', async (req, res) => {
  try {
    const donations = await Donation.find().populate('donor');
    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Other CRUD operations (UPDATE, DELETE) would go here

module.exports = router;