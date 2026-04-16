import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { bookingAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { getStatusBadgeColor, formatStatusLabel } from "../utils/helpers";

const MyBookingsPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (user.role !== "user" && user.role !== "admin") {
      navigate("/");
      return;
    }

    fetchBookings();
  }, [user, navigate]);

  const fetchBookings = async () => {
    try {
      const response = await bookingAPI.getMyBookings({ limit: 20, page: 1 });
      if (response.status === "success") {
        setBookings(response.data);
      }
    } catch (error) {
      toast.error("Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">My Bookings</h1>
          <p className="text-gray-600 mt-2">
            View and manage your current and past bookings.
          </p>
        </div>
        <button
          onClick={() => navigate("/services")}
          className="bg-primary-600 text-white px-5 py-3 rounded-lg font-medium hover:bg-primary-700 transition"
        >
          Browse Services
        </button>
      </div>

      {loading ? (
        <p className="text-gray-600">Loading bookings...</p>
      ) : bookings.length > 0 ? (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition"
            >
              <div
                className="flex flex-col sm:flex-row justify-between gap-4 cursor-pointer"
                onClick={() => navigate(`/booking/${booking._id}`)}
              >
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    {booking.service?.name}
                  </h2>
                  <p className="text-gray-600">
                    {booking.provider?.firstName} {booking.provider?.lastName}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadgeColor(booking.status)}`}
                  >
                    {formatStatusLabel(booking.status)}
                  </span>
                  <span className="text-gray-600">₹{booking.finalPrice}</span>
                </div>
              </div>
              <div className="mt-4 flex flex-col sm:flex-row justify-between gap-4 text-sm text-gray-600">
                <span>
                  {new Date(booking.serviceDate).toLocaleDateString()}
                </span>
                <span>{booking.service?.category || "General"}</span>
              </div>
              {booking.status === "completed" && (
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={() => navigate(`/review/${booking._id}`)}
                    className="bg-primary-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-700 transition"
                  >
                    Write Review
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow p-6 text-gray-600">
          You do not have any bookings yet. Start by browsing services.
        </div>
      )}
    </div>
  );
};

export default MyBookingsPage;
