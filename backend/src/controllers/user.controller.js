/**
 * src/controllers/user.controller.js
 * Handles HTTP requests for user management endpoints (admin).
 */

const userService = require('../services/user.service');
const ApiResponse = require('../utils/ApiResponse');
const catchAsync = require('../utils/catchAsync');

/**
 * @route   GET /api/v1/users
 * @desc    Get all users (admin only)
 * @access  Private (admin)
 */
const getAllUsers = catchAsync(async (req, res) => {
  const result = await userService.getAllUsers(req.query);

  return ApiResponse.success(res, 200, 'Users retrieved', result);
});

/**
 * @route   DELETE /api/v1/users/:id
 * @desc    Delete a user (admin only)
 * @access  Private (admin)
 */
const deleteUser = catchAsync(async (req, res) => {
  await userService.deleteUser(req.params.id, req.user.id);

  return ApiResponse.success(res, 200, 'User deleted successfully');
});

module.exports = { getAllUsers, deleteUser };
