import axios from 'axios';

// Create an axios instance with default config
const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:8191/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Add a request interceptor to include auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle 401 Unauthorized errors (token expired)
    if (error.response && error.response.status === 401) {
      authService.logout();
      // Only redirect if not already on login page
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth services
export const authService = {
  login: async (email: string, password: string) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      if (response.data.status && response.data.data.token) {
        const { token, user, expiresIn } = response.data.data;
        
        // Store token with expiration
        const expirationTime = Date.now() + (expiresIn * 1000);
        localStorage.setItem('token', token);
        localStorage.setItem('tokenExpiration', expirationTime.toString());
        localStorage.setItem('user', JSON.stringify(user));
        
        // Set up auto-logout timer
        setTimeout(() => {
          authService.logout();
          window.location.href = '/login';
        }, expiresIn * 1000);
      }
      return response.data;
    } catch (error: any) {
      // Handle specific error cases
      if (error.response?.status === 401) {
        throw new Error('Invalid email or password');
      } else if (error.response?.status === 400) {
        throw new Error(error.response.data.message || 'Invalid input');
      } else if (error.response?.status >= 500) {
        throw new Error('Server error. Please try again later.');
      }
      throw error;
    }
  },
  register: async (userData: { name: string; email: string; password: string }) => {
    try {
      console.log('Sending registration request:', userData);
      const response = await api.post('/auth/register', userData);
      console.log('Registration API response:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('Registration API error:', error);
      
      if (error.response) {
        // Server responded with error status
        const status = error.response.status;
        const message = error.response.data?.message || 'Registration failed';
        
        if (status === 400) {
          // Bad request - validation errors, duplicate email, etc.
          throw new Error(message);
        } else if (status === 409) {
          // Conflict - email already exists
          throw new Error('Email already registered');
        } else if (status >= 500) {
          // Server error
          throw new Error('Server error. Please try again later.');
        } else {
          throw new Error(message);
        }
      } else if (error.request) {
        // Request was made but no response received
        throw new Error('Unable to connect to server. Please check your internet connection.');
      } else {
        // Something else happened
        throw new Error('An unexpected error occurred. Please try again.');
      }
    }
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('tokenExpiration');
    localStorage.removeItem('user');
  },
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    const expiration = localStorage.getItem('tokenExpiration');
    
    // Check if token is expired
    if (token && expiration && Date.now() > parseInt(expiration)) {
      authService.logout();
      return null;
    }
    
    return user ? JSON.parse(user) : null;
  },
  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    const expiration = localStorage.getItem('tokenExpiration');
    
    if (!token || !expiration) {
      return false;
    }
    
    if (Date.now() > parseInt(expiration)) {
      authService.logout();
      return false;
    }
    
    return true;
  },
  checkEmailAvailability: async (email: string) => {
    try {
      const response = await api.get(`/auth/check-email?email=${encodeURIComponent(email)}`);
      return response.data;
    } catch (error: any) {
      if (error.response) {
        return error.response.data;
      }
      throw error;
    }
  },
};

// Product services
export const productService = {
  getProducts: async (params?: { page?: number; size?: number; category?: string; search?: string }) => {
    const response = await api.get('/products', { params });
    return response.data;
  },
  getProductById: async (id: number) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },
  getCategories: async () => {
    const response = await api.get('/products/categories');
    return response.data;
  },
  getFeaturedProducts: async () => {
    const response = await api.get('/products/featured');
    return response.data;
  },
};

// Cart services
export const cartService = {
  getCart: async () => {
    const response = await api.get('/cart');
    return response.data;
  },
  addToCart: async (productId: number, quantity: number) => {
    const response = await api.post('/cart', { productId, quantity });
    return response.data;
  },
  updateCartItem: async (itemId: number, quantity: number) => {
    const response = await api.put(`/cart/${itemId}`, { quantity });
    return response.data;
  },
  removeCartItem: async (itemId: number) => {
    const response = await api.delete(`/cart/${itemId}`);
    return response.data;
  },
};

// Order services
export const orderService = {
  createOrder: async (orderData: any) => {
    const response = await api.post('/orders', orderData);
    return response.data;
  },
  getOrders: async () => {
    const response = await api.get('/orders');
    return response.data;
  },
  getOrderById: async (id: string) => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },
};

// User profile services
export const userService = {
  getProfile: async () => {
    const response = await api.get('/user/profile');
    return response.data;
  },
  updateProfile: async (userData: any) => {
    const response = await api.put('/user/profile', userData);
    return response.data;
  },
  changePassword: async (passwordData: any) => {
    const response = await api.put('/user/change-password', passwordData);
    return response.data;
  },
  getAddresses: async () => {
    const response = await api.get('/user/addresses');
    return response.data;
  },
  addAddress: async (addressData: any) => {
    const response = await api.post('/user/addresses', addressData);
    return response.data;
  },
  updateAddress: async (id: number, addressData: any) => {
    const response = await api.put(`/user/addresses/${id}`, addressData);
    return response.data;
  },
  deleteAddress: async (id: number) => {
    const response = await api.delete(`/user/addresses/${id}`);
    return response.data;
  },
};

export default api;