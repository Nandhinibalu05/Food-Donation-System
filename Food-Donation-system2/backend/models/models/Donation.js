const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  foodType: { type: String, required: true },
  quantity: { type: String, required: true },
  expiryDate: { type: Date, required: true },
  location: { type: String, required: true },
  donor: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['available', 'claimed', 'distributed'],
    default: 'available'
  }
}, { timestamps: true });

module.exports = mongoose.model('Donation', donationSchema);