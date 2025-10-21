import api from './api';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'SUPERADMIN' | 'ADMIN' | 'STAFF' | 'CLIENT';
  name: string;
}

export interface LoginResponse {
  message: string;
  user: User;
  token: string;
}

export interface ProfileResponse {
  user: User & {
    title?: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    zipCode?: string;
    businessName?: string;
    lastLogin?: string;
    createdAt?: string;
  };
}

// Authentication API endpoints
export const authAPI = {
  // Login user
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const { data } = await api.post('/auth/login', credentials);
    return data;
  },

  // Logout user
  logout: async (): Promise<{ message: string }> => {
    const { data } = await api.post('/auth/logout');
    return data;
  },

  // Get current user profile
  getProfile: async (): Promise<ProfileResponse> => {
    const { data } = await api.get('/auth/profile');
    return data;
  },

  // Change password
  changePassword: async (currentPassword: string, newPassword: string): Promise<{ message: string }> => {
    const { data } = await api.post('/auth/change-password', {
      currentPassword,
      newPassword,
    });
    return data;
  },

  // Request password reset
  forgotPassword: async (email: string): Promise<{ message: string }> => {
    const { data } = await api.post('/auth/forgot-password', { email });
    return data;
  },

  // Reset password with token
  resetPassword: async (token: string, newPassword: string): Promise<{ message: string }> => {
    const { data } = await api.post('/auth/reset-password', { token, newPassword });
    return data;
  },
};

export default authAPI; 