/**
 * Input Validation Service
 * Common validation utilities for forms
 */

/**
 * Validate registration form
 */
export const validateRegisterForm = (formData) => {
  const errors = {};

  if (!formData.firstName?.trim()) {
    errors.firstName = 'First name is required';
  }

  if (!formData.lastName?.trim()) {
    errors.lastName = 'Last name is required';
  }

  if (!formData.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = 'Invalid email format';
  }

  if (!formData.phone?.trim()) {
    errors.phone = 'Phone is required';
  } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\D/g, ''))) {
    errors.phone = 'Invalid phone number (must be 10 digits)';
  }

  if (!formData.password) {
    errors.password = 'Password is required';
  } else if (formData.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
    errors.password = 'Password must contain uppercase, lowercase, and number';
  }

  if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  if (!formData.role) {
    errors.role = 'Please select a role';
  }

  return errors;
};

/**
 * Validate login form
 */
export const validateLoginForm = (formData) => {
  const errors = {};

  if (!formData.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = 'Invalid email format';
  }

  if (!formData.password) {
    errors.password = 'Password is required';
  }

  return errors;
};

/**
 * Validate profile update form
 */
export const validateProfileForm = (formData) => {
  const errors = {};

  if (!formData.firstName?.trim()) {
    errors.firstName = 'First name is required';
  }

  if (!formData.lastName?.trim()) {
    errors.lastName = 'Last name is required';
  }

  if (!formData.phone?.trim()) {
    errors.phone = 'Phone is required';
  } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\D/g, ''))) {
    errors.phone = 'Invalid phone number';
  }

  if (formData.address && formData.address.length > 500) {
    errors.address = 'Address must be less than 500 characters';
  }

  return errors;
};

/**
 * Validate booking form
 */
export const validateBookingForm = (formData) => {
  const errors = {};

  if (!formData.serviceDate) {
    errors.serviceDate = 'Service date is required';
  } else if (new Date(formData.serviceDate) < new Date()) {
    errors.serviceDate = 'Service date must be in the future';
  }

  if (!formData.timeSlot?.trim()) {
    errors.timeSlot = 'Time slot is required';
  }

  if (!formData.location?.trim()) {
    errors.location = 'Location is required';
  }

  return errors;
};

/**
 * Validate review form
 */
export const validateReviewForm = (formData) => {
  const errors = {};

  if (!formData.rating) {
    errors.rating = 'Rating is required';
  } else if (formData.rating < 1 || formData.rating > 5) {
    errors.rating = 'Rating must be between 1 and 5';
  }

  if (formData.comment && formData.comment.length > 1000) {
    errors.comment = 'Comment must be less than 1000 characters';
  }

  return errors;
};

/**
 * Check if form has errors
 */
export const hasErrors = (errors) => {
  return Object.keys(errors).length > 0;
};

/**
 * Get first error message
 */
export const getFirstError = (errors) => {
  const firstKey = Object.keys(errors)[0];
  return firstKey ? errors[firstKey] : null;
};
