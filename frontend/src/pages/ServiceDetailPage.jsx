import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import StarRatings from "react-star-ratings";
import { serviceAPI, bookingAPI, reviewAPI } from "../services/api";
import Modal from "../components/Modal";
import { authUtils } from "../utils/authUtils";

/**
 * Service Detail Page
 */
const ServiceDetailPage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingData, setBookingData] = useState({
    serviceDate: "",
    timeSlot: { start: "09:00", end: "10:00" },
    location: "",
    description: "",
  });
  const user = authUtils.getUser();

  useEffect(() => {
    fetchServiceDetails();
    fetchReviews();
  }, [serviceId]);

  const fetchServiceDetails = async () => {
    try {
      const response = await serviceAPI.getServiceById(serviceId);
      if (response.status === "success") {
        setService(response.data);
      }
    } catch (error) {
      toast.error("Failed to fetch service details");
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await reviewAPI.getServiceReviews(serviceId, {
        limit: 5,
        page: 1,
      });
      if (response.status === "success") {
        setReviews(response.data);
      }
    } catch (error) {
      console.log("Failed to fetch reviews");
    }
  };

  const handleBooking = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (user.role !== "user") {
      toast.error("Only customers can book services");
      return;
    }

    if (!bookingData.serviceDate) {
      toast.error("Please select a date for the service");
      return;
    }

    if (!bookingData.location) {
      toast.error("Please enter a service location");
      return;
    }

    try {
      const response = await bookingAPI.createBooking({
        serviceId,
        serviceDate: bookingData.serviceDate,
        timeSlot: bookingData.timeSlot,
        location: bookingData.location,
        description: bookingData.description,
      });

      if (response.status === "success") {
        toast.success("Booking created successfully!");
        navigate(`/booking/${response.data._id}`);
      }
    } catch (error) {
      toast.error(error.message || "Booking failed");
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  if (!service) {
    return <div className="text-center py-12">Service not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Image */}
          <div className="h-96 bg-gray-300 rounded-lg overflow-hidden mb-6">
            <img
              src={service.image || "https://via.placeholder.com/600x400"}
              alt={service.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Service Info */}
          <div className="mb-6">
            <span className="inline-block bg-primary-100 text-primary-800 text-sm font-semibold px-3 py-1 rounded mb-3">
              {service.category}
            </span>
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              {service.name}
            </h1>
            <p className="text-gray-700 text-lg mb-4">{service.description}</p>

            {/* Provider Info */}
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <p className="text-sm text-gray-600 mb-2">Service Provider</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">
                    {service.provider?.firstName} {service.provider?.lastName}
                  </p>
                  <div className="flex items-center gap-2">
                    <StarRatings
                      rating={service.provider?.rating || 0}
                      starDimension="16px"
                      starSpacing="2px"
                      starRatedColor="#f59e0b"
                    />
                    <span className="text-sm text-gray-600">
                      ({service.provider?.totalRatings || 0} reviews)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Duration */}
          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Service Duration</p>
            <p className="text-2xl font-bold text-gray-900">
              {service.duration} minutes
            </p>
          </div>

          {/* Reviews */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Customer Reviews
            </h2>
            {reviews.length > 0 ? (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div
                    key={review._id}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-semibold text-gray-900">
                          {review.reviewer?.firstName}{" "}
                          {review.reviewer?.lastName}
                        </p>
                        <StarRatings
                          rating={review.rating}
                          starDimension="14px"
                          starSpacing="2px"
                          starRatedColor="#f59e0b"
                        />
                      </div>
                      <span className="text-sm text-gray-600">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No reviews yet</p>
            )}
          </div>
        </div>

        {/* Booking Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
            {/* Price */}
            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-1">Price</p>
              <p className="text-4xl font-bold text-primary-600 mb-2">
                ₹{service.dynamicPrice}
              </p>
              <p className="text-sm text-gray-600">
                for {service.duration} minutes
              </p>
            </div>

            {/* Book Button */}
            <button
              onClick={() => setShowBookingModal(true)}
              className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition mb-4"
            >
              Book Now
            </button>

            {/* Additional Info */}
            <div className="space-y-3 border-t pt-4">
              <div>
                <p className="text-xs text-gray-600 uppercase font-semibold mb-1">
                  Availability
                </p>
                <p className="text-sm text-gray-900">
                  {service.availability?.monday?.available
                    ? "Available Mon-Sun"
                    : "Check availability"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <Modal
        isOpen={showBookingModal}
        title="Book This Service"
        type="confirm"
        onConfirm={handleBooking}
        onCancel={() => setShowBookingModal(false)}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Service Date
            </label>
            <input
              type="date"
              value={bookingData.serviceDate}
              onChange={(e) =>
                setBookingData({
                  ...bookingData,
                  serviceDate: e.target.value,
                })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              min={new Date().toISOString().split("T")[0]}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location
            </label>
            <input
              type="text"
              value={bookingData.location}
              onChange={(e) =>
                setBookingData({
                  ...bookingData,
                  location: e.target.value,
                })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              placeholder="Your address"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Details
            </label>
            <textarea
              value={bookingData.description}
              onChange={(e) =>
                setBookingData({
                  ...bookingData,
                  description: e.target.value,
                })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              rows="3"
              placeholder="Any special requirements..."
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ServiceDetailPage;
