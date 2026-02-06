/**
 * src/controllers/task.controller.js
 * Handles HTTP requests for task CRUD endpoints.
 * Delegates business logic to task.service.js.
 */

const taskService = require('../services/task.service');
const ApiResponse = require('../utils/ApiResponse');
const catchAsync = require('../utils/catchAsync');

/**
 * @route   POST /api/v1/tasks
 * @desc    Create a new task
 * @access  Private
 */
const createTask = catchAsync(async (req, res) => {
  const task = await taskService.createTask(req.body, req.user.id);

  return ApiResponse.success(res, 201, 'Task created successfully', task);
});

/**
 * @route   GET /api/v1/tasks
 * @desc    Get tasks (own tasks for user, all tasks for admin)
 * @access  Private
 */
const getTasks = catchAsync(async (req, res) => {
  const result = await taskService.getTasks(req.query, req.user);

  return ApiResponse.success(res, 200, 'Tasks retrieved', result);
});

/**
 * @route   GET /api/v1/tasks/:id
 * @desc    Get a single task by ID
 * @access  Private (owner or admin)
 */
const getTaskById = catchAsync(async (req, res) => {
  const task = await taskService.getTaskById(req.params.id, req.user);

  return ApiResponse.success(res, 200, 'Task retrieved', task);
});

/**
 * @route   PUT /api/v1/tasks/:id
 * @desc    Update a task
 * @access  Private (owner or admin)
 */
const updateTask = catchAsync(async (req, res) => {
  const task = await taskService.updateTask(req.params.id, req.body, req.user);

  return ApiResponse.success(res, 200, 'Task updated successfully', task);
});

/**
 * @route   DELETE /api/v1/tasks/:id
 * @desc    Delete a task
 * @access  Private (owner or admin)
 */
const deleteTask = catchAsync(async (req, res) => {
  await taskService.deleteTask(req.params.id, req.user);

  return ApiResponse.success(res, 200, 'Task deleted successfully');
});

/**
 * @route   GET /api/v1/tasks/stats/overview
 * @desc    Get task statistics
 * @access  Private (admin only)
 */
const getTaskStats = catchAsync(async (req, res) => {
  const stats = await taskService.getTaskStats();

  return ApiResponse.success(res, 200, 'Task statistics retrieved', stats);
});

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats,
};
