/**
 * Review Routes
 */

const express = require("express");
const router = express.Router();
const reviewController = require("../controllers/reviewController");
const { protect, authorize, optionalAuth } = require("../middleware/auth");

// Create review (protected - user only)
router.post("/", protect, authorize("user"), reviewController.createReview);

// Get current user reviews
router.get(
  "/my-reviews",
  protect,
  authorize("user"),
  reviewController.getMyReviews,
);

// Get reviews for service
router.get(
  "/service/:serviceId",
  optionalAuth,
  reviewController.getServiceReviews,
);

// Get provider reviews
router.get(
  "/provider/:providerId",
  optionalAuth,
  reviewController.getProviderReviews,
);

// Update review (protected)
router.put("/:id", protect, reviewController.updateReview);

// Delete review (protected)
router.delete("/:id", protect, reviewController.deleteReview);

// Add provider response (protected - provider only)
router.post(
  "/:reviewId/response",
  protect,
  reviewController.addProviderResponse,
);

module.exports = router;
