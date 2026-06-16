import React from 'react';
import { Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { Typography, Grid } from '../mui-v7-fixes';

interface Category {
  id: number;
  name: string;
  image: string;
  link: string;
  icon_color?: string;
}

interface CategorySectionProps {
  title: string;
  categories: Category[];
  loading?: boolean;
}

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const SectionContainer = styled.div`
  margin-bottom: 50px;
  padding: 0 10px;
  position: relative;
  z-index: 1;
`;

const SectionTitle = styled(Typography)`
  font-weight: 600;
  margin-bottom: 32px;
  text-align: left;
  color: #333333;
  font-size: 1.5rem;
  position: relative;
  z-index: 10;
  background: #f5f5f5;
  padding-bottom: 12px;
  
  @media (max-width: 768px) {
    font-size: 1.3rem;
    margin-bottom: 28px;
    padding-bottom: 10px;
  }
  
  @media (max-width: 480px) {
    font-size: 1.2rem;
    margin-bottom: 24px;
    padding-bottom: 8px;
  }
`;

const CategoryCard = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 20px 12px;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid #f0f0f0;
  transition: all 0.3s ease;
  animation: ${fadeInUp} 0.6s ease-out;
  position: relative;
  z-index: 1;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
    border-color: #e53935;
    z-index: 2;
  }
  
  @media (max-width: 768px) {
    padding: 16px 8px;
    border-radius: 10px;
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;

const CategorySkeleton = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 25px 15px;
  border-radius: 16px;
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  
  @media (max-width: 768px) {
    padding: 20px 10px;
    border-radius: 12px;
  }
`;

const SkeletonCircle = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 12px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200px 100%;
  animation: ${shimmer} 1.5s infinite;
  margin-bottom: 12px;
  
  @media (max-width: 768px) {
    width: 70px;
    height: 70px;
  }
  
  @media (max-width: 480px) {
    width: 60px;
    height: 60px;
  }
`;

const SkeletonText = styled.div`
  width: 80px;
  height: 16px;
  border-radius: 4px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200px 100%;
  animation: ${shimmer} 1.5s infinite;
`;

const CategoryImageContainer = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 12px;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
  transition: all 0.3s ease;
  border: 2px solid #f0f0f0;
  
  ${CategoryCard}:hover & {
    transform: scale(1.05);
    border-color: #e53935;
    box-shadow: 0 4px 12px rgba(229, 57, 53, 0.2);
  }
  
  @media (max-width: 768px) {
    width: 70px;
    height: 70px;
  }
  
  @media (max-width: 480px) {
    width: 60px;
    height: 60px;
  }
`;

const CategoryImage = styled.img`
  width: 45px;
  height: 45px;
  object-fit: contain;
  transition: transform 0.3s ease;
  
  ${CategoryCard}:hover & {
    transform: scale(1.1);
  }
  
  @media (max-width: 768px) {
    width: 38px;
    height: 38px;
  }
  
  @media (max-width: 480px) {
    width: 32px;
    height: 32px;
  }
`;

const CategoryName = styled(Typography)`
  font-weight: 500;
  color: #333333;
  font-size: 0.85rem;
  line-height: 1.2;
  
  ${CategoryCard}:hover & {
    color: #e53935;
  }
  
  @media (max-width: 768px) {
    font-size: 0.8rem;
  }
  
  @media (max-width: 480px) {
    font-size: 0.75rem;
  }
`;

const CategorySection: React.FC<CategorySectionProps> = ({ title, categories, loading = false }) => {
  return (
    <SectionContainer>
      <SectionTitle variant="h5" component="h2">
        {title}
      </SectionTitle>
      
      <Grid container spacing={2} sx={{ marginTop: '8px' }}>
        {loading ? (
          Array.from({ length: 8 }).map((_, index) => (
            <Grid item xs={4} sm={3} md={2} lg={1.5} key={index}>
              <CategorySkeleton>
                <SkeletonCircle />
                <SkeletonText />
              </CategorySkeleton>
            </Grid>
          ))
        ) : (
          categories.map((category, index) => (
            <Grid item xs={4} sm={3} md={2} lg={1.5} key={category.id}>
              <CategoryCard 
                to={category.link} 
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CategoryImageContainer>
                  <CategoryImage src={category.image} alt={category.name} />
                </CategoryImageContainer>
                <CategoryName variant="body2">{category.name}</CategoryName>
              </CategoryCard>
            </Grid>
          ))
        )}
      </Grid>
    </SectionContainer>
  );
};

export default CategorySection;