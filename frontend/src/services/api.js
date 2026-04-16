/**
 * API Service for Frontend
 * All API calls are made through this service
 */

import axiosInstance from "../utils/axiosConfig";

// ============ AUTHENTICATION ============
export const authAPI = {
  register: (data) => axiosInstance.post("/auth/register", data),
  login: (data) => axiosInstance.post("/auth/login", data),
  getCurrentUser: () => axiosInstance.get("/auth/me"),
  changePassword: (data) => axiosInstance.post("/auth/change-password", data),
  logout: () => axiosInstance.post("/auth/logout"),
};

// ============ USERS ============
export const userAPI = {
  getProfile: () => axiosInstance.get("/users/profile"),
  updateProfile: (data) => axiosInstance.put("/users/profile", data),
  deleteAccount: () => axiosInstance.delete("/users/account"),
  getAllUsers: (params) => axiosInstance.get("/users", { params }),
  getUserById: (id) => axiosInstance.get(`/users/${id}`),
  updateUserStatus: (id, data) =>
    axiosInstance.put(`/users/${id}/status`, data),
};

// ============ SERVICES ============
export const serviceAPI = {
  getServices: (params) => axiosInstance.get("/services", { params }),
  getServiceById: (id) => axiosInstance.get(`/services/${id}`),
  createService: (data) => axiosInstance.post("/services", data),
  updateService: (id, data) => axiosInstance.put(`/services/${id}`, data),
  deleteService: (id) => axiosInstance.delete(`/services/${id}`),
  getServicesByProvider: (providerId) =>
    axiosInstance.get(`/services/provider/${providerId}`),
  searchNearby: (data) => axiosInstance.post("/services/search-nearby", data),
};

// ============ BOOKINGS ============
export const bookingAPI = {
  createBooking: (data) => axiosInstance.post("/bookings", data),
  getMyBookings: (params) =>
    axiosInstance.get("/bookings/my-bookings", { params }),
  getProviderBookings: (params) =>
    axiosInstance.get("/bookings/provider-bookings", { params }),
  getBookingById: (id) => axiosInstance.get(`/bookings/${id}`),
  updateBookingStatus: (id, data) =>
    axiosInstance.put(`/bookings/${id}/status`, data),
  cancelBooking: (id, data) =>
    axiosInstance.post(`/bookings/${id}/cancel`, data),
};

// ============ REVIEWS ============
export const reviewAPI = {
  createReview: (data) => axiosInstance.post("/reviews", data),
  getMyReviews: (params) =>
    axiosInstance.get("/reviews/my-reviews", { params }),
  getServiceReviews: (serviceId, params) =>
    axiosInstance.get(`/reviews/service/${serviceId}`, { params }),
  getProviderReviews: (providerId, params) =>
    axiosInstance.get(`/reviews/provider/${providerId}`, { params }),
  updateReview: (id, data) => axiosInstance.put(`/reviews/${id}`, data),
  deleteReview: (id) => axiosInstance.delete(`/reviews/${id}`),
  addProviderResponse: (reviewId, data) =>
    axiosInstance.post(`/reviews/${reviewId}/response`, data),
};

// ============ PAYMENTS ============
export const paymentAPI = {
  createOrder: (data) => axiosInstance.post("/payments/create-order", data),
  verifyPayment: (data) => axiosInstance.post("/payments/verify", data),
  getPaymentDetails: (bookingId) => axiosInstance.get(`/payments/${bookingId}`),
  refundPayment: (paymentId, data) =>
    axiosInstance.post(`/payments/${paymentId}/refund`, data),
  getPaymentHistory: (params) => axiosInstance.get("/payments", { params }),
};

// ============ PROVIDERS ============
export const providerAPI = {
  createProfile: (data) => axiosInstance.post("/providers/profile", data),
  getProfile: (providerId) => axiosInstance.get(`/providers/${providerId}`),
  updateProfile: (data) => axiosInstance.put("/providers/profile", data),
  getStats: () => axiosInstance.get("/providers/stats"),
  getTopProviders: (params) => axiosInstance.get("/providers", { params }),
  acceptBooking: (bookingId) =>
    axiosInstance.post(`/providers/${bookingId}/accept`),
};

// ============ CHAT ============
export const chatAPI = {
  sendMessage: (data) => axiosInstance.post("/chat/send", data),
  getChatMessages: (bookingId, params) =>
    axiosInstance.get(`/chat/${bookingId}`, { params }),
  getConversations: (params) => axiosInstance.get("/chat", { params }),
  markAsRead: (bookingId) => axiosInstance.post(`/chat/${bookingId}/mark-read`),
};

// ============ ADMIN ============
export const adminAPI = {
  getDashboardStats: () => axiosInstance.get("/admin/dashboard"),
  getUnverifiedProviders: () =>
    axiosInstance.get("/admin/providers/unverified"),
  verifyProvider: (providerId) =>
    axiosInstance.post(`/admin/providers/${providerId}/verify`),
  rejectProvider: (providerId, data) =>
    axiosInstance.post(`/admin/providers/${providerId}/reject`, data),
  deactivateService: (serviceId) =>
    axiosInstance.post(`/admin/services/${serviceId}/deactivate`),
  suspendUser: (userId, data) =>
    axiosInstance.post(`/admin/users/${userId}/suspend`, data),
  activateUser: (userId) =>
    axiosInstance.post(`/admin/users/${userId}/activate`),
  getRevenueReport: (params) =>
    axiosInstance.get("/admin/reports/revenue", { params }),
};

const api = {
  authAPI,
  userAPI,
  serviceAPI,
  bookingAPI,
  reviewAPI,
  paymentAPI,
  providerAPI,
  chatAPI,
  adminAPI,
};

export default api;
