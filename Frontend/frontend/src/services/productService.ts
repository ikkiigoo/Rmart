import axios from 'axios';
import { InputValidator } from '../utils/inputValidation';

const API_BASE_URL = 'http://localhost:8191/api';

export interface Product {
  id?: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  stock: number;
  image: string;
  images: string[];
  specifications: Record<string, string>;
  rating?: number;
  reviewCount?: number;
  discount?: number;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
}

export const productService = {
  // Get all products
  getAllProducts: async (): Promise<Product[]> => {
    try {
      const response = await axios.get(`${API_BASE_URL}/products`);
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  },

  // Get product by ID
  getProductById: async (id: number): Promise<Product | null> => {
    try {
      const response = await axios.get(`${API_BASE_URL}/products/${id}`);
      return response.data.data || null;
    } catch (error) {
      console.error('Error fetching product:', error);
      return null;
    }
  },

  // Get products by category
  getProductsByCategory: async (category: string): Promise<Product[]> => {
    try {
      const sanitizedCategory = InputValidator.sanitizeSearchQuery(category);
      const response = await axios.get(`${API_BASE_URL}/products`, {
        params: { category: sanitizedCategory }
      });
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching products by category:', error);
      return [];
    }
  },

  // Search products
  searchProducts: async (query: string): Promise<Product[]> => {
    try {
      const sanitizedQuery = InputValidator.sanitizeSearchQuery(query);
      const response = await axios.get(`${API_BASE_URL}/products/search`, {
        params: { q: sanitizedQuery }
      });
      return response.data.data || [];
    } catch (error) {
      console.error('Error searching products:', error);
      return [];
    }
  },

  // Create new product
  createProduct: async (product: Omit<Product, 'id'>): Promise<{ success: boolean; data?: Product; message?: string }> => {
    try {
      const response = await axios.post(`${API_BASE_URL}/products`, product);
      return {
        success: true,
        data: response.data.data,
        message: 'Product created successfully'
      };
    } catch (error: any) {
      console.error('Error creating product:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to create product'
      };
    }
  },

  // Update product
  updateProduct: async (id: number, product: Partial<Product>): Promise<{ success: boolean; data?: Product; message?: string }> => {
    try {
      const response = await axios.put(`${API_BASE_URL}/products/${id}`, product);
      return {
        success: true,
        data: response.data.data,
        message: 'Product updated successfully'
      };
    } catch (error: any) {
      console.error('Error updating product:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to update product'
      };
    }
  },

  // Delete product
  deleteProduct: async (id: number): Promise<{ success: boolean; message?: string }> => {
    try {
      await axios.delete(`${API_BASE_URL}/products/${id}`);
      return {
        success: true,
        message: 'Product deleted successfully'
      };
    } catch (error: any) {
      console.error('Error deleting product:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to delete product'
      };
    }
  }
};