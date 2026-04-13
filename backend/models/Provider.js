/**
 * Provider Model
 * Extended information for service providers
 */

const mongoose = require('mongoose');

const providerSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  businessName: {
    type: String,
    required: [true, 'Business name is required']
  },
  businessDescription: String,
  businessLogo: String,
  qualifications: [String],
  experience: {
    type: Number,
    default: 0 // years
  },
  services: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Service'
  }],
  bankDetails: {
    accountNumber: String,
    ifscCode: String,
    accountHolder: String,
    bankName: String
  },
  documents: {
    idProof: String,
    addressProof: String,
    businessLicense: String
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  totalRatings: {
    type: Number,
    default: 0
  },
  totalBookings: {
    type: Number,
    default: 0
  },
  completedBookings: {
    type: Number,
    default: 0
  },
  cancelledBookings: {
    type: Number,
    default: 0
  },
  avgResponseTime: {
    type: Number,
    default: 0 // in minutes
  },
  responseRate: {
    type: Number,
    default: 100
  },
  cancellationRate: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Provider', providerSchema);
