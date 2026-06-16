import axios, { AxiosResponse } from 'axios';

// Configure axios for HTTPS and security
const createSecureAxiosInstance = () => {
  const instance = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'https://localhost:8191',
    timeout: 10000,
    withCredentials: true,
    headers: {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
    },
  });

  // Request interceptor for security headers
  instance.interceptors.request.use(
    (config: any) => {
      // Add CSRF token if available
      const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
      if (csrfToken && config.headers) {
        config.headers['X-CSRF-TOKEN'] = csrfToken;
      }

      // Add authorization token
      const token = localStorage.getItem('authToken');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      // Ensure HTTPS for production
      if (process.env.NODE_ENV === 'production' && config.url && !config.url.startsWith('https://')) {
        config.url = config.url.replace('http://', 'https://');
      }

      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Response interceptor for error handling
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      return response;
    },
    (error) => {
      if (error.response?.status === 401) {
        // Clear invalid token
        localStorage.removeItem('authToken');
        window.location.href = '/login';
      }
      
      if (error.response?.status === 429) {
        console.warn('Rate limit exceeded. Please slow down your requests.');
      }

      return Promise.reject(error);
    }
  );

  return instance;
};

export const secureApi = createSecureAxiosInstance();

// Security utilities
export const SecurityUtils = {
  // Force HTTPS redirect
  enforceHttps: () => {
    if (process.env.NODE_ENV === 'production' && window.location.protocol !== 'https:') {
      window.location.replace(`https:${window.location.href.substring(window.location.protocol.length)}`);
    }
  },

  // Set secure cookie
  setSecureCookie: (name: string, value: string, days: number = 7) => {
    const expires = new Date();
    expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
    
    const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
    document.cookie = `${name}=${value}; expires=${expires.toUTCString()}; path=/; HttpOnly; SameSite=Strict${secure}`;
  },

  // Get cookie value
  getCookie: (name: string): string | null => {
    const nameEQ = name + '=';
    const ca = document.cookie.split(';');
    
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === ' ') c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    
    return null;
  },

  // Clear all cookies
  clearAllCookies: () => {
    const cookies = document.cookie.split(';');
    
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i];
      const eqPos = cookie.indexOf('=');
      const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
      document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
    }
  },

  // Validate token format
  isValidTokenFormat: (token: string): boolean => {
    if (!token) return false;
    
    // Basic JWT format validation
    const parts = token.split('.');
    return parts.length === 3;
  },

  // Generate secure random string
  generateSecureRandom: (length: number = 32): string => {
    const array = new Uint8Array(length);
    window.crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  }
};

export default secureApi;