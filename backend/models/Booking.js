/**
 * Booking Model
 * Stores booking information and status
 */

const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    bookingNumber: {
      type: String,
      unique: true,
      default: function () {
        return `BK${Date.now()}${Math.floor(Math.random() * 10000)}`;
      },
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },
    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    serviceDate: {
      type: Date,
      required: true,
    },
    timeSlot: {
      start: String, // HH:MM format
      end: String,
    },
    duration: {
      type: Number,
      default: 60, // in minutes
    },
    location: {
      street: String,
      city: String,
      state: String,
      postalCode: String,
      country: String,
    },
    description: String,
    price: {
      type: Number,
      required: true,
    },
    finalPrice: {
      type: Number,
      default: function () {
        return this.price;
      },
    },
    discount: {
      type: Number,
      default: 0,
    },
    tax: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "confirmed",
        "in-progress",
        "completed",
        "cancelled",
      ],
      default: "pending",
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "completed", "failed", "refunded"],
      default: "pending",
    },
    paymentMethod: {
      type: String,
      enum: ["razorpay", "stripe", "wallet", "cash"],
      default: undefined,
      set: (value) => (value === null ? undefined : value),
    },
    transactionId: String,
    notes: String,
    cancellationReason: String,
    cancelledBy: {
      type: String,
      enum: ["user", "provider", "admin"],
    },
    cancelledAt: Date,
    completedAt: Date,
    acceptedAt: Date,
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

// Index for queries
bookingSchema.index({ user: 1, createdAt: -1 });
bookingSchema.index({ provider: 1, status: 1 });
bookingSchema.index({ serviceDate: 1 });

module.exports = mongoose.model("Booking", bookingSchema);
