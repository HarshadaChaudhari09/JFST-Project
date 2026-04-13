/**
 * Notification Model
 * Stores user notifications
 */

const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['booking_request', 'booking_accepted', 'booking_completed', 'payment_received', 'review_received', 'message', 'admin_alert'],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  relatedId: mongoose.Schema.Types.ObjectId,
  readStatus: {
    type: Boolean,
    default: false
  },
  readAt: Date,
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 30 * 24 * 60 * 60 // Auto delete after 30 days
  }
});

// Index for queries
notificationSchema.index({ user: 1, createdAt: -1 });
notificationSchema.index({ user: 1, readStatus: 1 });

module.exports = mongoose.model('Notification', notificationSchema);
