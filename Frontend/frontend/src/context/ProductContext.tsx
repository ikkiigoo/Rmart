import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { productService } from '../services/api';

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
  specifications?: Record<string, string>;
  rating?: number;
  reviewCount?: number;
  discount?: number;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface ProductContextType {
  products: Product[];
  loading: boolean;
  error: string | null;
  refreshProducts: () => Promise<void>;
  addProduct: (product: Omit<Product, 'id'>) => Promise<{ success: boolean; message?: string }>;
  updateProduct: (id: number, product: Partial<Product>) => Promise<{ success: boolean; message?: string }>;
  deleteProduct: (id: number) => Promise<{ success: boolean; message?: string }>;
  getProductById: (id: number) => Product | undefined;
  getProductsByCategory: (category: string) => Product[];
  searchProducts: (query: string) => Product[];
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

interface ProductProviderProps {
  children: ReactNode;
}

export const ProductProvider: React.FC<ProductProviderProps> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await productService.getProducts();
      if (response.status) {
        setProducts(response.data.products || []);
      } else {
        setError('Failed to fetch products');
      }
    } catch (err) {
      setError('Failed to fetch products');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const addProduct = async (product: Omit<Product, 'id'>) => {
    try {
      // Note: Frontend ecommerce typically doesn't add products directly
      // This would be handled by admin dashboard
      await refreshProducts(); // Refresh to get latest products
      return { success: true, message: 'Products refreshed' };
    } catch (err) {
      return { success: false, message: 'Failed to refresh products' };
    }
  };

  const updateProduct = async (id: number, product: Partial<Product>) => {
    try {
      // Note: Frontend ecommerce typically doesn't update products directly
      // This would be handled by admin dashboard
      await refreshProducts(); // Refresh to get latest products
      return { success: true, message: 'Products refreshed' };
    } catch (err) {
      return { success: false, message: 'Failed to refresh products' };
    }
  };

  const deleteProduct = async (id: number) => {
    try {
      // Note: Frontend ecommerce typically doesn't delete products directly
      // This would be handled by admin dashboard
      await refreshProducts(); // Refresh to get latest products
      return { success: true, message: 'Products refreshed' };
    } catch (err) {
      return { success: false, message: 'Failed to refresh products' };
    }
  };

  const getProductById = (id: number) => {
    return products.find(p => p.id === id);
  };

  const getProductsByCategory = (category: string) => {
    return products.filter(p => p.category === category);
  };

  const searchProducts = (query: string) => {
    const lowercaseQuery = query.toLowerCase();
    return products.filter(p => 
      p.name.toLowerCase().includes(lowercaseQuery) ||
      p.description.toLowerCase().includes(lowercaseQuery) ||
      p.category.toLowerCase().includes(lowercaseQuery)
    );
  };

  useEffect(() => {
    refreshProducts();
  }, []);

  const value: ProductContextType = {
    products,
    loading,
    error,
    refreshProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById,
    getProductsByCategory,
    searchProducts
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};