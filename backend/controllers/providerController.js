/**
 * Provider Controller
 * Handles provider-specific operations
 */

const Provider = require("../models/Provider");
const User = require("../models/User");
const Service = require("../models/Service");
const Booking = require("../models/Booking");

/**
 * Create Provider Profile
 */
const createProviderProfile = async (req, res) => {
  try {
    const {
      businessName,
      businessDescription,
      qualifications,
      experience,
      bankDetails,
      documents,
    } = req.body;

    const existingProvider = await Provider.findOne({ userId: req.userId });
    if (existingProvider) {
      return res.status(400).json({
        status: "error",
        message: "Provider profile already exists",
      });
    }

    const provider = await Provider.create({
      userId: req.userId,
      businessName,
      businessDescription,
      qualifications,
      experience,
      bankDetails,
      documents,
    });

    res.status(201).json({
      status: "success",
      message: "Provider profile created successfully",
      data: provider,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

/**
 * Get Provider Profile
 */
const getProviderProfile = async (req, res) => {
  try {
    const { providerId } = req.params;

    const provider = await Provider.findOne({ userId: providerId })
      .populate("userId", "firstName lastName email phone avatar rating")
      .populate("services");

    if (!provider) {
      return res.status(404).json({
        status: "error",
        message: "Provider not found",
      });
    }

    // Get stats
    const bookings = await Booking.find({ provider: providerId });
    const completedBookings = bookings.filter(
      (b) => b.status === "completed",
    ).length;
    const totalAmount = bookings
      .filter((b) => b.paymentStatus === "completed")
      .reduce((sum, b) => sum + b.finalPrice, 0);

    res.status(200).json({
      status: "success",
      data: provider,
      stats: {
        totalBookings: bookings.length,
        completedBookings,
        totalEarnings: totalAmount,
        activeServices: provider.services.length,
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
 * Update Provider Profile
 */
const updateProviderProfile = async (req, res) => {
  try {
    let provider = await Provider.findOne({ userId: req.userId });

    if (!provider) {
      return res.status(404).json({
        status: "error",
        message: "Provider profile not found",
      });
    }

    provider = await Provider.findOneAndUpdate(
      { userId: req.userId },
      req.body,
      { new: true, runValidators: true },
    ).populate("services");

    res.status(200).json({
      status: "success",
      message: "Profile updated successfully",
      data: provider,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

/**
 * Get Top Rated Providers
 */
const getTopProviders = async (req, res) => {
  try {
    const { category, limit = 10 } = req.query;

    let serviceQuery = { isActive: true };
    if (category) serviceQuery.category = category;

    const services = await Service.find(serviceQuery)
      .populate("provider", "firstName lastName avatar rating")
      .sort({ rating: -1 })
      .limit(Number(limit));

    const uniqueProviders = [];
    const seenProviders = new Set();

    services.forEach((service) => {
      if (
        service.provider &&
        !seenProviders.has(service.provider._id.toString())
      ) {
        uniqueProviders.push(service.provider);
        seenProviders.add(service.provider._id.toString());
      }
    });

    res.status(200).json({
      status: "success",
      data: uniqueProviders.slice(0, Number(limit)),
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

/**
 * Get Provider Statistics
 */
const getProviderStats = async (req, res) => {
  try {
    const provider = await Provider.findOne({ userId: req.userId }).populate(
      "services",
    );
    const bookings = await Booking.find({ provider: req.userId });
    const completedBookings = bookings.filter((b) => b.status === "completed");
    const cancelledBookings = bookings.filter((b) => b.status === "cancelled");

    const totalEarnings = completedBookings.reduce(
      (sum, b) => sum + (b.finalPrice || 0),
      0,
    );
    const providerStats = provider || {
      rating: 0,
      totalRatings: 0,
      avgResponseTime: 0,
      responseRate: 0,
      services: [],
    };
    const responseTime = providerStats.avgResponseTime || 0;
    const cancellationRate =
      bookings.length > 0
        ? ((cancelledBookings.length / bookings.length) * 100).toFixed(2)
        : 0;

    res.status(200).json({
      status: "success",
      data: {
        totalBookings: bookings.length,
        completedBookings: completedBookings.length,
        cancelledBookings: cancelledBookings.length,
        pendingBookings: bookings.filter((b) => b.status === "pending").length,
        totalEarnings,
        avgRating: providerStats.rating || 0,
        totalRatings: providerStats.totalRatings || 0,
        responseTime,
        responseRate: providerStats.responseRate || 0,
        cancellationRate,
        activeServices: providerStats.services?.length || 0,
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
 * Accept Booking
 */
const acceptBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({
        status: "error",
        message: "Booking not found",
      });
    }

    if (booking.provider.toString() !== req.userId) {
      return res.status(403).json({
        status: "error",
        message: "Not authorized to accept this booking",
      });
    }

    booking.status = "accepted";
    booking.acceptedAt = new Date();

    if (!booking.bookingNumber) {
      booking.bookingNumber = `BK${Date.now()}${Math.floor(Math.random() * 10000)}`;
    }
    if (booking.paymentMethod === null) {
      booking.paymentMethod = undefined;
    }

    await booking.save();

    res.status(200).json({
      status: "success",
      message: "Booking accepted",
      data: booking,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

module.exports = {
  createProviderProfile,
  getProviderProfile,
  updateProviderProfile,
  getTopProviders,
  getProviderStats,
  acceptBooking,
};
