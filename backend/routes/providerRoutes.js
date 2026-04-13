/**
 * Provider Routes
 */

const express = require('express');
const router = express.Router();
const providerController = require('../controllers/providerController');
const { protect, authorize, optionalAuth } = require('../middleware/auth');

// Create provider profile (protected)
router.post('/profile', protect, authorize('provider'), providerController.createProviderProfile);

// Get provider profile
router.get('/:providerId', optionalAuth, providerController.getProviderProfile);

// Update provider profile (protected)
router.put('/profile', protect, authorize('provider'), providerController.updateProviderProfile);

// Get provider stats (protected)
router.get('/stats', protect, authorize('provider'), providerController.getProviderStats);

// Get top rated providers
router.get('/', optionalAuth, providerController.getTopProviders);

// Accept booking (protected - provider only)
router.post('/:bookingId/accept', protect, authorize('provider'), providerController.acceptBooking);

module.exports = router;
