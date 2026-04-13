import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingAPI, reviewAPI } from '../services/api';
import { authUtils } from '../utils/authUtils';
import { toast } from 'react-toastify';

/**
 * User Dashboard Page
 */
const UserDashboardPage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = authUtils.getUser();
    if (!currentUser) {
      navigate('/login');
      return;
    }

    if (currentUser.role !== 'user' && currentUser.role !== 'admin') {
      navigate('/');
      return;
    }

    setUser(currentUser);
    fetchBookings();
  }, [navigate]);

  const fetchBookings = async () => {
    try {
      const response = await bookingAPI.getMyBookings({ limit: 10, page: 1 });
      if (response.status === 'success') {
        setBookings(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">My Dashboard</h1>

      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-lg p-8 mb-8">
        <h2 className="text-3xl font-bold mb-2">Welcome back, {user.firstName}!</h2>
        <p className="text-primary-100">Here's what's happening with your bookings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Bookings List */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">My Bookings</h3>

            {loading ? (
              <p className="text-gray-600">Loading...</p>
            ) : bookings.length > 0 ? (
              <div className="space-y-4">
                {bookings.map(booking => (
                  <div 
                    key={booking._id} 
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition cursor-pointer"
                    onClick={() => navigate(`/booking/${booking._id}`)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-900">{booking.service?.name}</h4>
                        <p className="text-sm text-gray-600">
                          {new Date(booking.serviceDate).toLocaleDateString()}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        booking.status === 'completed' 
                          ? 'bg-green-100 text-green-800'
                          : booking.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : booking.status === 'cancelled'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-gray-600">{booking.provider?.firstName} {booking.provider?.lastName}</p>
                      <p className="text-lg font-semibold text-primary-600">₹{booking.finalPrice}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No bookings yet. <button 
                onClick={() => navigate('/services')}
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Browse services
              </button></p>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Profile Card */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Profile</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-600">Email</p>
                <p className="text-gray-900 font-medium">{user.email}</p>
              </div>
              <div>
                <p className="text-gray-600">Phone</p>
                <p className="text-gray-900 font-medium">{user.phone}</p>
              </div>
              <button 
                onClick={() => navigate('/edit-profile')}
                className="w-full bg-primary-600 text-white py-2 rounded-lg font-medium hover:bg-primary-700 transition mt-4"
              >
                Edit Profile
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button 
                onClick={() => navigate('/services')}
                className="w-full text-left px-4 py-2 text-primary-600 hover:bg-primary-50 rounded-lg font-medium transition"
              >
                Browse Services
              </button>
              <button 
                onClick={() => navigate('/bookings')}
                className="w-full text-left px-4 py-2 text-secondary-600 hover:bg-secondary-50 rounded-lg font-medium transition"
              >
                My Bookings
              </button>
              <button 
                onClick={() => navigate('/reviews')}
                className="w-full text-left px-4 py-2 text-yellow-600 hover:bg-yellow-50 rounded-lg font-medium transition"
              >
                My Reviews
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboardPage;
