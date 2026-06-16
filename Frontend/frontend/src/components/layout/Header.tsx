import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { AppBar, Toolbar, IconButton, Badge, InputBase, Menu, MenuItem } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const HeaderContainer = styled(AppBar)`
  background-color: #e53935;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const LogoContainer = styled(Link)`
  display: flex;
  align-items: center;
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  margin-right: 20px;
  
  @media (max-width: 768px) {
    font-size: 1.3rem;
    margin-right: 10px;
  }
  
  @media (max-width: 480px) {
    font-size: 1.1rem;
    margin-right: 5px;
  }
`;

const SearchContainer = styled.div`
  display: none;
`;

const SearchIconWrapper = styled.div`
  padding: 0 16px;
  height: 100%;
  position: absolute;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StyledInputBase = styled(InputBase)`
  color: white;
  width: 100%;
  
  & .MuiInputBase-input {
    padding: 8px 8px 8px 48px;
    width: 100%;
  }
`;

const RightMenu = styled.div`
  display: flex;
  align-items: center;
  margin-left: auto;
  
  @media (max-width: 480px) {
    gap: 5px;
  }
`;

const MobileMenu = styled.div<{ isOpen: boolean }>`
  display: none;
  
  @media (max-width: 768px) {
    display: ${({ isOpen }) => (isOpen ? 'flex' : 'none')};
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: white;
    z-index: 1000;
    flex-direction: column;
    padding: 20px;
  }
`;

const MobileMenuHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-bottom: 20px;
`;

const MobileMenuItem = styled(Link)`
  padding: 15px 0;
  font-size: 18px;
  border-bottom: 1px solid #eee;
  width: 100%;
`;

const Header: React.FC = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <>
      <HeaderContainer position="fixed">
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ display: { md: 'none' } }}
            onClick={toggleMobileMenu}
          >
            <MenuIcon />
          </IconButton>
          
          <LogoContainer to="/">Rmart</LogoContainer>
          
          <SearchContainer>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search products..."
              inputProps={{ 'aria-label': 'search' }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleSearch}
            />
          </SearchContainer>
          
          <RightMenu>
            <IconButton color="inherit" component={Link} to="/cart">
              <Badge badgeContent={0} color="secondary">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
            
            <IconButton
              edge="end"
              aria-label="account of current user"
              aria-haspopup="true"
              onClick={handleProfileMenuOpen}
              color="inherit"
            >
              <AccountCircleIcon />
            </IconButton>
          </RightMenu>
        </Toolbar>
      </HeaderContainer>
      
      <Menu
        anchorEl={anchorEl}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        keepMounted
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => { handleMenuClose(); navigate('/profile'); }}>Profile</MenuItem>
        <MenuItem onClick={() => { handleMenuClose(); navigate('/orders'); }}>My Orders</MenuItem>
        <MenuItem onClick={() => { handleMenuClose(); navigate('/login'); }}>Login</MenuItem>
      </Menu>
      
      <MobileMenu isOpen={mobileMenuOpen}>
        <MobileMenuHeader>
          <LogoContainer to="/" onClick={() => setMobileMenuOpen(false)}>Rmart</LogoContainer>
          <IconButton onClick={toggleMobileMenu}>
            <CloseIcon />
          </IconButton>
        </MobileMenuHeader>
        
        <InputBase
          placeholder="Search products..."
          fullWidth
          sx={{ mb: 2, border: '1px solid #ddd', borderRadius: '4px', padding: '5px 10px' }}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter' && searchQuery.trim()) {
              navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
              setMobileMenuOpen(false);
            }
          }}
        />
        
        <MobileMenuItem to="/" onClick={() => setMobileMenuOpen(false)}>Home</MobileMenuItem>
        <MobileMenuItem to="/products" onClick={() => setMobileMenuOpen(false)}>Products</MobileMenuItem>
        <MobileMenuItem to="/cart" onClick={() => setMobileMenuOpen(false)}>Cart</MobileMenuItem>

        <MobileMenuItem to="/profile" onClick={() => setMobileMenuOpen(false)}>Profile</MobileMenuItem>
        <MobileMenuItem to="/login" onClick={() => setMobileMenuOpen(false)}>Login</MobileMenuItem>
      </MobileMenu>
    </>
  );
};

export default Header;