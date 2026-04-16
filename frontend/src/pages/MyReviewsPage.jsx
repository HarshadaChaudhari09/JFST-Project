import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { reviewAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { formatDate } from "../utils/helpers";

const MyReviewsPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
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

    fetchReviews();
  }, [user, navigate]);

  const fetchReviews = async () => {
    try {
      const response = await reviewAPI.getMyReviews({ limit: 20, page: 1 });
      if (response.status === "success") {
        setReviews(response.data);
      }
    } catch (error) {
      toast.error(
        error.response?.message || error.message || "Failed to fetch reviews",
      );
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">My Reviews</h1>
          <p className="text-gray-600 mt-2">
            See all reviews you’ve submitted for completed services.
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
        <p className="text-gray-600">Loading reviews...</p>
      ) : reviews.length > 0 ? (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review._id}
              className="bg-white rounded-lg shadow border border-gray-200 p-5"
            >
              <div className="flex justify-between items-start gap-4 mb-4">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    {review.service?.name || "Service review"}
                  </h2>
                  <p className="text-sm text-gray-600">
                    Reviewed on {formatDate(review.createdAt)}
                  </p>
                </div>
                <span className="text-sm font-semibold text-primary-700">
                  {review.rating}/5
                </span>
              </div>
              <p className="text-gray-700 font-medium mb-3">
                {review.title || "No title provided"}
              </p>
              <p className="text-gray-600 mb-4">{review.comment}</p>
              <div className="text-sm text-gray-500">
                <p>
                  Provider: {review.provider?.firstName}{" "}
                  {review.provider?.lastName}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow p-6 text-gray-600">
          No reviews yet. Write a review after completing a booking.
        </div>
      )}
    </div>
  );
};

export default MyReviewsPage;
