/**
 * src/services/auth.service.js
 * Business logic for authentication — register, login, token generation.
 */

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const prisma = require('../config/database');
const config = require('../config');
const ApiError = require('../utils/ApiError');

const SALT_ROUNDS = 12;

/**
 * Register a new user.
 * @param {Object} data — { name, email, password }
 * @returns {Object} — { user, token }
 */
const register = async ({ name, email, password }) => {
  // Check if email is already registered
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new ApiError(409, 'An account with this email already exists.');
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  // Create user (default role = 'user')
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });

  // Generate JWT
  const token = generateToken(user.id, user.role);

  return { user, token };
};

/**
 * Login with email and password.
 * @param {Object} data — { email, password }
 * @returns {Object} — { user, token }
 */
const login = async ({ email, password }) => {
  // Find user by email
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  // Compare passwords
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  // Generate JWT
  const token = generateToken(user.id, user.role);

  // Return user without password
  const { password: _pwd, ...userWithoutPassword } = user;

  return { user: userWithoutPassword, token };
};

/**
 * Get the current authenticated user's profile.
 * @param {string} userId
 * @returns {Object} — user profile
 */
const getProfile = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!user) {
    throw new ApiError(404, 'User not found.');
  }

  return user;
};

/**
 * Generate JWT token.
 * @param {string} userId
 * @param {string} role
 * @returns {string} — signed JWT
 */
const generateToken = (userId, role) => {
  return jwt.sign({ userId, role }, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn,
  });
};

module.exports = { register, login, getProfile };
