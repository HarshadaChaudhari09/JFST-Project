/**
 * ServiceHub - Main Server File
 * Entry point for the backend application
 */

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const socketIO = require('socket.io');
require('express-async-errors');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
    credentials: true
  }
});

// Import database connection
const connectDB = require('./config/database');

// Import middleware
const errorHandler = require('./middleware/errorHandler');
const { logger } = require('./middleware/logger');

// Import routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const providerRoutes = require('./routes/providerRoutes');
const adminRoutes = require('./routes/adminRoutes');
const chatRoutes = require('./routes/chatRoutes');

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  optionsSuccessStatus: 200
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(logger);

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/providers', providerRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/chat', chatRoutes);

// Health Check Route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'ServiceHub Backend is running',
    timestamp: new Date().toISOString()
  });
});

// Socket.IO Events for Real-time Chat
io.on('connection', (socket) => {
  console.log(`New client connected: ${socket.id}`);

  // Join a chat room
  socket.on('joinRoom', (data) => {
    const { bookingId, userId } = data;
    socket.join(`booking-${bookingId}`);
    console.log(`User ${userId} joined room: booking-${bookingId}`);

    socket.emit('roomJoined', {
      bookingId,
      message: 'Successfully joined the chat room'
    });
  });

  // Send message
  socket.on('sendMessage', (data) => {
    const { bookingId, message, senderId, senderName, timestamp } = data;
    const roomID = `booking-${bookingId}`;

    io.to(roomID).emit('receiveMessage', {
      senderId,
      senderName,
      message,
      timestamp,
      bookingId
    });
  });

  // Typing indicator
  socket.on('typing', (data) => {
    const { bookingId, userName } = data;
    socket.broadcast.emit('userTyping', {
      bookingId,
      userName
    });
  });

  // Disconnect
  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

// Error Handling Middleware (must be last)
app.use(errorHandler);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found'
  });
});

// Start Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════════╗
  ║       ServiceHub Backend Server        ║
  ║     Running on port ${PORT}               ║
  ║  Environment: ${process.env.NODE_ENV}       ║
  ╚════════════════════════════════════════╝
  `);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
  process.exit(1);
});

module.exports = { app, io };
