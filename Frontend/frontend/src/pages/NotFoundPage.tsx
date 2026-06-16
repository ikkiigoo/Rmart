import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import styled from 'styled-components';
import { Typography, Button, Container, Box } from '@mui/material';

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  text-align: center;
  padding: 20px;
`;

const ErrorCode = styled(Typography)`
  font-size: 120px;
  font-weight: bold;
  color: #e53935;
  line-height: 1;
  
  @media (max-width: 600px) {
    font-size: 80px;
  }
`;

const NotFoundPage: React.FC = () => {
  return (
    <PageContainer>
      <Container maxWidth="md">
        <ErrorCode variant="h1">404</ErrorCode>
        
        <Typography variant="h4" gutterBottom>
          Page Not Found
        </Typography>
        
        <Typography variant="body1" color="textSecondary" paragraph>
          The page you are looking for might have been removed, had its name changed,
          or is temporarily unavailable.
        </Typography>
        
        <Box sx={{ mt: 4 }}>
          <Button
            variant="contained"
            color="primary"
            component={RouterLink}
            to="/"
            size="large"
          >
            Back to Home
          </Button>
        </Box>
      </Container>
    </PageContainer>
  );
};

export default NotFoundPage;