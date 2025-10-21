// src/services/api.js
import axios from 'axios';
import config from '../config/environment';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: config.apiBaseUrl,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      // window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// User API endpoints
export const userAPI = {
  // Get all users with pagination and search
  getUsers: async (params = {}) => {
    const { data } = await api.get('/users', { params });
    return data;
  },

  // Create new user
  createUser: async (userData) => {
    const { data } = await api.post('/users', userData);
    return data;
  },

  // Get user by ID
  getUserById: async (id) => {
    const { data } = await api.get(`/users/${id}`);
    return data;
  },

  // Send email to user
  sendEmail: async (userId, emailData) => {
    const { data } = await api.post(`/users/${userId}/send-email`, emailData);
    return data;
  },

  // Add note to user
  addNote: async (userId, noteData) => {
    const { data } = await api.post(`/users/${userId}/notes`, noteData);
    return data;
  },

  // Create task for user
  createTask: async (userId, taskData) => {
    const { data } = await api.post(`/users/${userId}/tasks`, taskData);
    return data;
  },

  // Get user activities
  getUserActivities: async (userId, params = {}) => {
    const { data } = await api.get(`/users/${userId}/activities`, { params });
    return data;
  },

  // Get email conversation
  getEmailConversation: async (userId, params = {}) => {
    const { data } = await api.get(`/users/${userId}/emails`, { params });
    return data;
  },
};
export default api;
