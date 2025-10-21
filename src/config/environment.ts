// src/config/environment.ts
export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 
    (import.meta.env.PROD 
      ? 'https://bizbroker-backend.onrender.com/api'
      : 'http://104.236.234.69:5:5000/api'),
  appName: import.meta.env.VITE_APP_NAME || 'BizBroker CRM',
  appVersion: import.meta.env.VITE_APP_VERSION || '3.0.0',
  isProduction: import.meta.env.PROD,
  isDevelopment: import.meta.env.DEV,
};

export default config;
