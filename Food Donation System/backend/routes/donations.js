const express = require('express');
const router = express.Router();
const Donation = require('../models/Donation');

// Create a new donation (POST)
router.post('/', async (req, res) => {
  try {
    const { foodType, quantity, expiryDate, location, donor } = req.body;
    
    // Simple validation
    if (!foodType || !quantity || !expiryDate || !location || !donor) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    const newDonation = new Donation({
      foodType,
      quantity,
      expiryDate,
      location,
      donor,
      status: 'available'
    });

    const savedDonation = await newDonation.save();
    res.status(201).json(savedDonation);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all donations (GET)
router.get('/', async (req, res) => {
  try {
    const donations = await Donation.find();
    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get a single donation (GET)
router.get('/:id', async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);
    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }
    res.json(donation);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update a donation (PUT)
router.put('/:id', async (req, res) => {
  try {
    const updatedDonation = await Donation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedDonation) {
      return res.status(404).json({ message: 'Donation not found' });
    }
    res.json(updatedDonation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete a donation (DELETE)
router.delete('/:id', async (req, res) => {
  try {
    const deletedDonation = await Donation.findByIdAndDelete(req.params.id);
    if (!deletedDonation) {
      return res.status(404).json({ message: 'Donation not found' });
    }
    res.json({ message: 'Donation deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;