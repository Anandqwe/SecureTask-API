/**
 * src/middleware/error.middleware.js
 * Central error handling middleware.
 * Catches all errors thrown or passed via next() and returns a consistent response.
 */

const logger = require('../utils/logger');
const ApiResponse = require('../utils/ApiResponse');

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, _req, res, _next) => {
  // Default values
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // Log the error
  if (statusCode >= 500) {
    logger.error(`💥 ${statusCode} — ${message}`, { stack: err.stack });
  } else {
    logger.warn(`⚠️  ${statusCode} — ${message}`);
  }

  // Prisma-specific errors
  if (err.code === 'P2002') {
    statusCode = 409;
    message = 'A record with this value already exists.';
  }

  if (err.code === 'P2025') {
    statusCode = 404;
    message = 'Record not found.';
  }

  // Hide internal details in production
  if (process.env.NODE_ENV === 'production' && statusCode === 500) {
    message = 'Something went wrong. Please try again later.';
  }

  return ApiResponse.error(res, statusCode, message);
};

module.exports = errorHandler;
