/**
 * Admin Controller
 * Handles admin-specific operations
 */

const User = require('../models/User');
const Service = require('../models/Service');
const Booking = require('../models/Booking');
const Provider = require('../models/Provider');
const Payment = require('../models/Payment');

/**
 * Get Dashboard Statistics
 */
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProviders = await User.countDocuments({ role: 'provider' });
    const totalServices = await Service.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalRevenue = (await Payment.find({ status: 'completed' }))
      .reduce((sum, p) => sum + p.amount, 0);

    const bookingStats = await Booking.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const recentBookings = await Booking.find()
      .populate('user service provider')
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).json({
      status: 'success',
      data: {
        totalUsers,
        totalProviders,
        totalServices,
        totalBookings,
        totalRevenue,
        bookingStats,
        recentBookings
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
 * Verify Provider
 */
const verifyProvider = async (req, res) => {
  try {
    const { providerId } = req.params;

    const provider = await Provider.findByIdAndUpdate(
      providerId,
      { isVerified: true },
      { new: true }
    );

    if (!provider) {
      return res.status(404).json({
        status: 'error',
        message: 'Provider not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Provider verified successfully',
      data: provider
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * Reject Provider
 */
const rejectProvider = async (req, res) => {
  try {
    const { providerId } = req.params;
    const { reason } = req.body;

    const provider = await Provider.findByIdAndUpdate(
      providerId,
      { 
        isVerified: false,
        isActive: false
      },
      { new: true }
    );

    if (!provider) {
      return res.status(404).json({
        status: 'error',
        message: 'Provider not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Provider rejected',
      data: provider
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * Get All Unverified Providers
 */
const getUnverifiedProviders = async (req, res) => {
  try {
    const providers = await Provider.find({ isVerified: false })
      .populate('userId', 'firstName lastName email phone')
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: 'success',
      data: providers
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * Manage Services
 */
const deactivateService = async (req, res) => {
  try {
    const { serviceId } = req.params;

    const service = await Service.findByIdAndUpdate(
      serviceId,
      { isActive: false },
      { new: true }
    );

    if (!service) {
      return res.status(404).json({
        status: 'error',
        message: 'Service not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Service deactivated',
      data: service
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * Suspend User Account
 */
const suspendUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const { reason } = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      { isActive: false },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'User account suspended',
      data: user.toJSON()
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * Activate User Account
 */
const activateUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findByIdAndUpdate(
      userId,
      { isActive: true },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'User account activated',
      data: user.toJSON()
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * Get Revenue Report
 */
const getRevenueReport = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    let query = { status: 'completed' };

    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const payments = await Payment.find(query);
    const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);

    const revenueByMethod = {};
    payments.forEach(p => {
      revenueByMethod[p.paymentMethod] = (revenueByMethod[p.paymentMethod] || 0) + p.amount;
    });

    res.status(200).json({
      status: 'success',
      data: {
        totalRevenue,
        totalTransactions: payments.length,
        revenueByPaymentMethod: revenueByMethod,
        avgTransaction: totalRevenue / payments.length
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

module.exports = {
  getDashboardStats,
  verifyProvider,
  rejectProvider,
  getUnverifiedProviders,
  deactivateService,
  suspendUser,
  activateUser,
  getRevenueReport
};
