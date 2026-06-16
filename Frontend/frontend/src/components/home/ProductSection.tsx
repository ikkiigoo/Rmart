import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Typography, Grid, ButtonLink } from '../mui-v7-fixes';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ProductCard from '../common/ProductCard';
import { useProducts } from '../../context/ProductContext';

interface Product {
  id?: number;
  name: string;
  price: number;
  originalPrice?: number;
  image?: string;
  images?: string[];
  rating?: number;
  discount?: number;
}

interface ProductSectionProps {
  title: string;
  viewAllLink: string;
  products?: Product[];
}

const SectionContainer = styled.div`
  margin-bottom: 40px;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const SectionTitle = styled(Typography)`
  font-weight: bold;
  position: relative;
  padding-bottom: 10px;
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 60px;
    height: 3px;
    background-color: #007AFF;
  }
`;

const ViewAllButton = styled(ButtonLink)`
  color: #007AFF;
  
  &:hover {
    background-color: rgba(0, 122, 255, 0.1);
  }
`;

const ProductSection: React.FC<ProductSectionProps> = ({ title, viewAllLink, products: propProducts }) => {
  const { products: allProducts } = useProducts();
  const products = propProducts || allProducts.slice(0, 6);
  return (
    <SectionContainer>
      <SectionHeader>
        <SectionTitle variant="h5" component="h2">
          {title}
        </SectionTitle>
        
        <ViewAllButton
          to={viewAllLink}
          endIcon={<ArrowForwardIcon />}
        >
          View All
        </ViewAllButton>
      </SectionHeader>
      
      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid item xs={6} sm={4} md={3} lg={2} key={product.id}>
            <ProductCard
              id={product.id || 0}
              name={product.name}
              price={product.price}
              originalPrice={product.originalPrice}
              image={product.image || product.images?.[0] || ''}
              rating={product.rating || 0}
              discount={product.discount}
            />
          </Grid>
        ))}
      </Grid>
    </SectionContainer>
  );
};

export default ProductSection;