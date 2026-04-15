import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { serviceAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { PencilIcon, TrashIcon, PlusIcon } from '@heroicons/react/24/outline';

/**
 * My Services Page - For Providers
 */
const MyServicesPage = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  // Check if user is a provider
  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'provider') {
      navigate('/');
      return;
    }

    fetchServices();
  }, [isAuthenticated, user, navigate]);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const response = await serviceAPI.getServicesByProvider(user?._id);
      
      if (response.status === 'success') {
        setServices(response.data);
      } else if (Array.isArray(response)) {
        // Handle if response directly returns array
        setServices(response);
      }
    } catch (error) {
      toast.error('Failed to fetch services');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (serviceId) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      setDeleting(serviceId);
      try {
        const response = await serviceAPI.deleteService(serviceId);
        
        if (response.status === 'success') {
          toast.success('Service deleted successfully!');
          setServices(services.filter(s => s._id !== serviceId));
        } else {
          toast.error(response.message || 'Failed to delete service');
        }
      } catch (error) {
        toast.error(error.message || 'Failed to delete service');
      } finally {
        setDeleting(null);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Services</h1>
            <p className="text-gray-600 mt-2">Manage all your services here</p>
          </div>
          <Link
            to="/add-service"
            className="flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition"
          >
            <PlusIcon className="w-5 h-5" />
            Add New Service
          </Link>
        </div>

        {/* Services Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-gray-600">Loading services...</p>
          </div>
        ) : services.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <div className="text-6xl mb-4">📦</div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">No Services Yet</h2>
            <p className="text-gray-600 mb-6">Start by adding your first service to get customers</p>
            <Link
              to="/add-service"
              className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition"
            >
              Create Your First Service
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(service => (
              <div
                key={service._id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
              >
                {/* Service Image */}
                <div className="h-40 bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-4xl">
                  {service.image ? (
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    '🔧'
                  )}
                </div>

                {/* Service Details */}
                <div className="p-4">
                  <div className="mb-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
                      <span className="px-3 py-1 bg-primary-100 text-primary-800 text-xs font-medium rounded-full">
                        {service.category}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {service.description}
                    </p>
                  </div>

                  {/* Price and Duration */}
                  <div className="grid grid-cols-2 gap-2 mb-4 pb-4 border-b border-gray-200">
                    <div>
                      <p className="text-xs text-gray-500 uppercase">Price</p>
                      <p className="text-lg font-bold text-primary-600">₹{service.basePrice}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase">Duration</p>
                      <p className="text-lg font-bold text-gray-900">{service.duration}min</p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-2 mb-4 pb-4 border-b border-gray-200">
                    <div>
                      <p className="text-xs text-gray-500">Rating</p>
                      <p className="text-sm font-semibold text-yellow-500">
                        {'⭐'.repeat(Math.round(service.rating || 0))}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Reviews</p>
                      <p className="text-sm font-semibold">{service.totalReviews || 0}</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Link
                      to={`/edit-service/${service._id}`}
                      className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg font-medium hover:bg-blue-100 transition flex items-center justify-center gap-2"
                    >
                      <PencilIcon className="w-4 h-4" />
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(service._id)}
                      disabled={deleting === service._id}
                      className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg font-medium hover:bg-red-100 transition flex items-center justify-center gap-2 disabled:bg-gray-100 disabled:text-gray-400"
                    >
                      <TrashIcon className="w-4 h-4" />
                      {deleting === service._id ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyServicesPage;
