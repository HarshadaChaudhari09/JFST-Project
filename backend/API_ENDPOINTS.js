/**
 * Aggregated API Endpoints Documentation
 * 
 * ServiceHub - Local Services Booking System
 * 
 * BASE URL: http://localhost:5000/api
 * 
 * ============================================
 * AUTHENTICATION ENDPOINTS
 * ============================================
 * 
 * POST /auth/register
 * - Register new user
 * - Body: { firstName, lastName, email, password, phone, role: 'user'|'provider' }
 * 
 * POST /auth/login
 * - User login
 * - Body: { email, password }
 * 
 * GET /auth/me (Protected)
 * - Get current user profile
 * 
 * POST /auth/change-password (Protected)
 * - Change password
 * - Body: { currentPassword, newPassword, confirmPassword }
 * 
 * POST /auth/logout (Protected)
 * - Logout user
 * 
 * ============================================
 * USER ENDPOINTS
 * ============================================
 * 
 * GET /users/profile (Protected)
 * - Get user profile
 * 
 * PUT /users/profile (Protected)
 * - Update user profile
 * - Body: { firstName, lastName, phone, avatar, address, preferences }
 * 
 * DELETE /users/account (Protected)
 * - Delete user account
 * 
 * GET /users (Admin Only)
 * - Get all users with pagination
 * - Query: { role, search, page, limit }
 * 
 * GET /users/:id (Admin Only)
 * - Get user by ID
 * 
 * PUT /users/:id/status (Admin Only)
 * - Update user status
 * - Body: { isActive }
 * 
 * ============================================
 * SERVICE ENDPOINTS
 * ============================================
 * 
 * GET /services
 * - Get all services with filters
 * - Query: { category, search, minPrice, maxPrice, rating, page, limit, sortBy }
 * 
 * POST /services (Protected - Provider)
 * - Create new service
 * - Body: { name, description, category, basePrice, duration, image, tags, availability }
 * 
 * GET /services/:id
 * - Get service by ID
 * 
 * PUT /services/:id (Protected - Provider)
 * - Update service
 * 
 * DELETE /services/:id (Protected - Provider)
 * - Delete service
 * 
 * GET /services/provider/:providerId
 * - Get all services by provider
 * 
 * POST /services/search-nearby
 * - Search services nearby
 * - Body: { longitude, latitude, category, maxDistance }
 * 
 * ============================================
 * BOOKING ENDPOINTS
 * ============================================
 * 
 * POST /bookings (Protected - User)
 * - Create booking
 * - Body: { serviceId, serviceDate, timeSlot, location, description }
 * 
 * GET /bookings/my-bookings (Protected - User)
 * - Get user's bookings
 * - Query: { status, page, limit }
 * 
 * GET /bookings/provider-bookings (Protected - Provider)
 * - Get provider's bookings
 * - Query: { status, page, limit }
 * 
 * GET /bookings/:id (Protected)
 * - Get booking by ID
 * 
 * PUT /bookings/:id/status (Protected)
 * - Update booking status
 * - Body: { status: 'pending'|'accepted'|'confirmed'|'in-progress'|'completed'|'cancelled' }
 * 
 * POST /bookings/:id/cancel (Protected)
 * - Cancel booking
 * - Body: { reason }
 * 
 * ============================================
 * REVIEW ENDPOINTS
 * ============================================
 * 
 * POST /reviews (Protected - User)
 * - Create review
 * - Body: { bookingId, rating, title, comment, images }
 * 
 * GET /reviews/service/:serviceId
 * - Get reviews for service
 * - Query: { page, limit, sortBy }
 * 
 * GET /reviews/provider/:providerId
 * - Get provider reviews
 * - Query: { page, limit }
 * 
 * PUT /reviews/:id (Protected)
 * - Update review
 * 
 * DELETE /reviews/:id (Protected)
 * - Delete review
 * 
 * POST /reviews/:reviewId/response (Protected - Provider)
 * - Add provider response
 * - Body: { text }
 * 
 * ============================================
 * PAYMENT ENDPOINTS
 * ============================================
 * 
 * POST /payments/create-order (Protected)
 * - Create Razorpay order
 * - Body: { bookingId }
 * 
 * POST /payments/verify (Protected)
 * - Verify payment
 * - Body: { razorpay_order_id, razorpay_payment_id, razorpay_signature }
 * 
 * GET /payments/:bookingId (Protected)
 * - Get payment details
 * 
 * POST /payments/:paymentId/refund (Protected)
 * - Refund payment
 * - Body: { reason }
 * 
 * GET /payments (Protected)
 * - Get payment history
 * - Query: { page, limit, status }
 * 
 * ============================================
 * PROVIDER ENDPOINTS
 * ============================================
 * 
 * POST /providers/profile (Protected - Provider)
 * - Create provider profile
 * - Body: { businessName, businessDescription, qualifications, experience, bankDetails, documents }
 * 
 * GET /providers/:providerId
 * - Get provider profile
 * 
 * PUT /providers/profile (Protected - Provider)
 * - Update provider profile
 * 
 * GET /providers/stats (Protected - Provider)
 * - Get provider statistics
 * 
 * GET /providers
 * - Get top rated providers
 * - Query: { category, limit }
 * 
 * POST /providers/:bookingId/accept (Protected - Provider)
 * - Accept booking
 * 
 * ============================================
 * CHAT ENDPOINTS
 * ============================================
 * 
 * POST /chat/send (Protected)
 * - Send message
 * - Body: { bookingId, message, messageType, attachment }
 * 
 * GET /chat/:bookingId (Protected)
 * - Get chat messages
 * - Query: { page, limit }
 * 
 * GET /chat (Protected)
 * - Get conversations
 * - Query: { page, limit }
 * 
 * POST /chat/:bookingId/mark-read (Protected)
 * - Mark messages as read
 * 
 * ============================================
 * ADMIN ENDPOINTS
 * ============================================
 * 
 * GET /admin/dashboard (Admin Only)
 * - Get dashboard statistics
 * 
 * GET /admin/providers/unverified (Admin Only)
 * - Get unverified providers
 * 
 * POST /admin/providers/:providerId/verify (Admin Only)
 * - Verify provider
 * 
 * POST /admin/providers/:providerId/reject (Admin Only)
 * - Reject provider
 * - Body: { reason }
 * 
 * POST /admin/services/:serviceId/deactivate (Admin Only)
 * - Deactivate service
 * 
 * POST /admin/users/:userId/suspend (Admin Only)
 * - Suspend user
 * - Body: { reason }
 * 
 * POST /admin/users/:userId/activate (Admin Only)
 * - Activate user
 * 
 * GET /admin/reports/revenue (Admin Only)
 * - Get revenue report
 * - Query: { startDate, endDate }
 * 
 * ============================================
 * SOCKET.IO EVENTS
 * ============================================
 * 
 * Client -> Server:
 * - joinRoom: { bookingId, userId }
 * - sendMessage: { bookingId, message, senderId, senderName, timestamp }
 * - typing: { bookingId, userName }
 * - disconnect
 * 
 * Server -> Client:
 * - roomJoined: { bookingId, message }
 * - receiveMessage: { senderId, senderName, message, timestamp, bookingId }
 * - userTyping: { bookingId, userName }
 * 
 * ============================================
 * AUTHENTICATION
 * ============================================
 * 
 * All protected endpoints require:
 * - Header: Authorization: Bearer <JWT_TOKEN>
 * 
 * JWT Token obtained from registration or login response
 * Token expires in 7 days by default
 * 
 * ============================================
 * RESPONSE FORMAT
 * ============================================
 * 
 * Success Response:
 * {
 *   "status": "success",
 *   "message": "...",
 *   "data": { ... }
 * }
 * 
 * Error Response:
 * {
 *   "status": "error",
 *   "message": "..."
 * }
 */

module.exports = {};
