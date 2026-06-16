import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import styled from 'styled-components';
import {
  Typography,
  Paper,
  Tabs,
  Tab,
  Box,
  TextField,
  Button,
  Divider,
  List,
  ListItem,
  ListItemText,
  Chip,
  Avatar,
  Breadcrumbs,
  Link as MuiLink
} from '@mui/material';
import { Grid } from '../components/mui-v7-fixes';
import PersonIcon from '@mui/icons-material/Person';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocationOnIcon from '@mui/icons-material/LocationOn';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const PageContainer = styled.div`
  padding: 20px 0;
`;

const ProfilePaper = styled(Paper)`
  padding: 24px;
`;

const UserInfoContainer = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 24px;
`;

const UserAvatar = styled(Avatar)`
  width: 80px;
  height: 80px;
  margin-right: 16px;
`;

const TabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`profile-tabpanel-${index}`}
      aria-labelledby={`profile-tab-${index}`}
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

// Mock data
const userData = {
  name: 'John Doe',
  email: 'john.doe@example.com',
  phone: '+62 812 3456 7890',
  joinDate: 'January 15, 2023'
};

const orderData = [
  {
    id: 'ORD-12345',
    date: '2023-06-15',
    total: 150000,
    status: 'Delivered'
  },
  {
    id: 'ORD-12346',
    date: '2023-07-20',
    total: 85000,
    status: 'Processing'
  },
  {
    id: 'ORD-12347',
    date: '2023-08-05',
    total: 210000,
    status: 'Shipped'
  }
];

const addressData = [
  {
    id: 1,
    name: 'Home',
    address: 'Jl. Sudirman No. 123, Jakarta Pusat',
    isDefault: true
  },
  {
    id: 2,
    name: 'Office',
    address: 'Jl. Gatot Subroto No. 456, Jakarta Selatan',
    isDefault: false
  }
];

const ProfilePage: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [orders, setOrders] = useState(orderData);
  const [profileData, setProfileData] = useState({
    name: userData.name,
    email: userData.email,
    phone: userData.phone,
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const response = await fetch('http://localhost:8191/api/orders', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          
          if (response.ok) {
            const data = await response.json();
            if (data.status && data.data.orders) {
              const formattedOrders = data.data.orders.map((order: any) => ({
                id: `ORD-${order.id}`,
                date: new Date(order.createdAt).toLocaleDateString(),
                total: order.totalAmount,
                status: order.status === 'pending' ? 'Processing' : 
                       order.status === 'shipped' ? 'Shipped' : 
                       order.status === 'delivered' ? 'Delivered' : 'Processing'
              }));
              setOrders(formattedOrders);
            }
          }
        }
      } catch (error) {
        console.error('Error fetching orders:', error);
      }
    };
    
    if (tabValue === 1) { // Orders tab
      fetchOrders();
    }
  }, [tabValue]);
  
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };
  
  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfileData({
      ...profileData,
      [name]: value
    });
  };
  
  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would call your API to update the profile
    alert('Profile updated successfully!');
  };
  
  const handlePasswordUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would call your API to update the password
    alert('Password updated successfully!');
    setProfileData({
      ...profileData,
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
  };
  
  return (
    <PageContainer>
      <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
        <MuiLink href="/" color="inherit">
          Home
        </MuiLink>
        <Typography color="text.primary">My Profile</Typography>
      </Breadcrumbs>
      
      <ProfilePaper>
        <UserInfoContainer>
          <UserAvatar>
            {userData.name.charAt(0)}
          </UserAvatar>
          <div>
            <Typography variant="h5">{userData.name}</Typography>
            <Typography variant="body2" color="textSecondary">
              Member since {userData.joinDate}
            </Typography>
          </div>
        </UserInfoContainer>
        
        <Tabs 
          value={tabValue} 
          onChange={handleTabChange}
          aria-label="profile tabs"
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab icon={<PersonIcon />} label="Profile" id="profile-tab-0" />
          <Tab icon={<ShoppingBagIcon />} label="Orders" id="profile-tab-1" />
          <Tab icon={<FavoriteIcon />} label="Wishlist" id="profile-tab-2" />
          <Tab icon={<LocationOnIcon />} label="Addresses" id="profile-tab-3" />
        </Tabs>
        
        <TabPanel value={tabValue} index={0}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                Personal Information
              </Typography>
              
              <form onSubmit={handleProfileUpdate}>
                <TextField
                  name="name"
                  label="Full Name"
                  fullWidth
                  margin="normal"
                  value={profileData.name}
                  onChange={handleProfileChange}
                />
                
                <TextField
                  name="email"
                  label="Email"
                  fullWidth
                  margin="normal"
                  value={profileData.email}
                  onChange={handleProfileChange}
                />
                
                <TextField
                  name="phone"
                  label="Phone Number"
                  fullWidth
                  margin="normal"
                  value={profileData.phone}
                  onChange={handleProfileChange}
                />
                
                <Button 
                  type="submit" 
                  variant="contained" 
                  color="primary"
                  sx={{ mt: 2 }}
                >
                  Update Profile
                </Button>
              </form>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                Change Password
              </Typography>
              
              <form onSubmit={handlePasswordUpdate}>
                <TextField
                  name="currentPassword"
                  label="Current Password"
                  type="password"
                  fullWidth
                  margin="normal"
                  value={profileData.currentPassword}
                  onChange={handleProfileChange}
                />
                
                <TextField
                  name="newPassword"
                  label="New Password"
                  type="password"
                  fullWidth
                  margin="normal"
                  value={profileData.newPassword}
                  onChange={handleProfileChange}
                />
                
                <TextField
                  name="confirmPassword"
                  label="Confirm New Password"
                  type="password"
                  fullWidth
                  margin="normal"
                  value={profileData.confirmPassword}
                  onChange={handleProfileChange}
                />
                
                <Button 
                  type="submit" 
                  variant="contained" 
                  color="primary"
                  sx={{ mt: 2 }}
                >
                  Change Password
                </Button>
              </form>
            </Grid>
          </Grid>
        </TabPanel>
        
        <TabPanel value={tabValue} index={1}>
          <Typography variant="h6" gutterBottom>
            Order History
          </Typography>
          
          <List>
            {orders.map((order) => (
              <React.Fragment key={order.id}>
                <ListItem 
                  onClick={() => window.location.href = `/orders/${order.id}`}
                  sx={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    textDecoration: 'none',
                    color: 'inherit',
                    cursor: 'pointer'
                  }}
                >
                  <ListItemText
                    primary={order.id}
                    secondary={`Date: ${order.date}`}
                  />
                  <div>
                    <Typography variant="body2" sx={{ textAlign: 'right' }}>
                      Rp {order.total.toLocaleString()}
                    </Typography>
                    <Chip 
                      label={order.status} 
                      size="small"
                      color={
                        order.status === 'Delivered' ? 'success' :
                        order.status === 'Shipped' ? 'primary' : 'default'
                      }
                      sx={{ mt: 1 }}
                    />
                  </div>
                </ListItem>
                <Divider />
              </React.Fragment>
            ))}
          </List>
        </TabPanel>
        
        <TabPanel value={tabValue} index={2}>
          <Typography variant="h6" gutterBottom>
            My Wishlist
          </Typography>
          
          <Typography variant="body1" color="textSecondary">
            You don't have any items in your wishlist yet.
          </Typography>
        </TabPanel>
        
        <TabPanel value={tabValue} index={3}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6">
              My Addresses
            </Typography>
            
            <Button variant="contained" color="primary">
              Add New Address
            </Button>
          </Box>
          
          <Grid container spacing={2}>
            {addressData.map((address) => (
              <Grid item xs={12} sm={6} key={address.id}>
                <Paper sx={{ p: 2, position: 'relative' }}>
                  <Typography variant="subtitle1">
                    {address.name}
                    {address.isDefault && (
                      <Chip 
                        label="Default" 
                        size="small" 
                        color="primary"
                        sx={{ ml: 1 }}
                      />
                    )}
                  </Typography>
                  
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    {address.address}
                  </Typography>
                  
                  <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                    <Button size="small" variant="outlined">
                      Edit
                    </Button>
                    {!address.isDefault && (
                      <Button size="small" variant="outlined" color="error">
                        Delete
                      </Button>
                    )}
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </TabPanel>
      </ProfilePaper>
    </PageContainer>
  );
};

export default ProfilePage;