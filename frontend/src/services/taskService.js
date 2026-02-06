/**
 * src/services/taskService.js
 * API calls for task CRUD endpoints.
 */

import api from './api';

const taskService = {
  /**
   * Get tasks with optional filters.
   * @param {Object} params — { page, limit, status, search }
   */
  getTasks: async (params = {}) => {
    const response = await api.get('/tasks', { params });
    return response.data;
  },

  /**
   * Get a single task by ID.
   * @param {string} id
   */
  getTaskById: async (id) => {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
  },

  /**
   * Create a new task.
   * @param {Object} data — { title, description, status }
   */
  createTask: async (data) => {
    const response = await api.post('/tasks', data);
    return response.data;
  },

  /**
   * Update a task.
   * @param {string} id
   * @param {Object} data — fields to update
   */
  updateTask: async (id, data) => {
    const response = await api.put(`/tasks/${id}`, data);
    return response.data;
  },

  /**
   * Delete a task.
   * @param {string} id
   */
  deleteTask: async (id) => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
  },

  /**
   * Get task statistics (admin only).
   */
  getStats: async () => {
    const response = await api.get('/tasks/stats/overview');
    return response.data;
  },
};

export default taskService;
