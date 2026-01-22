// Global constants for the application
export const BASE_URL = import.meta.env.PROD 
  ? 'https://your-production-api.com/api' 
  : 'http://localhost:8000/api';

// Other global constants can be added here
export const API_ENDPOINTS = {
  PRODUCTS: '/products',
  PRODUCTS_DASHBOARD: '/products/dashboard',
  ANALYTICS: '/analytics',
  REPORTS: '/reports',
  SETTINGS: '/settings',
} as const;
