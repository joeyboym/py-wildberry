import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = localStorage.getItem('refresh_token');
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/auth/refresh/`, {
            refresh: refreshToken,
          });
          
          const { access } = response.data;
          localStorage.setItem('access_token', access);
          
          originalRequest.headers.Authorization = `Bearer ${access}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
      }
    }
    
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials: { username: string; password: string }) =>
    api.post('/auth/login/', credentials),
  register: (userData: {
    username: string;
    email: string;
    password: string;
    password_confirm: string;
    first_name?: string;
    last_name?: string;
  }) => api.post('/auth/register/', userData),
  getProfile: () => api.get('/auth/profile/'),
  updateProfile: (userData: any) => api.put('/auth/profile/update/', userData),
};

// Products API
export const productsAPI = {
  getProducts: (params?: any) => api.get('/products/products/', { params }),
  getProduct: (id: number) => api.get(`/products/products/${id}/`),
  createProduct: (productData: any) => api.post('/products/products/', productData),
  updateProduct: (id: number, productData: any) => api.put(`/products/products/${id}/`, productData),
  deleteProduct: (id: number) => api.delete(`/products/products/${id}/`),
  getProductStats: () => api.get('/products/products/stats/'),
  getProductSales: (id: number, params?: any) => api.get(`/products/products/${id}/sales/`, { params }),
  getProductStocks: (id: number) => api.get(`/products/products/${id}/stocks/`),
  getDashboardProducts: (params?: { page?: number; page_size?: number; search?: string; brand?: string; ordering?: string }) => 
    api.get('/products/dashboard/', { params }),
};

// Warehouses API
export const warehousesAPI = {
  getWarehouses: (params?: any) => api.get('/products/warehouses/', { params }),
  toggleSelection: (warehouseId: number) => api.post('/products/warehouses/toggle_selection/', { warehouse_id: warehouseId }),
};

// Analytics API
export const analyticsAPI = {
  getDashboardStats: () => api.get('/analytics/dashboard/current/'),
  uploadPrices: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/analytics/price-uploads/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  getUploadHistory: () => api.get('/analytics/price-uploads/history/'),
};

export default api;
