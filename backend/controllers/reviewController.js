/**
 * Review Controller
 * Handles service reviews and ratings
 */

const Review = require("../models/Review");
const Service = require("../models/Service");
const Booking = require("../models/Booking");
const Provider = require("../models/Provider");

/**
 * Create Review
 */
const createReview = async (req, res) => {
  try {
    const {
      bookingId,
      rating,
      qualityRating,
      behaviorRating,
      timelinessRating,
      title,
      comment,
      images,
    } = req.body;

    // Check if booking exists
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({
        status: "error",
        message: "Booking not found",
      });
    }

    // Check if user is the one who booked
    if (booking.user.toString() !== req.userId) {
      return res.status(403).json({
        status: "error",
        message: "Not authorized to review this booking",
      });
    }

    // Check if booking is completed
    if (booking.status !== "completed") {
      return res.status(400).json({
        status: "error",
        message: "Can only review completed bookings",
      });
    }

    // Check if review already exists
    const existingReview = await Review.findOne({ booking: bookingId });
    if (existingReview) {
      return res.status(400).json({
        status: "error",
        message: "Review already exists for this booking",
      });
    }

    // Create review
    const review = await Review.create({
      booking: bookingId,
      reviewer: req.userId,
      provider: booking.provider,
      service: booking.service,
      rating,
      qualityRating,
      behaviorRating,
      timelinessRating,
      title,
      comment,
      images,
    });

    await review.populate("reviewer provider service");

    // Update service rating
    const serviceReviews = await Review.find({ service: booking.service });
    const avgRating =
      serviceReviews.reduce((sum, r) => sum + r.rating, 0) /
      serviceReviews.length;

    await Service.findByIdAndUpdate(booking.service, {
      rating: avgRating,
      totalReviews: serviceReviews.length,
    });

    // Update provider rating
    const providerReviews = await Review.find({ provider: booking.provider });
    const providerAvgRating =
      providerReviews.reduce((sum, r) => sum + r.rating, 0) /
      providerReviews.length;

    await Provider.findOneAndUpdate(
      { userId: booking.provider },
      {
        rating: providerAvgRating,
        totalRatings: providerReviews.length,
      },
    );

    res.status(201).json({
      status: "success",
      message: "Review created successfully",
      data: review,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

/**
 * Get Reviews for Service
 */
const getServiceReviews = async (req, res) => {
  try {
    const { serviceId } = req.params;
    const { page = 1, limit = 10, sortBy = "-createdAt" } = req.query;
    const skip = (page - 1) * limit;

    const reviews = await Review.find({ service: serviceId, isVerified: true })
      .populate("reviewer", "firstName lastName avatar")
      .skip(skip)
      .limit(Number(limit))
      .sort(sortBy);

    const total = await Review.countDocuments({
      service: serviceId,
      isVerified: true,
    });

    const stats = {
      averageRating: 0,
      totalReviews: total,
      ratingDistribution: {
        5: 0,
        4: 0,
        3: 0,
        2: 0,
        1: 0,
      },
    };

    if (reviews.length > 0) {
      stats.averageRating = (
        reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      ).toFixed(2);
      reviews.forEach((r) => {
        stats.ratingDistribution[r.rating]++;
      });
    }

    res.status(200).json({
      status: "success",
      data: reviews,
      stats,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

/**
 * Get Provider Reviews
 */
const getProviderReviews = async (req, res) => {
  try {
    const { providerId } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const reviews = await Review.find({ provider: providerId })
      .populate("reviewer", "firstName lastName avatar")
      .populate("service", "name category")
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Review.countDocuments({ provider: providerId });

    res.status(200).json({
      status: "success",
      data: reviews,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

/**
 * Get Current User Reviews
 */
const getMyReviews = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const reviews = await Review.find({ reviewer: req.userId })
      .populate("service", "name category")
      .populate("provider", "firstName lastName")
      .populate("reviewer", "firstName lastName")
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Review.countDocuments({ reviewer: req.userId });

    res.status(200).json({
      status: "success",
      data: reviews,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

/**
 * Update Review
 */
const updateReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        status: "error",
        message: "Review not found",
      });
    }

    if (review.reviewer.toString() !== req.userId) {
      return res.status(403).json({
        status: "error",
        message: "Not authorized to update this review",
      });
    }

    Object.assign(review, req.body);
    await review.save();

    res.status(200).json({
      status: "success",
      message: "Review updated successfully",
      data: review,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

/**
 * Delete Review
 */
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        status: "error",
        message: "Review not found",
      });
    }

    if (
      review.reviewer.toString() !== req.userId &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        status: "error",
        message: "Not authorized to delete this review",
      });
    }

    await Review.findByIdAndDelete(req.params.id);

    res.status(200).json({
      status: "success",
      message: "Review deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

/**
 * Add Provider Response to Review
 */
const addProviderResponse = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { text } = req.body;

    const review = await Review.findById(reviewId);

    if (!review) {
      return res.status(404).json({
        status: "error",
        message: "Review not found",
      });
    }

    if (review.provider.toString() !== req.userId) {
      return res.status(403).json({
        status: "error",
        message: "Not authorized to respond to this review",
      });
    }

    review.providerResponse = {
      text,
      createdAt: new Date(),
    };

    await review.save();

    res.status(200).json({
      status: "success",
      message: "Response added successfully",
      data: review,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

module.exports = {
  createReview,
  getServiceReviews,
  getProviderReviews,
  getMyReviews,
  updateReview,
  deleteReview,
  addProviderResponse,
};
