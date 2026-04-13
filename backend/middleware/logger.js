/**
 * Logging Middleware
 * Logs all incoming requests
 */

const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const { method, originalUrl, ip } = req;

  console.log(`[${timestamp}] ${method} ${originalUrl} - IP: ${ip}`);

  // Log response details
  res.on('finish', () => {
    console.log(`[${timestamp}] Response: ${res.statusCode}`);
  });

  next();
};

module.exports = { logger };
