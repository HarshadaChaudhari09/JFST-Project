/**
 * Booking Controller
 * Handles booking CRUD operations and status management
 */

const Booking = require("../models/Booking");
const Service = require("../models/Service");
const User = require("../models/User");
const Notification = require("../models/Notification");

/**
 * Create Booking
 */
const createBooking = async (req, res) => {
  try {
    const { serviceId, serviceDate, timeSlot, location, description } =
      req.body;

    if (!serviceId || !serviceDate) {
      return res.status(400).json({
        status: "error",
        message: "Service ID and service date are required",
      });
    }

    // Fetch service
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({
        status: "error",
        message: "Service not found",
      });
    }

    // Create booking
    const booking = await Booking.create({
      user: req.userId,
      service: serviceId,
      provider: service.provider,
      serviceDate,
      timeSlot,
      location: location ? { street: location } : undefined,
      description,
      price: service.dynamicPrice,
      finalPrice: service.dynamicPrice,
    });

    await booking.populate(["user", "service", "provider"]);

    // Create notification for provider
    await Notification.create({
      user: service.provider,
      type: "booking_request",
      title: "New Booking Request",
      message: `New booking request from ${booking.user.firstName} ${booking.user.lastName}`,
      relatedId: booking._id,
      readStatus: false,
    });

    res.status(201).json({
      status: "success",
      message: "Booking created successfully",
      data: booking,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

/**
 * Get My Bookings
 */
const getMyBookings = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    let query = { user: req.userId };
    if (status) query.status = status;

    const bookings = await Booking.find(query)
      .populate("service provider")
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Booking.countDocuments(query);

    res.status(200).json({
      status: "success",
      data: bookings,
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
 * Get Bookings as Provider
 */
const getProviderBookings = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    let query = { provider: req.userId };
    if (status) query.status = status;

    const bookings = await Booking.find(query)
      .populate("user service provider")
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Booking.countDocuments(query);

    res.status(200).json({
      status: "success",
      data: bookings,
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
 * Get Booking by ID
 */
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate(
      "user service provider",
    );

    if (!booking) {
      return res.status(404).json({
        status: "error",
        message: "Booking not found",
      });
    }

    // Verify user is owner or provider
    if (
      booking.user._id.toString() !== req.userId &&
      booking.provider._id.toString() !== req.userId &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        status: "error",
        message: "Not authorized to view this booking",
      });
    }

    res.status(200).json({
      status: "success",
      data: booking,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

/**
 * Update Booking Status
 */
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = [
      "pending",
      "accepted",
      "confirmed",
      "in-progress",
      "completed",
      "cancelled",
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        status: "error",
        message: "Invalid status",
      });
    }

    let booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        status: "error",
        message: "Booking not found",
      });
    }

    // Verify authorization
    if (
      booking.provider.toString() !== req.userId &&
      booking.user.toString() !== req.userId &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        status: "error",
        message: "Not authorized to update this booking",
      });
    }

    // Update status
    booking.status = status;

    if (status === "accepted") {
      booking.acceptedAt = new Date();
    } else if (status === "completed") {
      booking.completedAt = new Date();
    } else if (status === "cancelled") {
      booking.cancelledAt = new Date();
      booking.cancelledBy = req.user.role === "provider" ? "provider" : "user";
    }

    if (!booking.bookingNumber) {
      booking.bookingNumber = `BK${Date.now()}${Math.floor(Math.random() * 10000)}`;
    }
    if (booking.paymentMethod === null) {
      booking.paymentMethod = undefined;
    }

    await booking.save();

    res.status(200).json({
      status: "success",
      message: "Booking status updated",
      data: booking,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

/**
 * Cancel Booking
 */
const cancelBooking = async (req, res) => {
  try {
    const { reason } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        status: "error",
        message: "Booking not found",
      });
    }

    if (booking.user.toString() !== req.userId && req.user.role !== "admin") {
      return res.status(403).json({
        status: "error",
        message: "Not authorized to cancel this booking",
      });
    }

    booking.status = "cancelled";
    booking.cancellationReason = reason;
    booking.cancelledBy = "user";
    booking.cancelledAt = new Date();

    if (!booking.bookingNumber) {
      booking.bookingNumber = `BK${Date.now()}${Math.floor(Math.random() * 10000)}`;
    }
    if (booking.paymentMethod === null) {
      booking.paymentMethod = undefined;
    }

    await booking.save();

    res.status(200).json({
      status: "success",
      message: "Booking cancelled successfully",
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
  createBooking,
  getMyBookings,
  getProviderBookings,
  getBookingById,
  updateBookingStatus,
  cancelBooking,
};
