import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Grid, Typography } from '@mui/material';
import Banner from './Banner';

interface Category {
  id: number;
  name: string;
  image: string;
  icon_color?: string;
  link: string;
}

interface HeroSectionProps {
  banners: {
    id: number;
    image: string;
    title: string;
    link: string;
  }[];
  categories: Category[];
}

const HeroContainer = styled.div`
  margin-bottom: 40px;
`;

const CategoriesContainer = styled.div`
  margin-top: 20px;
  padding: 20px;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
  
  @media (max-width: 768px) {
    padding: 16px;
    margin-top: 15px;
    border-radius: 12px;
  }
`;

const CategoryGrid = styled(Grid)`
  margin-top: 16px;
`;

const CategoryCard = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 14px 8px;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid #f0f0f0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  text-decoration: none;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
    border-color: #e0e0e0;
  }
  
  @media (max-width: 768px) {
    padding: 10px 6px;
    border-radius: 10px;
  }
`;

const CategoryIcon = styled.div<{ color?: string }>`
  width: 50px;
  height: 50px;
  border-radius: 12px;
  background: linear-gradient(135deg, ${props => props.color || '#e53935'}, ${props => props.color ? props.color + '20' : '#e5393520'});
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
  box-shadow: 0 4px 12px ${props => props.color ? props.color + '30' : '#e5393530'};
  transition: all 0.3s ease;
  
  img {
    width: 26px;
    height: 26px;
    filter: brightness(0) invert(1);
    transition: transform 0.3s ease;
  }
  
  ${CategoryCard}:hover & {
    transform: scale(1.1);
    box-shadow: 0 6px 20px ${props => props.color ? props.color + '40' : '#e5393540'};
    
    img {
      transform: scale(1.1);
    }
  }
  
  @media (max-width: 768px) {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    
    img {
      width: 22px;
      height: 22px;
    }
  }
`;

const CategoryName = styled(Typography)`
  font-size: 0.75rem;
  font-weight: 600;
  color: #2c3e50;
  line-height: 1.3;
  transition: color 0.3s ease;
  
  ${CategoryCard}:hover & {
    color: #1a252f;
  }
  
  @media (max-width: 768px) {
    font-size: 0.7rem;
  }
`;

const categories = [
  { id: 1, name: 'Kebutuhan Dapur', image: 'https://cdn-icons-png.flaticon.com/512/1046/1046857.png', icon_color: '#FF6B35', link: '/products?category=1' },
  { id: 2, name: 'Kebutuhan Ibu & Anak', image: 'https://cdn-icons-png.flaticon.com/512/2917/2917995.png', icon_color: '#FF69B4', link: '/products?category=2' },
  { id: 3, name: 'Kebutuhan Rumah', image: 'https://cdn-icons-png.flaticon.com/512/1946/1946488.png', icon_color: '#4CAF50', link: '/products?category=3' },
  { id: 4, name: 'Makanan', image: 'https://cdn-icons-png.flaticon.com/512/1046/1046784.png', icon_color: '#FFA726', link: '/products?category=4' },
  { id: 5, name: 'Minuman', image: 'https://cdn-icons-png.flaticon.com/512/924/924514.png', icon_color: '#42A5F5', link: '/products?category=5' },
  { id: 6, name: 'Produk Segar & Beku', image: 'https://cdn-icons-png.flaticon.com/512/2515/2515183.png', icon_color: '#66BB6A', link: '/products?category=6' },
  { id: 7, name: 'Personal Care', image: 'https://cdn-icons-png.flaticon.com/512/3004/3004458.png', icon_color: '#AB47BC', link: '/products?category=7' },
  { id: 8, name: 'Kebutuhan Kesehatan', image: 'https://cdn-icons-png.flaticon.com/512/2382/2382533.png', icon_color: '#EF5350', link: '/products?category=8' },
  { id: 9, name: 'Lifestyle', image: 'https://cdn-icons-png.flaticon.com/512/3176/3176366.png', icon_color: '#26C6DA', link: '/products?category=9' },
  { id: 10, name: 'Pet Foods', image: 'https://cdn-icons-png.flaticon.com/512/2138/2138440.png', icon_color: '#8D6E63', link: '/products?category=10' }
];

const HeroSection: React.FC<HeroSectionProps> = ({ banners }) => {
  return (
    <HeroContainer>
      <Banner banners={banners} />
      
      <CategoriesContainer>
        <Typography variant="h6" component="h2" gutterBottom sx={{ 
          fontWeight: 700, 
          color: '#2c3e50',
          fontSize: '1.1rem',
          marginBottom: '16px'
        }}>
          Kategori Produk
        </Typography>
        
        <CategoryGrid container spacing={1}>
          {categories.map((category) => (
            <Grid item xs={6} sm={2.4} md={1.2} key={category.id}>
              <CategoryCard to={category.link}>
                <CategoryIcon color={category.icon_color}>
                  <img src={category.image} alt={category.name} />
                </CategoryIcon>
                <CategoryName variant="body2">
                  {category.name}
                </CategoryName>
              </CategoryCard>
            </Grid>
          ))}
        </CategoryGrid>
      </CategoriesContainer>
    </HeroContainer>
  );
};

export default HeroSection;