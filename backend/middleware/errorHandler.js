/**
 * Global Error Handler Middleware
 * Catches and formats all application errors
 */

const errorHandler = (err, req, res, next) => {
  // Log error details
  console.error('Error:', {
    message: err.message,
    status: err.status || 500,
    stack: err.stack
  });

  // Default error
  let error = {
    status: err.status || 500,
    message: err.message || 'Internal Server Error'
  };

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors)
      .map(e => e.message)
      .join(', ');
    error = { status: 400, message: `Validation Error: ${messages}` };
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    error = { status: 400, message: `${field} already exists` };
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    error = { status: 401, message: 'Invalid token' };
  }

  if (err.name === 'TokenExpiredError') {
    error = { status: 401, message: 'Token expired' };
  }

  // Custom API error
  if (err.isOperational) {
    return res.status(error.status).json({
      status: 'error',
      message: error.message
    });
  }

  // Unexpected error
  res.status(error.status || 500).json({
    status: 'error',
    message: process.env.NODE_ENV === 'production'
      ? 'Something went wrong'
      : error.message
  });
};

module.exports = errorHandler;
