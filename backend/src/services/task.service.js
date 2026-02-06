/**
 * src/services/task.service.js
 * Business logic for task CRUD operations.
 * Enforces ownership rules — users see/modify only their own tasks.
 * Admins have full access.
 */

const prisma = require('../config/database');
const ApiError = require('../utils/ApiError');
const { getCache, setCache, deleteCachePattern } = require('../config/redis');

/**
 * Create a new task.
 * @param {Object} data — { title, description, status }
 * @param {string} userId — ID of the authenticated user
 * @returns {Object} — created task
 */
const createTask = async (data, userId) => {
  const task = await prisma.task.create({
    data: {
      title: data.title,
      description: data.description || null,
      status: data.status || 'pending',
      userId,
    },
    include: {
      user: {
        select: { id: true, name: true, email: true },
      },
    },
  });

  // Invalidate task list caches
  await deleteCachePattern('tasks:*');

  return task;
};

/**
 * Get tasks with pagination, filtering, and search.
 * @param {Object} query — { page, limit, status, search }
 * @param {Object} user — { id, role } — used for ownership filtering
 * @returns {Object} — { tasks, pagination }
 */
const getTasks = async (query, user) => {
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  // Build cache key
  const cacheKey = `tasks:${user.id}:${user.role}:${page}:${limit}:${query.status || ''}:${query.search || ''}`;

  // Try cache first
  const cached = await getCache(cacheKey);
  if (cached) {
    return JSON.parse(cached);
  }

  // Build where clause
  const where = {};

  // Non-admin users can only see their own tasks
  if (user.role !== 'admin') {
    where.userId = user.id;
  }

  // Filter by status
  if (query.status) {
    where.status = query.status;
  }

  // Search by title or description
  if (query.search) {
    where.OR = [
      { title: { contains: query.search, mode: 'insensitive' } },
      { description: { contains: query.search, mode: 'insensitive' } },
    ];
  }

  // Execute query and count in parallel
  const [tasks, total] = await Promise.all([
    prisma.task.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
      },
    }),
    prisma.task.count({ where }),
  ]);

  const result = {
    tasks,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page < Math.ceil(total / limit),
      hasPrevPage: page > 1,
    },
  };

  // Cache the result for 5 minutes
  await setCache(cacheKey, JSON.stringify(result), 300);

  return result;
};

/**
 * Get a single task by ID.
 * @param {string} taskId
 * @param {Object} user — { id, role }
 * @returns {Object} — task
 */
const getTaskById = async (taskId, user) => {
  const task = await prisma.task.findUnique({
    where: { id: taskId },
    include: {
      user: {
        select: { id: true, name: true, email: true },
      },
    },
  });

  if (!task) {
    throw new ApiError(404, 'Task not found.');
  }

  // Check ownership (admins can view any task)
  if (user.role !== 'admin' && task.userId !== user.id) {
    throw new ApiError(403, 'You do not have permission to view this task.');
  }

  return task;
};

/**
 * Update a task.
 * @param {string} taskId
 * @param {Object} data — fields to update
 * @param {Object} user — { id, role }
 * @returns {Object} — updated task
 */
const updateTask = async (taskId, data, user) => {
  // Verify task exists and user has access
  const existingTask = await prisma.task.findUnique({ where: { id: taskId } });

  if (!existingTask) {
    throw new ApiError(404, 'Task not found.');
  }

  // Check ownership (admins can update any task)
  if (user.role !== 'admin' && existingTask.userId !== user.id) {
    throw new ApiError(403, 'You do not have permission to update this task.');
  }

  // Build update object (only include provided fields)
  const updateData = {};
  if (data.title !== undefined) updateData.title = data.title;
  if (data.description !== undefined) updateData.description = data.description;
  if (data.status !== undefined) updateData.status = data.status;

  const updatedTask = await prisma.task.update({
    where: { id: taskId },
    data: updateData,
    include: {
      user: {
        select: { id: true, name: true, email: true },
      },
    },
  });

  // Invalidate caches
  await deleteCachePattern('tasks:*');

  return updatedTask;
};

/**
 * Delete a task.
 * @param {string} taskId
 * @param {Object} user — { id, role }
 */
const deleteTask = async (taskId, user) => {
  const existingTask = await prisma.task.findUnique({ where: { id: taskId } });

  if (!existingTask) {
    throw new ApiError(404, 'Task not found.');
  }

  // Check ownership (admins can delete any task)
  if (user.role !== 'admin' && existingTask.userId !== user.id) {
    throw new ApiError(403, 'You do not have permission to delete this task.');
  }

  await prisma.task.delete({ where: { id: taskId } });

  // Invalidate caches
  await deleteCachePattern('tasks:*');
};

/**
 * Get task statistics (admin only).
 * @returns {Object} — stats
 */
const getTaskStats = async () => {
  const [total, pending, inProgress, completed] = await Promise.all([
    prisma.task.count(),
    prisma.task.count({ where: { status: 'pending' } }),
    prisma.task.count({ where: { status: 'in_progress' } }),
    prisma.task.count({ where: { status: 'completed' } }),
  ]);

  return { total, pending, inProgress, completed };
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats,
};
