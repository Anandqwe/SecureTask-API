/**
 * src/middleware/role.middleware.js
 * Role-Based Access Control (RBAC) middleware.
 * Restricts route access to specified roles.
 */

const ApiError = require('../utils/ApiError');

/**
 * Factory function — returns middleware that checks if req.user.role
 * is in the allowed roles list.
 * @param  {...string} roles — Allowed roles (e.g. 'admin', 'user')
 */
const authorize = (...roles) => {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new ApiError(401, 'Authentication required.'));
    }

    if (!roles.includes(req.user.role)) {
      return next(
        new ApiError(403, 'You do not have permission to perform this action.')
      );
    }

    next();
  };
};

module.exports = authorize;
