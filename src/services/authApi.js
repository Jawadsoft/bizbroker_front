import api from './api';

// Authentication API endpoints
export const authAPI = {
  // Login user
  login: async (credentials) => {
    const { data } = await api.post('/auth/login', credentials);
    return data;
  },

  // Logout user
  logout: async () => {
    const { data } = await api.post('/auth/logout');
    return data;
  },

  // Get current user profile
  getProfile: async () => {
    const { data } = await api.get('/auth/profile');
    return data;
  },

  // Change password
  changePassword: async (currentPassword, newPassword) => {
    const { data } = await api.post('/auth/change-password', {
      currentPassword,
      newPassword,
    });
    return data;
  },

  // Request password reset
  forgotPassword: async (email) => {
    const { data } = await api.post('/auth/forgot-password', { email });
    return data;
  },

  // Reset password with token
  resetPassword: async (token, newPassword) => {
    const { data } = await api.post('/auth/reset-password', { token, newPassword });
    return data;
  },
};

export default authAPI; 