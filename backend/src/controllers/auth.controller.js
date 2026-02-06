/**
 * src/controllers/auth.controller.js
 * Handles HTTP requests for authentication endpoints.
 * Delegates business logic to auth.service.js.
 */

const authService = require('../services/auth.service');
const ApiResponse = require('../utils/ApiResponse');
const catchAsync = require('../utils/catchAsync');

/**
 * @route   POST /api/v1/auth/register
 * @desc    Register a new user
 * @access  Public
 */
const register = catchAsync(async (req, res) => {
  const { name, email, password } = req.body;
  const result = await authService.register({ name, email, password });

  return ApiResponse.success(res, 201, 'User registered successfully', result);
});

/**
 * @route   POST /api/v1/auth/login
 * @desc    Login with email & password
 * @access  Public
 */
const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;
  const result = await authService.login({ email, password });

  return ApiResponse.success(res, 200, 'Login successful', result);
});

/**
 * @route   GET /api/v1/auth/profile
 * @desc    Get current user's profile
 * @access  Private (requires JWT)
 */
const getProfile = catchAsync(async (req, res) => {
  const user = await authService.getProfile(req.user.id);

  return ApiResponse.success(res, 200, 'Profile retrieved', user);
});

module.exports = { register, login, getProfile };
