/**
 * Recommendation Service
 * AI-based service recommendations
 */

const Service = require('../models/Service');
const Booking = require('../models/Booking');

/**
 * Get Recommended Services for User
 * Based on booking history and category preferences
 */
const getRecommendedServices = async (userId, limit = 10) => {
  try {
    // Get user's booking history
    const userBookings = await Booking.find({
      user: userId,
      status: { $in: ['completed', 'accepted'] }
    })
      .populate('service')
      .sort({ createdAt: -1 });

    if (userBookings.length === 0) {
      // Return popular services if no history
      return await Service.find({ isActive: true })
        .populate('provider', 'firstName lastName avatar rating')
        .sort({ rating: -1, totalReviews: -1 })
        .limit(limit);
    }

    // Extract categories from booking history
    const bookedCategories = userBookings.map(b => b.service.category);
    const categoryFrequency = {};

    bookedCategories.forEach(category => {
      categoryFrequency[category] = (categoryFrequency[category] || 0) + 1;
    });

    // Sort categories by frequency
    const preferredCategories = Object.entries(categoryFrequency)
      .sort(([, a], [, b]) => b - a)
      .map(([category]) => category);

    // Recommend services from preferred categories
    const recommendations = await Service.find({
      category: { $in: preferredCategories },
      isActive: true
    })
      .populate('provider', 'firstName lastName avatar rating')
      .sort({ rating: -1 })
      .limit(limit);

    return recommendations;
  } catch (error) {
    console.error('Error getting recommendations:', error);
    return [];
  }
};

/**
 * Get Similar Services
 */
const getSimilarServices = async (serviceId, limit = 5) => {
  try {
    const service = await Service.findById(serviceId);

    if (!service) return [];

    const similarServices = await Service.find({
      _id: { $ne: serviceId },
      category: service.category,
      isActive: true
    })
      .populate('provider', 'firstName lastName avatar rating')
      .sort({ rating: -1 })
      .limit(limit);

    return similarServices;
  } catch (error) {
    console.error('Error getting similar services:', error);
    return [];
  }
};

/**
 * Trending Services
 */
const getTrendingServices = async (limit = 10) => {
  try {
    const last30Days = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    const trendingServices = await Service.find({
      isActive: true,
      createdAt: { $gte: last30Days }
    })
      .populate('provider', 'firstName lastName avatar rating')
      .sort({ rating: -1, totalReviews: -1 })
      .limit(limit);

    return trendingServices;
  } catch (error) {
    console.error('Error getting trending services:', error);
    return [];
  }
};

module.exports = {
  getRecommendedServices,
  getSimilarServices,
  getTrendingServices
};
