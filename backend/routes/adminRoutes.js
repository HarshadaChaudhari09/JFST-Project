/**
 * Admin Routes
 */

const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

// All routes require admin authentication
const adminOnly = [protect, authorize('admin')];

// Dashboard
router.get('/dashboard', ...adminOnly, adminController.getDashboardStats);

// Provider management
router.get('/providers/unverified', ...adminOnly, adminController.getUnverifiedProviders);
router.post('/providers/:providerId/verify', ...adminOnly, adminController.verifyProvider);
router.post('/providers/:providerId/reject', ...adminOnly, adminController.rejectProvider);

// Service management
router.post('/services/:serviceId/deactivate', ...adminOnly, adminController.deactivateService);

// User management
router.post('/users/:userId/suspend', ...adminOnly, adminController.suspendUser);
router.post('/users/:userId/activate', ...adminOnly, adminController.activateUser);

// Revenue reports
router.get('/reports/revenue', ...adminOnly, adminController.getRevenueReport);

module.exports = router;
