import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Container, Divider } from '@mui/material';
import { Typography, Grid } from '../mui-v7-fixes';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';

const FooterContainer = styled.footer`
  background-color: #0a2540;
  background-image: linear-gradient(135deg, #0a2540 0%, #102a4c 100%);
  padding: 60px 0 30px;
  margin-top: auto;
  color: #ffffff;
  box-shadow: 0 -5px 15px rgba(0, 0, 0, 0.1);
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, #e53935, transparent);
  }
  
  @media (max-width: 768px) {
    padding: 40px 0 20px;
  }
  
  @media (max-width: 480px) {
    padding: 30px 0 15px;
  }
`;

const FooterTitle = styled(Typography)`
  font-weight: bold;
  margin-bottom: 20px;
  color: #ffffff;
  position: relative;
  padding-bottom: 10px;
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 40px;
    height: 2px;
    background-color: #e53935;
  }
  
  @media (max-width: 768px) {
    text-align: center;
    margin-bottom: 16px;
    
    &:after {
      left: 50%;
      transform: translateX(-50%);
    }
  }
`;

const FooterLink = styled(Link)`
  display: block;
  color: #b0b8c1;
  margin-bottom: 10px;
  font-size: 14px;
  text-decoration: none;
  transition: color 0.2s ease;
  
  &:hover {
    color: #e53935;
  }
  
  @media (max-width: 768px) {
    text-align: center;
    margin-bottom: 8px;
  }
`;

const SocialIconsContainer = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 20px;
  
  @media (max-width: 768px) {
    justify-content: center;
    gap: 15px;
  }
  
  @media (max-width: 480px) {
    gap: 10px;
  }
`;

const SocialIcon = styled.a`
  color: #b0b8c1;
  transition: all 0.3s ease;
  padding: 8px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(255, 255, 255, 0.1);
  
  &:hover {
    color: #ffffff;
    background-color: #e53935;
    transform: translateY(-2px);
  }
  
  svg {
    font-size: 20px;
  }
`;

const Copyright = styled(Typography)`
  text-align: center;
  margin-top: 30px;
  padding-top: 20px;
  font-size: 14px;
  color: #b0b8c1;
`;

const FooterLogo = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  
  span {
    color: #007AFF;
  }
  
  @media (max-width: 768px) {
    font-size: 20px;
    text-align: center;
    justify-content: center;
  }
  
  @media (max-width: 480px) {
    font-size: 18px;
  }
`;

const Newsletter = styled.div`
  margin-top: 20px;
  
  @media (max-width: 768px) {
    text-align: center;
  }
`;

const EmailInput = styled.input`
  padding: 12px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  width: 100%;
  margin-bottom: 12px;
  background-color: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  
  &::placeholder {
    color: #b0b8c1;
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px #e53935;
  }
  
  @media (max-width: 768px) {
    max-width: 300px;
    margin: 0 auto 12px;
  }
`;

const SubscribeButton = styled.button`
  background-color: #e53935;
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;
  width: 100%;
  
  &:hover:not(:disabled) {
    background-color: #c62828;
    transform: translateY(-1px);
  }
  
  &:disabled {
    background-color: #4caf50;
    cursor: not-allowed;
    transform: none;
  }
  
  @media (max-width: 768px) {
    max-width: 300px;
    margin: 0 auto;
  }
`;

const Footer: React.FC = () => {
  const [email, setEmail] = React.useState('');
  const [isSubscribed, setIsSubscribed] = React.useState(false);
  
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Here you would typically send the email to your backend
      console.log('Subscribing email:', email);
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };
  
  return (
    <FooterContainer>
      <Container>
        <Grid container spacing={4}>
          <Grid item xs={12} md={3}>
            <FooterLogo>
              R<span>mart</span>
            </FooterLogo>
            <Typography variant="body2" sx={{ color: '#b0b8c1', mb: 2, lineHeight: 1.6 }}>
              Platform belanja online terpercaya dengan produk berkualitas dan layanan terbaik untuk kebutuhan sehari-hari Anda.
            </Typography>
            <SocialIconsContainer>
              <SocialIcon href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <FacebookIcon />
              </SocialIcon>
              <SocialIcon href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <TwitterIcon />
              </SocialIcon>
              <SocialIcon href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <InstagramIcon />
              </SocialIcon>
              <SocialIcon href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                <YouTubeIcon />
              </SocialIcon>
            </SocialIconsContainer>
          </Grid>
          
          <Grid item xs={12} sm={4} md={2}>
            <FooterTitle variant="h6">Kategori</FooterTitle>
            <FooterLink to="/products?category=groceries">Groceries</FooterLink>
            <FooterLink to="/products?category=beverages">Beverages</FooterLink>
            <FooterLink to="/products?category=household">Household</FooterLink>
            <FooterLink to="/products">Semua Produk</FooterLink>
          </Grid>
          
          <Grid item xs={12} sm={4} md={2}>
            <FooterTitle variant="h6">Layanan</FooterTitle>
            <FooterLink to="/help">Pusat Bantuan</FooterLink>
            <FooterLink to="/contact">Hubungi Kami</FooterLink>
            <FooterLink to="/shipping">Pengiriman</FooterLink>
            <FooterLink to="/returns">Pengembalian</FooterLink>
          </Grid>
          
          <Grid item xs={12} sm={4} md={2}>
            <FooterTitle variant="h6">Perusahaan</FooterTitle>
            <FooterLink to="/about">Tentang Kami</FooterLink>
            <FooterLink to="/careers">Karir</FooterLink>
            <FooterLink to="/privacy">Kebijakan Privasi</FooterLink>
            <FooterLink to="/terms">Syarat & Ketentuan</FooterLink>
          </Grid>
          
          <Grid item xs={12} md={3}>
            <FooterTitle variant="h6">Newsletter</FooterTitle>
            <Typography variant="body2" sx={{ color: '#b0b8c1', mb: 2 }}>
              Dapatkan penawaran terbaru dan update produk langsung di email Anda.
            </Typography>
            <Newsletter>
              <form onSubmit={handleSubscribe}>
                <EmailInput 
                  type="email" 
                  placeholder="Masukkan email Anda"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <SubscribeButton type="submit" disabled={isSubscribed}>
                  {isSubscribed ? '✓ Berhasil!' : 'Berlangganan'}
                </SubscribeButton>
              </form>
            </Newsletter>
          </Grid>
          

        </Grid>
        
        <Divider sx={{ my: 3, borderColor: 'rgba(176, 184, 193, 0.2)' }} />
        
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <Copyright variant="body2" sx={{ textAlign: { xs: 'center', md: 'left' } }}>
              &copy; {new Date().getFullYear()} Rmart. Semua hak dilindungi.
            </Copyright>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography 
              variant="body2" 
              sx={{ 
                color: '#b0b8c1', 
                textAlign: { xs: 'center', md: 'right' },
                fontSize: '14px'
              }}
            >
              📧 support@rmart.com | 📞 (021) 1234-5678
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </FooterContainer>
  );
};

export default Footer;