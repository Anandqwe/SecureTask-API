/**
 * src/services/authService.js
 * API calls for authentication endpoints.
 */

import api from './api';

const authService = {
  /**
   * Register a new user.
   * @param {Object} data — { name, email, password }
   */
  register: async (data) => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  /**
   * Login with email & password.
   * @param {Object} data — { email, password }
   */
  login: async (data) => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  /**
   * Get the current user's profile.
   */
  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },
};

export default authService;
