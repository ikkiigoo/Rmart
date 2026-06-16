import React, { useState, useEffect } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import {
  Paper,
  Divider,
  IconButton,
  TextField,
  Box,
  CircularProgress,
  Breadcrumbs,
  Link as MuiLink
} from '@mui/material';
import { Typography, Button, Grid, TypographyLink, ButtonLink } from '../components/mui-v7-fixes';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import ProductSection from '../components/home/ProductSection';

// Mock cart data - in a real app, this would come from a state management system
const cartData = [
  {
    id: 1,
    name: 'Fresh Organic Apples (1kg)',
    price: 25000,
    originalPrice: 30000,
    image: 'https://via.placeholder.com/300/FFAA33?text=Apples',
    quantity: 2,
    stock: 50
  },
  {
    id: 3,
    name: 'Organic Milk (1L)',
    price: 18000,
    originalPrice: 20000,
    image: 'https://via.placeholder.com/300/AA33FF?text=Milk',
    quantity: 1,
    stock: 30
  },
  {
    id: 6,
    name: 'Chocolate Chip Cookies',
    price: 12000,
    image: 'https://via.placeholder.com/300/AAFF33?text=Cookies',
    quantity: 3,
    stock: 20
  }
];

// Recommended products
const recommendedProducts = [
  {
    id: 2,
    name: 'Whole Grain Bread',
    price: 15000,
    image: 'https://via.placeholder.com/300/33FFAA?text=Bread',
    rating: 4.0
  },
  {
    id: 4,
    name: 'Premium Coffee Beans (250g)',
    price: 45000,
    image: 'https://via.placeholder.com/300/FF33AA?text=Coffee',
    rating: 4.7
  },
  {
    id: 5,
    name: 'Fresh Orange Juice (1L)',
    price: 22000,
    originalPrice: 28000,
    image: 'https://via.placeholder.com/300/33AAFF?text=Juice',
    rating: 4.3,
    discount: 21
  },
  {
    id: 7,
    name: 'Premium Instant Noodles (Pack of 5)',
    price: 18000,
    originalPrice: 25000,
    image: 'https://via.placeholder.com/300/FF5733?text=Noodles',
    rating: 4.1,
    discount: 28
  }
];

const PageContainer = styled.div`
  padding: 20px 0;
`;

const CartItemContainer = styled(Paper)`
  padding: 16px;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
`;

const ProductImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: contain;
  margin-right: 16px;
`;

const ProductInfo = styled.div`
  flex: 1;
`;

const ProductName = styled(Typography)`
  font-weight: 500;
`;

const PriceContainer = styled.div`
  display: flex;
  align-items: baseline;
  margin-top: 4px;
`;

const Price = styled(Typography)`
  font-weight: bold;
  color: #e53935;
`;

const OriginalPrice = styled(Typography)`
  text-decoration: line-through;
  color: #999;
  margin-left: 8px;
`;

const QuantitySelector = styled.div`
  display: flex;
  align-items: center;
  margin-top: 8px;
`;

const QuantityInput = styled(TextField)`
  width: 40px;
  margin: 0 8px;
  
  input {
    text-align: center;
    padding: 6px;
  }
`;

const CartSummary = styled(Paper)`
  padding: 16px;
  position: sticky;
  top: 80px;
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
`;

const TotalRow = styled(SummaryRow)`
  font-weight: bold;
  font-size: 1.1rem;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #eee;
`;

const EmptyCartContainer = styled.div`
  text-align: center;
  padding: 40px 0;
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
`;

const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<any[]>([]);
  
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          // Try to fetch from API
          const response = await fetch('http://localhost:8191/api/cart', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          
          if (response.ok) {
            const data = await response.json();
            if (data.status) {
              setCart(data.data.items || []);
            } else {
              setCart(cartData); // Fallback to mock data
            }
          } else {
            setCart(cartData); // Fallback to mock data
          }
        } else {
          setCart(cartData); // Fallback to mock data
        }
      } catch (error) {
        console.error('Error fetching cart:', error);
        setCart(cartData); // Fallback to mock data
      } finally {
        setLoading(false);
      }
    };
    
    fetchCart();
  }, []);
  
  const handleQuantityChange = (id: number, value: number) => {
    if (value < 1) return;
    
    setCart(cart.map(item => 
      item.id === id ? { ...item, quantity: value } : item
    ));
  };
  
  const handleRemoveItem = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };
  
  const calculateSubtotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };
  
  const calculateDiscount = () => {
    return cart.reduce((total, item) => {
      if (item.originalPrice) {
        return total + ((item.originalPrice - item.price) * item.quantity);
      }
      return total;
    }, 0);
  };
  
  const calculateShipping = () => {
    // Simple shipping calculation
    const subtotal = calculateSubtotal();
    return subtotal > 100000 ? 0 : 15000;
  };
  
  const calculateTotal = () => {
    return calculateSubtotal() + calculateShipping();
  };
  
  if (loading) {
    return (
      <LoadingContainer>
        <CircularProgress color="primary" />
      </LoadingContainer>
    );
  }
  
  if (cart.length === 0) {
    return (
      <PageContainer>
        <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
          <MuiLink component={RouterLink as any} to="/" color="inherit">
            Home
          </MuiLink>
          <Typography color="text.primary">Cart</Typography>
        </Breadcrumbs>
        
        <EmptyCartContainer>
          <Typography variant="h5" gutterBottom>
            Your cart is empty
          </Typography>
          <Typography variant="body1" color="textSecondary" paragraph>
            Looks like you haven't added any products to your cart yet.
          </Typography>
          <ButtonLink 
            variant="contained" 
            color="primary" 
            to="/products"
          >
            Continue Shopping
          </ButtonLink>
        </EmptyCartContainer>
        
        <Box sx={{ mt: 6 }}>
          <ProductSection 
            title="Recommended Products" 
            viewAllLink="/products" 
            products={recommendedProducts} 
          />
        </Box>
      </PageContainer>
    );
  }
  
  return (
    <PageContainer>
      <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
        <MuiLink component={RouterLink as any} to="/" color="inherit">
          Home
        </MuiLink>
        <Typography color="text.primary">Cart</Typography>
      </Breadcrumbs>
      
      <Typography variant="h5" component="h1" gutterBottom>
        Shopping Cart ({cart.length} {cart.length === 1 ? 'item' : 'items'})
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          {cart.map((item) => (
            <CartItemContainer key={item.id}>
              <ProductImage src={item.image} alt={item.name} />
              
              <ProductInfo>
                <TypographyLink variant="subtitle1" to={`/products/${item.id}`}>
                  {item.name}
                </TypographyLink>
                
                <PriceContainer>
                  <Price variant="body1">
                    Rp {item.price.toLocaleString()}
                  </Price>
                  
                  {item.originalPrice && (
                    <OriginalPrice variant="body2">
                      Rp {item.originalPrice.toLocaleString()}
                    </OriginalPrice>
                  )}
                </PriceContainer>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
                  <QuantitySelector>
                    <IconButton 
                      size="small" 
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      <RemoveIcon fontSize="small" />
                    </IconButton>
                    
                    <QuantityInput
                      size="small"
                      value={item.quantity}
                      onChange={(e) => {
                        const value = parseInt(e.target.value);
                        if (!isNaN(value)) {
                          handleQuantityChange(item.id, value);
                        }
                      }}
                      inputProps={{ min: 1, max: item.stock }}
                    />
                    
                    <IconButton 
                      size="small" 
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                      disabled={item.quantity >= item.stock}
                    >
                      <AddIcon fontSize="small" />
                    </IconButton>
                  </QuantitySelector>
                  
                  <Typography variant="body1" fontWeight="bold">
                    Rp {(item.price * item.quantity).toLocaleString()}
                  </Typography>
                </Box>
              </ProductInfo>
              
              <IconButton 
                color="error" 
                onClick={() => handleRemoveItem(item.id)}
                sx={{ ml: 1 }}
              >
                <DeleteOutlineIcon />
              </IconButton>
            </CartItemContainer>
          ))}
          
          <ButtonLink 
            variant="outlined" 
            to="/products"
            sx={{ mt: 2 }}
          >
            Continue Shopping
          </ButtonLink>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <CartSummary>
            <Typography variant="h6" gutterBottom>
              Order Summary
            </Typography>
            
            <Divider sx={{ mb: 2 }} />
            
            <SummaryRow>
              <Typography variant="body1">Subtotal</Typography>
              <Typography variant="body1">
                Rp {calculateSubtotal().toLocaleString()}
              </Typography>
            </SummaryRow>
            
            <SummaryRow>
              <Typography variant="body1">Discount</Typography>
              <Typography variant="body1" color="error">
                - Rp {calculateDiscount().toLocaleString()}
              </Typography>
            </SummaryRow>
            
            <SummaryRow>
              <Typography variant="body1">Shipping</Typography>
              <Typography variant="body1">
                {calculateShipping() === 0 
                  ? 'Free' 
                  : `Rp ${calculateShipping().toLocaleString()}`}
              </Typography>
            </SummaryRow>
            
            <TotalRow>
              <Typography variant="body1">Total</Typography>
              <Typography variant="body1">
                Rp {calculateTotal().toLocaleString()}
              </Typography>
            </TotalRow>
            
            <Button 
              variant="contained" 
              color="primary" 
              fullWidth 
              size="large"
              sx={{ mt: 2 }}
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
            </Button>
          </CartSummary>
        </Grid>
      </Grid>
      
      <Box sx={{ mt: 6 }}>
        <ProductSection 
          title="You Might Also Like" 
          viewAllLink="/products" 
          products={recommendedProducts} 
        />
      </Box>
    </PageContainer>
  );
};

export default CartPage;