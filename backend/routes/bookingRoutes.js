/**
 * Booking Routes
 */

const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/auth');

// Create booking (user)
router.post('/', protect, authorize('user'), bookingController.createBooking);

// Get user's bookings
router.get('/my-bookings', protect, authorize('user'), bookingController.getMyBookings);

// Get provider's bookings
router.get('/provider-bookings', protect, authorize('provider'), bookingController.getProviderBookings);

// Get specific booking
router.get('/:id', protect, bookingController.getBookingById);

// Update booking status
router.put('/:id/status', protect, bookingController.updateBookingStatus);

// Cancel booking
router.post('/:id/cancel', protect, bookingController.cancelBooking);

module.exports = router;
