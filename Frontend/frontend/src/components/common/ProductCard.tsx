import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Card, CardMedia, CardContent, Button, Rating } from '@mui/material';
import { Typography } from '../mui-v7-fixes';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  discount?: number;
}

const StyledCard = styled(Card)`
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  position: relative;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  }
`;

const DiscountBadge = styled.div`
  position: absolute;
  top: 10px;
  right: 10px;
  background-color: #007AFF;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-weight: bold;
  font-size: 12px;
`;

const ProductImage = styled(CardMedia)`
  height: 180px;
  background-size: contain;
  background-position: center;
  padding: 16px;
  
  @media (max-width: 768px) {
    height: 150px;
    padding: 12px;
  }
  
  @media (max-width: 480px) {
    height: 120px;
    padding: 8px;
  }
`;

const ProductContent = styled(CardContent)`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  
  @media (max-width: 768px) {
    padding: 12px;
  }
  
  @media (max-width: 480px) {
    padding: 8px;
  }
`;

const ProductName = styled(Typography)`
  font-weight: 500;
  margin-bottom: 8px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  height: 48px;
  
  @media (max-width: 768px) {
    font-size: 0.9rem;
    height: 40px;
  }
  
  @media (max-width: 480px) {
    font-size: 0.8rem;
    height: 36px;
  }
`;

const PriceContainer = styled.div`
  display: flex;
  align-items: baseline;
  margin-top: 8px;
`;

const Price = styled(Typography)`
  font-weight: bold;
  color: #007AFF;
`;

const OriginalPrice = styled(Typography)`
  text-decoration: line-through;
  color: #999;
  margin-left: 8px;
`;

const AddToCartButton = styled(Button)`
  margin-top: auto;
  background-color: #007AFF;
  
  &:hover {
    background-color: #0053cb;
  }
`;

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  price,
  originalPrice,
  image,
  rating,
  discount
}) => {
  return (
    <StyledCard>
      {discount && <DiscountBadge>-{discount}%</DiscountBadge>}
      
      <Link to={`/products/${id}`}>
        <ProductImage
          image={image}
          title={name}
        />
      </Link>
      
      <ProductContent>
        <Link to={`/products/${id}`}>
          <ProductName variant="subtitle1" component="h3">
            {name}
          </ProductName>
        </Link>
        
        <Rating value={rating} precision={0.5} size="small" readOnly />
        
        <PriceContainer>
          <Price variant="h6">Rp {price.toLocaleString()}</Price>
          {originalPrice && (
            <OriginalPrice variant="body2">
              Rp {originalPrice.toLocaleString()}
            </OriginalPrice>
          )}
        </PriceContainer>
        
        <AddToCartButton
          variant="contained"
          startIcon={<AddShoppingCartIcon />}
          fullWidth
          size="small"
        >
          Add to Cart
        </AddToCartButton>
      </ProductContent>
    </StyledCard>
  );
};

export default ProductCard;