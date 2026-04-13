/**
 * Service Routes
 */

const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/serviceController');
const { protect, authorize, optionalAuth } = require('../middleware/auth');

// Public routes
router.get('/', optionalAuth, serviceController.getServices);
router.get('/:id', serviceController.getServiceById);
router.post('/search-nearby', serviceController.searchNearby);

// Provider routes (protected)
router.post('/', protect, authorize('provider'), serviceController.createService);
router.put('/:id', protect, authorize('provider'), serviceController.updateService);
router.delete('/:id', protect, authorize('provider'), serviceController.deleteService);

// Get services by provider
router.get('/provider/:providerId', serviceController.getServicesByProvider);

module.exports = router;
