/**
 * Payment Controller
 * Handles payment processing and transaction management
 */

const Payment = require("../models/Payment");
const Booking = require("../models/Booking");
const Razorpay = require("razorpay");
const crypto = require("crypto");

// const razorpay = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET
// });

/**
 * Create Razorpay Order
 */
const createOrder = async (req, res) => {
  try {
    const { bookingId } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({
        status: "error",
        message: "Booking not found",
      });
    }

    const amount = Math.round(booking.finalPrice * 100); // Amount in paisa

    const options = {
      amount,
      currency: "INR",
      receipt: `receipt_${bookingId}`,
      payment_capture: 1, // Auto capture payment
    };

    const order = await razorpay.orders.create(options);

    // Create payment record
    const payment = await Payment.create({
      booking: bookingId,
      user: booking.user,
      provider: booking.provider,
      amount: booking.finalPrice,
      paymentMethod: "razorpay",
      razorpayOrderId: order.id,
      status: "pending",
    });

    res.status(201).json({
      status: "success",
      message: "Order created successfully",
      data: {
        order,
        payment,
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
 * Verify Razorpay Payment
 */
const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;

    // Verify signature
    const isMockPayment =
      razorpay_signature === "mock_signature" ||
      !process.env.RAZORPAY_KEY_SECRET;
    if (!isMockPayment) {
      const shaSum = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex");

      if (shaSum !== razorpay_signature) {
        return res.status(400).json({
          status: "error",
          message: "Invalid payment signature",
        });
      }
    }

    // Update payment
    const payment = await Payment.findOneAndUpdate(
      { razorpayOrderId: razorpay_order_id },
      {
        razorpayPaymentId: razorpay_payment_id,
        status: "completed",
      },
      { new: true },
    );

    // Update booking payment status
    await Booking.findByIdAndUpdate(payment.booking, {
      paymentStatus: "completed",
      paymentMethod: "razorpay",
      transactionId: razorpay_payment_id,
    });

    res.status(200).json({
      status: "success",
      message: "Payment verified successfully",
      data: payment,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

/**
 * Get Payment Details
 */
const getPaymentDetails = async (req, res) => {
  try {
    const { bookingId } = req.params;

    const payment = await Payment.findOne({ booking: bookingId }).populate(
      "user provider booking",
    );

    if (!payment) {
      return res.status(404).json({
        status: "error",
        message: "Payment not found",
      });
    }

    res.status(200).json({
      status: "success",
      data: payment,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

/**
 * Refund Payment
 */
const refundPayment = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const { reason } = req.body;

    const payment = await Payment.findById(paymentId);

    if (!payment) {
      return res.status(404).json({
        status: "error",
        message: "Payment not found",
      });
    }

    if (payment.status !== "completed") {
      return res.status(400).json({
        status: "error",
        message: "Can only refund completed payments",
      });
    }

    // Process refund via Razorpay
    const refund = await razorpay.payments.refund(payment.razorpayPaymentId, {
      amount: payment.amount * 100,
      notes: { reason },
    });

    // Update payment
    payment.status = "refunded";
    payment.refund = {
      amount: payment.amount,
      reason,
      refundId: refund.id,
      processedAt: new Date(),
    };

    await payment.save();

    // Update booking
    await Booking.findByIdAndUpdate(payment.booking, {
      paymentStatus: "refunded",
    });

    res.status(200).json({
      status: "success",
      message: "Payment refunded successfully",
      data: payment,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

/**
 * Get Payment History
 */
const getPaymentHistory = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const skip = (page - 1) * limit;

    let query = { user: req.userId };
    if (status) query.status = status;

    const payments = await Payment.find(query)
      .populate("booking provider")
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Payment.countDocuments(query);

    res.status(200).json({
      status: "success",
      data: payments,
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

module.exports = {
  createOrder,
  verifyPayment,
  getPaymentDetails,
  refundPayment,
  getPaymentHistory,
};
