import React, { useState, useEffect } from 'react';
import { useParams, Link as RouterLink, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import {
  Typography,
  Breadcrumbs,
  Link as MuiLink,
  Button,
  Rating,
  Tabs,
  Tab,
  Box,
  Divider,
  CircularProgress,
  TextField,
  IconButton,
  Alert
} from '@mui/material';
import { Grid } from '../components/mui-v7-fixes';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ProductSection from '../components/home/ProductSection';
import { useProducts } from '../context/ProductContext';
import { productService } from '../services/api';

// Mock data - in a real app, this would come from an API
const productData = [
  {
    id: 1,
    name: 'Fresh Organic Apples (1kg)',
    price: 25000,
    originalPrice: 30000,
    images: [
      'https://via.placeholder.com/600/FFAA33?text=Apples+1',
      'https://via.placeholder.com/600/FFAA33?text=Apples+2',
      'https://via.placeholder.com/600/FFAA33?text=Apples+3'
    ],
    rating: 4.5,
    reviewCount: 120,
    discount: 17,
    description: 'Fresh organic apples sourced directly from local farmers. These apples are grown without the use of harmful pesticides and chemicals, making them a healthy choice for you and your family. Each apple is handpicked to ensure the best quality.',
    specifications: {
      weight: '1kg (approximately 5-6 apples)',
      origin: 'Local Farm',
      storage: 'Keep refrigerated',
      shelfLife: '7-10 days when refrigerated'
    },
    stock: 50,
    category: 'groceries'
  }
];

// Related products
const relatedProducts = [
  {
    id: 2,
    name: 'Whole Grain Bread',
    price: 15000,
    image: 'https://via.placeholder.com/300/33FFAA?text=Bread',
    rating: 4.0,
    category: 'groceries'
  },
  {
    id: 3,
    name: 'Organic Milk (1L)',
    price: 18000,
    originalPrice: 20000,
    image: 'https://via.placeholder.com/300/AA33FF?text=Milk',
    rating: 4.8,
    discount: 10,
    category: 'groceries'
  },
  {
    id: 6,
    name: 'Chocolate Chip Cookies',
    price: 12000,
    image: 'https://via.placeholder.com/300/AAFF33?text=Cookies',
    rating: 4.2,
    category: 'groceries'
  },
  {
    id: 7,
    name: 'Premium Instant Noodles (Pack of 5)',
    price: 18000,
    originalPrice: 25000,
    image: 'https://via.placeholder.com/300/FF5733?text=Noodles',
    rating: 4.1,
    discount: 28,
    category: 'groceries'
  }
];

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const PageContainer = styled.div`
  padding: 20px 0;
`;

const ProductImage = styled.img`
  width: 100%;
  height: auto;
  object-fit: contain;
  border-radius: 8px;
`;

const ThumbnailContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 10px;
`;

const Thumbnail = styled.img<{ active: boolean }>`
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 4px;
  cursor: pointer;
  border: 2px solid ${props => props.active ? '#007AFF' : 'transparent'};
  
  &:hover {
    border-color: ${props => props.active ? '#007AFF' : '#ddd'};
  }
`;

const ProductTitle = styled(Typography)`
  font-weight: 500;
  margin-bottom: 8px;
`;

const PriceContainer = styled.div`
  display: flex;
  align-items: baseline;
  margin: 16px 0;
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

const DiscountBadge = styled.span`
  background-color: #007AFF;
  color: white;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: bold;
  margin-left: 10px;
`;

const QuantitySelector = styled.div`
  display: flex;
  align-items: center;
  margin: 20px 0;
`;

const QuantityInput = styled(TextField)`
  width: 60px;
  margin: 0 10px;
  
  input {
    text-align: center;
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  
  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const StockInfo = styled(Typography)<{ inStock: boolean }>`
  color: ${props => props.inStock ? '#4caf50' : '#f44336'};
  margin-bottom: 16px;
`;

const TabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`product-tabpanel-${index}`}
      aria-labelledby={`product-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ pt: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
};

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
`;

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getProductById, products } = useProducts();
  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState<any | null>(null);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [tabValue, setTabValue] = useState(0);

  useEffect(() => {
    if (id && products.length > 0) {
      const foundProduct = getProductById(Number(id));
      if (foundProduct) {
        setProduct(foundProduct);
        setError('');
      } else {
        setError('Product not found');
      }
      setLoading(false);
    }
  }, [id, products, getProductById]);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleQuantityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(event.target.value);
    if (!isNaN(value) && value > 0) {
      setQuantity(value);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  if (loading) {
    return (
      <LoadingContainer>
        <CircularProgress color="primary" />
      </LoadingContainer>
    );
  }

  if (error || !product) {
    return (
      <PageContainer>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error || 'Product not found'}
        </Alert>
        <Typography variant="h5" align="center">
          {error === 'Product not found or has been removed' 
            ? 'This product has been removed from our catalog' 
            : 'Product not found'}
        </Typography>
        <Box sx={{ textAlign: 'center', mt: 2 }}>
          <Button 
            onClick={() => navigate('/products')} 
            variant="contained" 
            color="primary"
          >
            Back to Products
          </Button>
        </Box>
      </PageContainer>
    );
  }

  const inStock = product.stock > 0;

  return (
    <PageContainer>
      <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
        <MuiLink href="/" color="inherit">
          Home
        </MuiLink>
        <MuiLink href="/products" color="inherit">
          Products
        </MuiLink>
        <Typography color="text.primary">{product.name}</Typography>
      </Breadcrumbs>

      <Grid container spacing={4}>
        <Grid item xs={12} md={5}>
          <ProductImage 
            src={product.images?.[selectedImage] || product.image || product.images?.[0]} 
            alt={product.name} 
          />
          
          {product.images && product.images.length > 1 && (
            <ThumbnailContainer>
              {product.images.map((image: string, index: number) => (
                <Thumbnail 
                  key={index}
                  src={image}
                  alt={`${product.name} thumbnail ${index + 1}`}
                  active={selectedImage === index}
                  onClick={() => setSelectedImage(index)}
                />
              ))}
            </ThumbnailContainer>
          )}
        </Grid>
        
        <Grid item xs={12} md={7}>
          <ProductTitle variant="h4">
            {product.name}
          </ProductTitle>
          
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Rating value={product.rating || 0} precision={0.5} readOnly />
            <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
              ({product.sold || 0} sold)
            </Typography>
          </Box>
          
          <PriceContainer>
            <Price variant="h5">
              Rp {product.price.toLocaleString()}
            </Price>
            
            {product.originalPrice && (
              <>
                <OriginalPrice variant="body1">
                  Rp {product.originalPrice.toLocaleString()}
                </OriginalPrice>
                <DiscountBadge>-{product.discount}%</DiscountBadge>
              </>
            )}
          </PriceContainer>
          
          <StockInfo variant="body2" inStock={inStock}>
            {inStock ? `In Stock (${product.stock} available)` : 'Out of Stock'}
          </StockInfo>
          
          <Typography variant="body1" paragraph>
            {product.description}
          </Typography>
          
          <Divider sx={{ my: 2 }} />
          
          <QuantitySelector>
            <IconButton 
              size="small" 
              onClick={decreaseQuantity}
              disabled={quantity <= 1}
            >
              <RemoveIcon />
            </IconButton>
            
            <QuantityInput
              size="small"
              value={quantity}
              onChange={handleQuantityChange}
              inputProps={{ min: 1, max: product.stock }}
            />
            
            <IconButton 
              size="small" 
              onClick={increaseQuantity}
              disabled={quantity >= product.stock}
            >
              <AddIcon />
            </IconButton>
          </QuantitySelector>
          
          <ActionButtons>
            <Button
              variant="contained"
              color="primary"
              size="large"
              startIcon={<ShoppingCartIcon />}
              fullWidth
              disabled={!inStock}
            >
              Add to Cart
            </Button>
            
            <Button
              variant="outlined"
              size="large"
              startIcon={<FavoriteBorderIcon />}
              fullWidth
            >
              Add to Wishlist
            </Button>
          </ActionButtons>
        </Grid>
      </Grid>
      
      <Box sx={{ mt: 4 }}>
        <Tabs 
          value={tabValue} 
          onChange={handleTabChange}
          aria-label="product information tabs"
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label="Description" id="product-tab-0" />
          <Tab label="Specifications" id="product-tab-1" />
          <Tab label="Reviews" id="product-tab-2" />
        </Tabs>
        
        <TabPanel value={tabValue} index={0}>
          <Typography variant="body1">
            {product.description}
          </Typography>
        </TabPanel>
        
        <TabPanel value={tabValue} index={1}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" sx={{ fontWeight: 'bold', display: 'inline' }}>
                Stock:
              </Typography>{' '}
              <Typography variant="body2" sx={{ display: 'inline' }}>
                {product.stock} units
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" sx={{ fontWeight: 'bold', display: 'inline' }}>
                Category:
              </Typography>{' '}
              <Typography variant="body2" sx={{ display: 'inline' }}>
                {product.category?.name || 'N/A'}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" sx={{ fontWeight: 'bold', display: 'inline' }}>
                Rating:
              </Typography>{' '}
              <Typography variant="body2" sx={{ display: 'inline' }}>
                {product.rating}/5.0
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" sx={{ fontWeight: 'bold', display: 'inline' }}>
                Sold:
              </Typography>{' '}
              <Typography variant="body2" sx={{ display: 'inline' }}>
                {product.sold} items
              </Typography>
            </Grid>
          </Grid>
        </TabPanel>
        
        <TabPanel value={tabValue} index={2}>
          <Typography variant="body1">
            Customer reviews will be displayed here.
          </Typography>
        </TabPanel>
      </Box>
      
      <Box sx={{ mt: 6 }}>
        <ProductSection 
          title="Related Products" 
          viewAllLink="/products" 
          products={relatedProducts.map(p => ({
            ...p,
            image: p.image
          }))} 
        />
      </Box>
    </PageContainer>
  );
};

export default ProductDetailPage;