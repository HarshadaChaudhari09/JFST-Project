/**
 * Chat Routes
 */

const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const { protect } = require('../middleware/auth');

// Send message (protected)
router.post('/send', protect, chatController.sendMessage);

// Get chat messages (protected)
router.get('/:bookingId', protect, chatController.getChatMessages);

// Get conversations (protected)
router.get('/', protect, chatController.getConversations);

// Mark as read (protected)
router.post('/:bookingId/mark-read', protect, chatController.markAsRead);

module.exports = router;
