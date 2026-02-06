/**
 * src/services/user.service.js
 * Business logic for user management (admin operations).
 */

const prisma = require('../config/database');
const ApiError = require('../utils/ApiError');

/**
 * Get all users (admin only).
 * @param {Object} query — { page, limit }
 * @returns {Object} — { users, pagination }
 */
const getAllUsers = async (query) => {
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        _count: { select: { tasks: true } },
      },
    }),
    prisma.user.count(),
  ]);

  return {
    users,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

/**
 * Delete a user by ID (admin only).
 * @param {string} userId
 * @param {string} adminId — prevent admin from deleting themselves
 */
const deleteUser = async (userId, adminId) => {
  if (userId === adminId) {
    throw new ApiError(400, 'You cannot delete your own account.');
  }

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw new ApiError(404, 'User not found.');
  }

  // Cascade delete will also remove user's tasks
  await prisma.user.delete({ where: { id: userId } });
};

module.exports = { getAllUsers, deleteUser };
