import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { bookingAPI, reviewAPI } from "../services/api";
import { formatDate } from "../utils/helpers";

const ReviewPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchBooking();
  }, [bookingId]);

  const fetchBooking = async () => {
    try {
      const response = await bookingAPI.getBookingById(bookingId);
      setBooking(response.data);
    } catch (error) {
      toast.error(
        error.response?.message || error.message || "Failed to load booking",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!title.trim() || !comment.trim()) {
      toast.error("Please add both a title and a comment");
      return;
    }

    try {
      setSubmitting(true);
      await reviewAPI.createReview({
        bookingId,
        rating,
        qualityRating: rating,
        behaviorRating: rating,
        timelinessRating: rating,
        title,
        comment,
      });
      toast.success("Review submitted successfully");
      navigate("/my-reviews");
    } catch (error) {
      toast.error(error.response?.message || "Failed to submit review");
    } finally {
      setSubmitting(false);
    }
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
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-red-50 rounded-lg border border-red-200 p-6 text-red-800">
          Booking details could not be loaded.
        </div>
      </div>
    );
  }

  if (booking.status !== "completed") {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-yellow-50 rounded-lg border border-yellow-200 p-6 text-yellow-800">
          Reviews can only be submitted after the booking is completed.
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="text-primary hover:text-primary-dark mb-4"
      >
        ← Back
      </button>

      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-3xl font-bold mb-4">Write a Review</h1>
        <p className="text-gray-600 mb-6">
          Review your completed booking for{" "}
          <span className="font-semibold">{booking.service?.name}</span>.
          Service date: {formatDate(booking.serviceDate)}.
        </p>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rating
            </label>
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {[5, 4, 3, 2, 1].map((value) => (
                <option key={value} value={value}>
                  {value} Star{value > 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Short summary of your experience"
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Comment
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={6}
              placeholder="Share your experience in detail"
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit Review"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewPage;
