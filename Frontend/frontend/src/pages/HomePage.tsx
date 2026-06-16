import React, { useEffect, useState } from 'react';
import HeroSection from '../components/home/HeroSection';
import ProductSection from '../components/home/ProductSection';
import SearchBar from '../components/common/SearchBar';
import { CircularProgress } from '@mui/material';
import styled from 'styled-components';
import { productService } from '../services/api';
import { useProducts } from '../context/ProductContext';

// Mock data - in a real app, this would come from an API
const bannerData = [
  {
    id: 1,
    image: '/images/banners/iklan1.jpeg',
    title: 'Promo Spesial - Diskon hingga 50%',
    link: '/products?promotion=special-offers'
  },
  {
    id: 2,
    image: '/images/banners/iklan2.jpeg',
    title: 'Produk Terbaru - Segar Setiap Hari',
    link: '/products?category=new-arrivals'
  },
  {
    id: 3,
    image: '/images/banners/iklan3.jpeg',
    title: 'Gratis Ongkir untuk Belanja di atas Rp 100.000',
    link: '/promotions/free-delivery'
  },
  {
    id: 4,
    image: '/images/banners/iklan4.jpeg',
    title: 'Flash Sale - Hanya Hari Ini',
    link: '/products?promotion=flash-sale'
  },
  {
    id: 5,
    image: '/images/banners/iklan5.jpeg',
    title: 'Member Baru - Cashback 20%',
    link: '/register?promo=new-member'
  }
];



const recommendedProducts = [
  {
    id: 1,
    name: 'Indomie Goreng Jumbo',
    price: 3500,
    originalPrice: 4000,
    image: 'https://via.placeholder.com/300/FF5733?text=Indomie',
    rating: 4.8,
    discount: 13
  },
  {
    id: 2,
    name: 'Beras Premium 5kg',
    price: 65000,
    image: 'https://via.placeholder.com/300/33FFAA?text=Beras',
    rating: 4.6
  },
  {
    id: 3,
    name: 'Minyak Goreng Tropical 2L',
    price: 28000,
    originalPrice: 32000,
    image: 'https://via.placeholder.com/300/FFAA33?text=Minyak',
    rating: 4.5,
    discount: 13
  },
  {
    id: 4,
    name: 'Susu Ultra Milk 1L',
    price: 18500,
    image: 'https://via.placeholder.com/300/33AAFF?text=Susu',
    rating: 4.7
  },
  {
    id: 5,
    name: 'Telur Ayam 1kg',
    price: 28000,
    image: 'https://via.placeholder.com/300/AAFF33?text=Telur',
    rating: 4.4
  },
  {
    id: 6,
    name: 'Gula Pasir 1kg',
    price: 14000,
    originalPrice: 16000,
    image: 'https://via.placeholder.com/300/FF33AA?text=Gula',
    rating: 4.3,
    discount: 13
  }
];

const newProducts = [
  {
    id: 7,
    name: 'Kopi Kapal Api Special Mix',
    price: 12500,
    image: 'https://via.placeholder.com/300/8B4513?text=Kopi',
    rating: 4.5
  },
  {
    id: 8,
    name: 'Teh Pucuk Harum 350ml',
    price: 4500,
    image: 'https://via.placeholder.com/300/228B22?text=Teh',
    rating: 4.3
  },
  {
    id: 9,
    name: 'Aqua Botol 600ml',
    price: 3000,
    image: 'https://via.placeholder.com/300/1E90FF?text=Aqua',
    rating: 4.6
  },
  {
    id: 10,
    name: 'Roti Tawar Sari Roti',
    price: 8500,
    image: 'https://via.placeholder.com/300/DEB887?text=Roti',
    rating: 4.4
  },
  {
    id: 11,
    name: 'Sabun Mandi Lifebuoy',
    price: 5500,
    image: 'https://via.placeholder.com/300/FF6347?text=Sabun',
    rating: 4.2
  },
  {
    id: 12,
    name: 'Shampo Pantene 170ml',
    price: 18000,
    image: 'https://via.placeholder.com/300/FFD700?text=Shampo',
    rating: 4.7
  }
];

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
`;

const ResponsiveContainer = styled.div`
  padding: 0 15px;
  
  @media (max-width: 768px) {
    padding: 0 10px;
  }
  
  @media (max-width: 480px) {
    padding: 0 5px;
  }
`;

const HomePage: React.FC = () => {
  const { products, loading, refreshProducts } = useProducts();

  useEffect(() => {
    // Refresh products when component mounts to ensure we have latest data
    refreshProducts();
  }, []);

  if (loading) {
    return (
      <LoadingContainer>
        <CircularProgress color="primary" />
      </LoadingContainer>
    );
  }

  return (
    <ResponsiveContainer>
      <HeroSection banners={bannerData} categories={[]} />
      
      <SearchBar />
      
      <ProductSection 
        title="Produk Unggulan" 
        viewAllLink="/products?featured=true" 
        products={products.length > 0 ? products.slice(0, 6).map(p => ({ 
          ...p, 
          id: p.id || 0,
          image: p.image || p.images?.[0] || '',
          rating: p.rating || 0
        })) : recommendedProducts} 
      />
      
      <ProductSection 
        title="Produk Terbaru" 
        viewAllLink="/products" 
        products={products.length > 0 ? products.slice(-6).map(p => ({ 
          ...p, 
          id: p.id || 0,
          image: p.image || p.images?.[0] || '',
          rating: p.rating || 0
        })) : newProducts} 
      />
    </ResponsiveContainer>
  );
};

export default HomePage;