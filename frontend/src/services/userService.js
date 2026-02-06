/**
 * src/services/userService.js
 * API calls for user management (admin).
 */

import api from './api';

const userService = {
  /**
   * Get all users (admin only).
   * @param {Object} params — { page, limit }
   */
  getAllUsers: async (params = {}) => {
    const response = await api.get('/users', { params });
    return response.data;
  },

  /**
   * Delete a user (admin only).
   * @param {string} id
   */
  deleteUser: async (id) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  },
};

export default userService;
