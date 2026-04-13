/**
 * Chat Controller
 * Handles real-time and stored messages
 */

const ChatMessage = require('../models/ChatMessage');
const Booking = require('../models/Booking');

/**
 * Send Message
 */
const sendMessage = async (req, res) => {
  try {
    const { bookingId, message, messageType = 'text', attachment } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({
        status: 'error',
        message: 'Booking not found'
      });
    }

    // Determine receiver
    let receiver;
    if (booking.user.toString() === req.userId) {
      receiver = booking.provider;
    } else if (booking.provider.toString() === req.userId) {
      receiver = booking.user;
    } else {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to message in this booking'
      });
    }

    const chatMessage = await ChatMessage.create({
      booking: bookingId,
      sender: req.userId,
      receiver,
      message,
      messageType,
      attachment
    });

    await chatMessage.populate('sender receiver', 'firstName lastName avatar');

    res.status(201).json({
      status: 'success',
      message: 'Message sent successfully',
      data: chatMessage
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * Get Chat Messages
 */
const getChatMessages = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { page = 1, limit = 50 } = req.query;
    const skip = (page - 1) * limit;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({
        status: 'error',
        message: 'Booking not found'
      });
    }

    // Verify user is part of booking
    if (booking.user.toString() !== req.userId && booking.provider.toString() !== req.userId) {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to view messages'
      });
    }

    const messages = await ChatMessage.find({ booking: bookingId })
      .populate('sender receiver', 'firstName lastName avatar')
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    // Mark messages as read
    await ChatMessage.updateMany(
      { booking: bookingId, receiver: req.userId, isRead: false },
      { isRead: true, readAt: new Date() }
    );

    const total = await ChatMessage.countDocuments({ booking: bookingId });

    res.status(200).json({
      status: 'success',
      data: messages.reverse(),
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * Get Conversations List
 */
const getConversations = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    // Get all bookings where user is involved
    const bookings = await Booking.find({
      $or: [{ user: req.userId }, { provider: req.userId }]
    })
      .populate('user provider service')
      .skip(skip)
      .limit(Number(limit))
      .sort({ updatedAt: -1 });

    // Add last message for each booking
    const conversations = await Promise.all(
      bookings.map(async (booking) => {
        const lastMessage = await ChatMessage.findOne({ booking: booking._id })
          .sort({ createdAt: -1 });

        const unreadCount = await ChatMessage.countDocuments({
          booking: booking._id,
          receiver: req.userId,
          isRead: false
        });

        return {
          booking,
          lastMessage,
          unreadCount
        };
      })
    );

    const total = await Booking.countDocuments({
      $or: [{ user: req.userId }, { provider: req.userId }]
    });

    res.status(200).json({
      status: 'success',
      data: conversations,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * Mark Messages as Read
 */
const markAsRead = async (req, res) => {
  try {
    const { bookingId } = req.params;

    await ChatMessage.updateMany(
      { booking: bookingId, receiver: req.userId, isRead: false },
      { isRead: true, readAt: new Date() }
    );

    res.status(200).json({
      status: 'success',
      message: 'Messages marked as read'
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

module.exports = {
  sendMessage,
  getChatMessages,
  getConversations,
  markAsRead
};
