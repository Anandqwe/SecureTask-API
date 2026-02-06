/**
 * src/utils/ApiResponse.js
 * Standardized API response wrapper for consistent JSON output.
 */

class ApiResponse {
  /**
   * Send a success response.
   * @param {import('express').Response} res
   * @param {number} statusCode
   * @param {string} message
   * @param {*} data
   */
  static success(res, statusCode = 200, message = 'Success', data = null) {
    const response = {
      success: true,
      message,
    };
    if (data !== null) response.data = data;
    return res.status(statusCode).json(response);
  }

  /**
   * Send an error response.
   * @param {import('express').Response} res
   * @param {number} statusCode
   * @param {string} message
   * @param {*} errors
   */
  static error(res, statusCode = 500, message = 'Internal Server Error', errors = null) {
    const response = {
      success: false,
      message,
    };
    if (errors !== null) response.errors = errors;
    return res.status(statusCode).json(response);
  }
}

module.exports = ApiResponse;
