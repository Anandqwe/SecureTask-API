/**
 * src/utils/catchAsync.js
 * Wraps async route handlers to automatically catch and forward errors
 * to the Express error-handling middleware.
 */

const catchAsync = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

module.exports = catchAsync;
