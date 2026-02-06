/**
 * src/middleware/validate.middleware.js
 * Express-validator result checker middleware.
 * Returns 400 with structured errors if validation fails.
 */

const { validationResult } = require('express-validator');
const ApiResponse = require('../utils/ApiResponse');

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const extractedErrors = errors.array().map((err) => ({
      field: err.path,
      message: err.msg,
    }));

    return ApiResponse.error(res, 400, 'Validation failed', extractedErrors);
  }

  next();
};

module.exports = validate;
