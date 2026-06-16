import React, { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import {
  Typography,
  Button,
  Paper,
  Divider,
  TextField,
  Box,
  Breadcrumbs,
  Link as MuiLink,
  Stepper,
  Step,
  StepLabel,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel
} from '@mui/material';
import { Grid } from '../components/mui-v7-fixes';

// Mock cart data - in a real app, this would come from a state management system
const cartData = [
  {
    id: 1,
    name: 'Fresh Organic Apples (1kg)',
    price: 25000,
    quantity: 2,
  },
  {
    id: 3,
    name: 'Organic Milk (1L)',
    price: 18000,
    quantity: 1,
  },
  {
    id: 6,
    name: 'Chocolate Chip Cookies',
    price: 12000,
    quantity: 3,
  }
];

const PageContainer = styled.div`
  padding: 20px 0;
`;

const CheckoutPaper = styled(Paper)`
  padding: 24px;
  margin-bottom: 24px;
`;

const SectionTitle = styled(Typography)`
  font-weight: 500;
  margin-bottom: 16px;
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

const CartItem = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
`;

const steps = ['Shipping', 'Payment', 'Review'];

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    address: '',
    city: '',
    postalCode: '',
    phone: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('credit-card');
  
  const handleShippingInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setShippingInfo({
      ...shippingInfo,
      [name]: value
    });
  };
  
  const handlePaymentMethodChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPaymentMethod(e.target.value);
  };
  
  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };
  
  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };
  
  const handlePlaceOrder = () => {
    // In a real app, you would submit the order to your backend
    navigate('/order-confirmation');
  };
  
  const calculateSubtotal = () => {
    return cartData.reduce((total, item) => total + (item.price * item.quantity), 0);
  };
  
  const calculateShipping = () => {
    // Simple shipping calculation
    const subtotal = calculateSubtotal();
    return subtotal > 100000 ? 0 : 15000;
  };
  
  const calculateTotal = () => {
    return calculateSubtotal() + calculateShipping();
  };
  
  const renderShippingStep = () => (
    <CheckoutPaper>
      <SectionTitle variant="h6">Shipping Information</SectionTitle>
      
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField
            name="fullName"
            label="Full Name"
            fullWidth
            required
            value={shippingInfo.fullName}
            onChange={handleShippingInfoChange}
          />
        </Grid>
        
        <Grid item xs={12}>
          <TextField
            name="address"
            label="Address"
            fullWidth
            required
            multiline
            rows={2}
            value={shippingInfo.address}
            onChange={handleShippingInfoChange}
          />
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <TextField
            name="city"
            label="City"
            fullWidth
            required
            value={shippingInfo.city}
            onChange={handleShippingInfoChange}
          />
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <TextField
            name="postalCode"
            label="Postal Code"
            fullWidth
            required
            value={shippingInfo.postalCode}
            onChange={handleShippingInfoChange}
          />
        </Grid>
        
        <Grid item xs={12}>
          <TextField
            name="phone"
            label="Phone Number"
            fullWidth
            required
            value={shippingInfo.phone}
            onChange={handleShippingInfoChange}
          />
        </Grid>
      </Grid>
      
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Button
          variant="contained"
          onClick={handleNext}
          disabled={
            !shippingInfo.fullName ||
            !shippingInfo.address ||
            !shippingInfo.city ||
            !shippingInfo.postalCode ||
            !shippingInfo.phone
          }
        >
          Next
        </Button>
      </Box>
    </CheckoutPaper>
  );
  
  const renderPaymentStep = () => (
    <CheckoutPaper>
      <SectionTitle variant="h6">Payment Method</SectionTitle>
      
      <FormControl component="fieldset">
        <RadioGroup
          name="paymentMethod"
          value={paymentMethod}
          onChange={handlePaymentMethodChange}
        >
          <FormControlLabel
            value="credit-card"
            control={<Radio />}
            label="Credit Card"
          />
          <Box sx={{ ml: 4, mb: 2, display: paymentMethod === 'credit-card' ? 'block' : 'none' }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  label="Card Number"
                  fullWidth
                  placeholder="1234 5678 9012 3456"
                />
              </Grid>
              
              <Grid item xs={6}>
                <TextField
                  label="Expiry Date"
                  fullWidth
                  placeholder="MM/YY"
                />
              </Grid>
              
              <Grid item xs={6}>
                <TextField
                  label="CVV"
                  fullWidth
                  placeholder="123"
                />
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  label="Cardholder Name"
                  fullWidth
                />
              </Grid>
            </Grid>
          </Box>
          
          <FormControlLabel
            value="bank-transfer"
            control={<Radio />}
            label="Bank Transfer"
          />
          <Box sx={{ ml: 4, mb: 2, display: paymentMethod === 'bank-transfer' ? 'block' : 'none' }}>
            <Typography variant="body2">
              Please transfer the total amount to the following bank account:
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              Bank: Bank Central Asia (BCA)<br />
              Account Number: 1234567890<br />
              Account Name: AlfaShop Indonesia
            </Typography>
          </Box>
          
          <FormControlLabel
            value="cash-on-delivery"
            control={<Radio />}
            label="Cash on Delivery"
          />
        </RadioGroup>
      </FormControl>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
        <Button onClick={handleBack}>
          Back
        </Button>
        <Button
          variant="contained"
          onClick={handleNext}
        >
          Next
        </Button>
      </Box>
    </CheckoutPaper>
  );
  
  const renderReviewStep = () => (
    <CheckoutPaper>
      <SectionTitle variant="h6">Order Review</SectionTitle>
      
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle1" gutterBottom>
          Shipping Information
        </Typography>
        <Typography variant="body2">
          {shippingInfo.fullName}<br />
          {shippingInfo.address}<br />
          {shippingInfo.city}, {shippingInfo.postalCode}<br />
          Phone: {shippingInfo.phone}
        </Typography>
      </Box>
      
      <Divider sx={{ my: 2 }} />
      
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle1" gutterBottom>
          Payment Method
        </Typography>
        <Typography variant="body2">
          {paymentMethod === 'credit-card' && 'Credit Card'}
          {paymentMethod === 'bank-transfer' && 'Bank Transfer'}
          {paymentMethod === 'cash-on-delivery' && 'Cash on Delivery'}
        </Typography>
      </Box>
      
      <Divider sx={{ my: 2 }} />
      
      <Box>
        <Typography variant="subtitle1" gutterBottom>
          Order Items
        </Typography>
        
        {cartData.map((item) => (
          <CartItem key={item.id}>
            <Typography variant="body2">
              {item.name} x {item.quantity}
            </Typography>
            <Typography variant="body2">
              Rp {(item.price * item.quantity).toLocaleString()}
            </Typography>
          </CartItem>
        ))}
      </Box>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
        <Button onClick={handleBack}>
          Back
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={handlePlaceOrder}
        >
          Place Order
        </Button>
      </Box>
    </CheckoutPaper>
  );
  
  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return renderShippingStep();
      case 1:
        return renderPaymentStep();
      case 2:
        return renderReviewStep();
      default:
        return null;
    }
  };
  
  return (
    <PageContainer>
      <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
        <MuiLink component={RouterLink} to="/" color="inherit">
          Home
        </MuiLink>
        <MuiLink component={RouterLink} to="/cart" color="inherit">
          Cart
        </MuiLink>
        <Typography color="text.primary">Checkout</Typography>
      </Breadcrumbs>
      
      <Typography variant="h5" component="h1" gutterBottom>
        Checkout
      </Typography>
      
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          {renderStepContent()}
        </Grid>
        
        <Grid item xs={12} md={4}>
          <CartSummary>
            <Typography variant="h6" gutterBottom>
              Order Summary
            </Typography>
            
            <Divider sx={{ mb: 2 }} />
            
            {cartData.map((item) => (
              <CartItem key={item.id}>
                <Typography variant="body2">
                  {item.name} x {item.quantity}
                </Typography>
                <Typography variant="body2">
                  Rp {(item.price * item.quantity).toLocaleString()}
                </Typography>
              </CartItem>
            ))}
            
            <Divider sx={{ my: 2 }} />
            
            <SummaryRow>
              <Typography variant="body1">Subtotal</Typography>
              <Typography variant="body1">
                Rp {calculateSubtotal().toLocaleString()}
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
          </CartSummary>
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default CheckoutPage;