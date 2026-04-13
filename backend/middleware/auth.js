/**
 * Authentication Middleware
 * Verifies JWT tokens and protects routes
 */

const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Verify JWT Token
 */
const verifyToken = (token, secret = process.env.JWT_SECRET) => {
  try {
    return jwt.verify(token, secret);
  } catch (error) {
    throw new Error('Invalid token');
  }
};

/**
 * Protect Routes - Verify JWT
 */
const protect = async (req, res, next) => {
  try {
    let token;

    // Check for token in headers
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        status: 'error',
        message: 'No token provided. Please login.'
      });
    }

    // Verify token
    const decoded = verifyToken(token);
    req.userId = decoded.id;
    req.user = await User.findById(decoded.id).lean();

    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'User not found'
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      status: 'error',
      message: error.message || 'Token verification failed'
    });
  }
};

/**
 * Role-based Authorization
 */
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Insufficient permissions.'
      });
    }
    next();
  };
};

/**
 * Optional Auth - Doesn't fail if no token
 */
const optionalAuth = async (req, res, next) => {
  try {
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      const token = req.headers.authorization.split(' ')[1];
      const decoded = verifyToken(token);
      req.userId = decoded.id;
      req.user = await User.findById(decoded.id).lean();
    }
  } catch (error) {
    console.log('Optional auth skipped:', error.message);
  }
  next();
};

module.exports = {
  protect,
  authorize,
  optionalAuth,
  verifyToken
};
