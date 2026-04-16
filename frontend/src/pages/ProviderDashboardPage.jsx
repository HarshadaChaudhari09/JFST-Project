import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { bookingAPI, providerAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { getStatusBadgeColor, formatStatusLabel } from "../utils/helpers";

/**
 * Provider Dashboard Page
 */
const ProviderDashboardPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (!user || user.role !== "provider") {
      navigate("/login");
      return;
    }

    fetchData();

    const interval = setInterval(() => {
      fetchBookings();
    }, 30000);

    return () => clearInterval(interval);
  }, [user, navigate]);

  const fetchBookings = async () => {
    try {
      const bookingsRes = await bookingAPI.getProviderBookings({
        limit: 10,
        page: 1,
      });
      if (bookingsRes.status === "success") {
        setBookings(bookingsRes.data);
      }
    } catch (error) {
      toast.error("Failed to fetch provider bookings");
    }
  };

  const defaultStats = {
    totalBookings: 0,
    completedBookings: 0,
    cancelledBookings: 0,
    pendingBookings: 0,
    totalEarnings: 0,
    avgRating: 0,
    totalRatings: 0,
    responseTime: 0,
    responseRate: 0,
    cancellationRate: 0,
    activeServices: 0,
  };

  const fetchStats = async () => {
    try {
      const statsRes = await providerAPI.getStats();
      if (statsRes.status === "success") {
        setStats(statsRes.data);
      } else {
        setStats(defaultStats);
      }
    } catch (error) {
      console.error("Provider stats fetch failed:", error);
      setStats(defaultStats);
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      await Promise.all([fetchBookings(), fetchStats()]);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Provider Dashboard
      </h1>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm mb-2">Total Bookings</p>
            <p className="text-3xl font-bold text-gray-900">
              {stats.totalBookings}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm mb-2">Completed</p>
            <p className="text-3xl font-bold text-green-600">
              {stats.completedBookings}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm mb-2">Total Earnings</p>
            <p className="text-3xl font-bold text-primary-600">
              ₹{stats.totalEarnings}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm mb-2">Rating</p>
            <p className="text-3xl font-bold text-yellow-600">
              {stats.avgRating.toFixed(1)}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm mb-2">Response Rate</p>
            <p className="text-3xl font-bold text-blue-600">
              {stats.responseRate}%
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Bookings */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Recent Bookings
          </h3>

          {loading ? (
            <p className="text-gray-600">Loading...</p>
          ) : bookings.length > 0 ? (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div
                  key={booking._id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {booking.service?.name}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {booking.user?.firstName} {booking.user?.lastName}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadgeColor(
                        booking.status,
                      )}`}
                    >
                      {formatStatusLabel(booking.status)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-sm text-gray-600">
                      {new Date(booking.serviceDate).toLocaleDateString()}
                    </p>
                    <p className="text-lg font-semibold text-primary-600">
                      ₹{booking.finalPrice}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">No bookings yet</p>
          )}
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Quick Actions
            </h3>
            <div className="space-y-2">
              <button
                onClick={() => navigate("/add-service")}
                className="w-full bg-primary-600 text-white py-2 rounded-lg font-medium hover:bg-primary-700 transition"
              >
                Add New Service
              </button>
              <button
                onClick={() => navigate("/my-services")}
                className="w-full bg-secondary-600 text-white py-2 rounded-lg font-medium hover:bg-secondary-700 transition"
              >
                Manage Services
              </button>
              <button
                onClick={() =>
                  setRefreshing(true) ||
                  fetchData().finally(() => setRefreshing(false))
                }
                className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
                disabled={refreshing}
              >
                {refreshing ? "Refreshing..." : "Refresh Bookings"}
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Profile</h3>
            <button
              onClick={() => navigate("/edit-profile")}
              className="w-full text-primary-600 bg-primary-50 py-2 rounded-lg font-medium hover:bg-primary-100 transition"
            >
              Edit Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderDashboardPage;
