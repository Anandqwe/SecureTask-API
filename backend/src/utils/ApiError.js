/**
 * src/utils/ApiError.js
 * Custom error class for operational API errors.
 * Used by the central error handler to distinguish expected vs unexpected errors.
 */

class ApiError extends Error {
  /**
   * @param {number} statusCode — HTTP status code
   * @param {string} message    — Human-readable error message
   * @param {boolean} isOperational — true = expected error (bad input, not found, etc.)
   */
  constructor(statusCode, message, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';

    // Capture stack trace, excluding constructor call from trace
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = ApiError;
