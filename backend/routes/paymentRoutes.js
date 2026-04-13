/**
 * Payment Routes
 */

const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { protect, authorize } = require('../middleware/auth');

// Create order (protected)
router.post('/create-order', protect, paymentController.createOrder);

// Verify payment (protected)
router.post('/verify', protect, paymentController.verifyPayment);

// Get payment details (protected)
router.get('/:bookingId', protect, paymentController.getPaymentDetails);

// Refund payment (protected)
router.post('/:paymentId/refund', protect, paymentController.refundPayment);

// Get payment history (protected)
router.get('/', protect, paymentController.getPaymentHistory);

module.exports = router;
