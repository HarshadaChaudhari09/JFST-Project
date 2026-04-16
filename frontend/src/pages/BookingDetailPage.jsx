import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  formatCurrency,
  formatDate,
  formatTime,
  getStatusBadgeColor,
  formatStatusLabel,
} from "../utils/helpers";
import { bookingAPI } from "../services/api";

/**
 * Booking Detail Page Component
 * Shows complete booking information and allows status updates
 */
const BookingDetailPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [activeTab, setActiveTab] = useState("details");
  const [cancelReason, setCancelReason] = useState("");
  const [showCancelModal, setShowCancelModal] = useState(false);

  useEffect(() => {
    fetchBookingDetails();
    const interval = setInterval(fetchBookingDetails, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, [bookingId]);

  const fetchBookingDetails = async () => {
    try {
      const response = await bookingAPI.getBookingById(bookingId);
      setBooking(response.data);
    } catch (err) {
      toast.error(
        err.response?.message ||
          err.message ||
          "Failed to load booking details",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus) => {
    if (!window.confirm(`Update booking status to ${newStatus}?`)) return;

    try {
      setUpdating(true);
      await bookingAPI.updateBookingStatus(bookingId, { status: newStatus });
      toast.success(`Booking ${newStatus} successfully`);
      fetchBookingDetails();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update booking");
    } finally {
      setUpdating(false);
    }
  };

  const handleCancelBooking = async () => {
    if (!cancelReason.trim()) {
      toast.error("Please provide a reason for cancellation");
      return;
    }

    try {
      setUpdating(true);
      await bookingAPI.cancelBooking(bookingId, cancelReason);
      toast.success("Booking cancelled successfully");
      setShowCancelModal(false);
      fetchBookingDetails();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to cancel booking");
    } finally {
      setUpdating(false);
    }
  };

  const handlePayNow = () => {
    navigate(`/payment/${bookingId}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-red-50 rounded-lg p-4 text-red-800">
          Booking not found
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <button
              onClick={() => navigate(-1)}
              className="text-primary hover:text-primary-dark mb-2"
            >
              ← Back
            </button>
            <h1 className="text-3xl font-bold">Booking Details</h1>
            <p className="text-gray-600">ID: {booking._id}</p>
          </div>
          <div
            className={`px-6 py-3 rounded-lg font-semibold ${getStatusBadgeColor(
              booking.status,
            )}`}
          >
            {formatStatusLabel(booking.status)}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-8 border-b mb-8">
          <button
            onClick={() => setActiveTab("details")}
            className={`pb-4 px-2 font-semibold transition ${
              activeTab === "details"
                ? "border-b-2 border-primary text-primary"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Details
          </button>
          <button
            onClick={() => setActiveTab("timeline")}
            className={`pb-4 px-2 font-semibold transition ${
              activeTab === "timeline"
                ? "border-b-2 border-primary text-primary"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Timeline
          </button>
        </div>

        {/* Details Tab */}
        {activeTab === "details" && (
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              {/* Service Details */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-xl font-bold mb-4">Service Details</h2>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Service</span>
                    <span className="font-semibold">
                      {booking.service?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Category</span>
                    <span className="font-semibold">
                      {booking.service?.category}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Price</span>
                    <span className="font-semibold">
                      {formatCurrency(booking.service?.basePrice)}/hr
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duration</span>
                    <span className="font-semibold">
                      {booking.service?.duration} hours
                    </span>
                  </div>
                </div>
              </div>

              {/* Provider Details */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-xl font-bold mb-4">Provider Details</h2>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full mr-4"></div>
                  <div>
                    <p className="font-semibold">
                      {booking.provider?.firstName} {booking.provider?.lastName}
                    </p>
                    <p className="text-sm text-gray-600">
                      {booking.provider?.email}
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm">
                    <span className="text-gray-600">Phone:</span>{" "}
                    <span className="font-semibold">
                      {booking.provider?.phone}
                    </span>
                  </p>
                  <p className="text-sm">
                    <span className="text-gray-600">Rating:</span>{" "}
                    <span className="font-semibold">
                      ⭐ {booking.provider?.rating || "N/A"}
                    </span>
                  </p>
                </div>
              </div>

              {/* Booking Schedule */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-xl font-bold mb-4">Booking Schedule</h2>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date</span>
                    <span className="font-semibold">
                      {formatDate(booking.serviceDate)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time Slot</span>
                    <span className="font-semibold">
                      {booking.timeSlot?.start && booking.timeSlot?.end
                        ? `${booking.timeSlot.start} - ${booking.timeSlot.end}`
                        : booking.timeSlot || "Not scheduled"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Location</span>
                    <span className="font-semibold">
                      {booking.location?.street || booking.location?.city
                        ? `${booking.location?.street ? booking.location.street + ", " : ""}${booking.location?.city || ""}${booking.location?.state ? ", " + booking.location.state : ""}`
                        : booking.location || "Not specified"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Payment Details */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-xl font-bold mb-4">Payment Details</h2>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Amount</span>
                    <span className="font-semibold">
                      {formatCurrency(
                        booking.amount || booking.service?.basePrice,
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Payment Method</span>
                    <span className="font-semibold">
                      {booking.paymentMethod || "Pending"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Payment Status</span>
                    <span
                      className={`font-semibold ${
                        booking.paymentStatus === "completed"
                          ? "text-green-600"
                          : "text-orange-600"
                      }`}
                    >
                      {formatStatusLabel(booking.paymentStatus) || "Pending"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions Sidebar */}
            <div>
              <div className="bg-white rounded-lg shadow-lg p-6 sticky top-4">
                <h3 className="font-bold text-lg mb-4">Actions</h3>

                {booking.paymentStatus !== "completed" && (
                  <button
                    onClick={handlePayNow}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition mb-3"
                  >
                    Pay Now
                  </button>
                )}

                {booking.status === "pending" && (
                  <>
                    <button
                      onClick={() => handleStatusUpdate("confirmed")}
                      disabled={updating}
                      className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold transition mb-3 disabled:opacity-50"
                    >
                      Confirm Booking
                    </button>
                    <button
                      onClick={() => setShowCancelModal(true)}
                      disabled={updating}
                      className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-semibold transition disabled:opacity-50"
                    >
                      Cancel Booking
                    </button>
                  </>
                )}

                {booking.status === "completed" && (
                  <button
                    onClick={() => navigate(`/review/${bookingId}`)}
                    className="w-full bg-primary hover:bg-primary-dark text-white py-2 rounded-lg font-semibold transition"
                  >
                    Write Review
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Timeline Tab */}
        {activeTab === "timeline" && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-6">Booking Timeline</h2>
            <div className="space-y-4">
              {[
                { status: "Booking Created", timestamp: booking.createdAt },
                {
                  status: "Payment Initiated",
                  timestamp: booking.paymentInitiatedAt,
                },
                {
                  status: "Payment Completed",
                  timestamp: booking.paymentCompletedAt,
                },
                { status: "Service Completed", timestamp: booking.completedAt },
              ].map((event, index) => (
                <div key={index} className="flex items-start">
                  <div
                    className={`w-4 h-4 mt-2 rounded-full mr-4 ${
                      event.timestamp ? "bg-green-600" : "bg-gray-300"
                    }`}
                  ></div>
                  <div>
                    <p className="font-semibold">{event.status}</p>
                    {event.timestamp && (
                      <p className="text-sm text-gray-600">
                        {formatDate(event.timestamp)} at{" "}
                        {formatTime(event.timestamp)}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Cancel Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-sm w-full p-6">
            <h2 className="text-xl font-bold mb-4">Cancel Booking</h2>
            <p className="text-gray-600 mb-4">
              Are you sure you want to cancel this booking? Please provide a
              reason.
            </p>
            <textarea
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              placeholder="Reason for cancellation..."
              className="w-full border rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-primary"
              rows="4"
            />
            <div className="flex space-x-3">
              <button
                onClick={() => setShowCancelModal(false)}
                disabled={updating}
                className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-50 transition disabled:opacity-50"
              >
                Keep Booking
              </button>
              <button
                onClick={handleCancelBooking}
                disabled={updating}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-semibold transition disabled:opacity-50"
              >
                {updating ? "Cancelling..." : "Cancel Booking"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingDetailPage;
