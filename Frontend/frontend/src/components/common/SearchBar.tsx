import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { InputBase, IconButton, Typography } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const shimmer = keyframes`
  0% { background-position: -200px 0; }
  100% { background-position: calc(200px + 100%) 0; }
`;

const SearchSection = styled.div`
  margin: 40px auto;
  max-width: 1200px;
  text-align: center;
  background: linear-gradient(135deg, #f9fbfc 0%, #f0f7fa 50%, #f5f9fb 100%);
  padding: 50px 30px;
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  
  @media (max-width: 768px) {
    margin: 30px auto;
    padding: 40px 20px;
    border-radius: 15px;
  }
`;

const SearchTitle = styled(Typography)`
  font-size: 28px !important;
  font-weight: 700 !important;
  background: linear-gradient(135deg, #1976d2 0%, #1565c0 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 8px !important;
  
  @media (max-width: 768px) {
    font-size: 24px !important;
  }
`;

const SearchSubtitle = styled(Typography)`
  color: #666 !important;
  font-size: 16px !important;
  margin-bottom: 30px !important;
  
  @media (max-width: 768px) {
    font-size: 14px !important;
    margin-bottom: 20px !important;
  }
`;

const SearchContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #f8fafb 0%, #e8f4f8 50%, #f0f7fa 100%);
  border: 2px solid transparent;
  border-radius: 50px;
  padding: 4px;
  margin: 0 auto;
  max-width: 800px;
  width: 100%;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -200px;
    width: 200px;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
    animation: ${shimmer} 3s infinite;
  }
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 40px rgba(25, 118, 210, 0.15);
    border-color: rgba(25, 118, 210, 0.3);
    background: linear-gradient(135deg, #f5f9fb 0%, #e3f2f7 50%, #ecf5f8 100%);
  }
  
  &:focus-within {
    transform: translateY(-2px);
    box-shadow: 0 12px 40px rgba(25, 118, 210, 0.2);
    border-color: rgba(25, 118, 210, 0.4);
    background: linear-gradient(135deg, #f5f9fb 0%, #e3f2f7 50%, #ecf5f8 100%);
  }
  
  @media (max-width: 1024px) {
    max-width: 700px;
  }
  
  @media (max-width: 768px) {
    max-width: 95%;
    border-radius: 25px;
  }
`;

const SearchInputContainer = styled.div`
  display: flex;
  align-items: center;
  flex: 1;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 46px;
  padding: 16px 24px;
  margin-right: 4px;
  backdrop-filter: blur(10px);
  
  @media (max-width: 768px) {
    padding: 12px 20px;
  }
`;

const StyledInputBase = styled(InputBase)`
  flex: 1;
  margin-left: 12px;
  
  & .MuiInputBase-input {
    padding: 0;
    font-size: 18px;
    font-weight: 500;
    color: #333;
    
    &::placeholder {
      color: #999;
      opacity: 1;
      font-weight: 400;
    }
    
    @media (max-width: 768px) {
      font-size: 16px;
    }
  }
`;

const SearchButton = styled(IconButton)`
  background: linear-gradient(135deg, #1976d2 0%, #1565c0 100%) !important;
  color: white !important;
  padding: 16px !important;
  border-radius: 50% !important;
  transition: all 0.3s ease !important;
  box-shadow: 0 4px 15px rgba(25, 118, 210, 0.4) !important;
  
  &:hover {
    transform: scale(1.05);
    box-shadow: 0 6px 20px rgba(25, 118, 210, 0.6) !important;
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  @media (max-width: 768px) {
    padding: 12px !important;
  }
`;

const TrendingContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  margin-top: 20px;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    gap: 10px;
    margin-top: 15px;
  }
`;

const TrendingChip = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  background: linear-gradient(135deg, #1976d2 0%, #1565c0 100%);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(25, 118, 210, 0.4);
  }
  
  @media (max-width: 768px) {
    font-size: 12px;
    padding: 6px 12px;
  }
`;

const SearchBar: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  
  const trendingSearches = ['Indomie', 'Beras Premium', 'Minyak Goreng', 'Susu Ultra'];

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };
  
  const handleTrendingClick = (term: string) => {
    setSearchQuery(term);
    navigate(`/products?search=${encodeURIComponent(term)}`);
  };

  return (
    <SearchSection>
      <SearchTitle variant="h4">
        Temukan Produk Impian Anda
      </SearchTitle>
      <SearchSubtitle variant="body1">
        Ribuan produk berkualitas menanti Anda
      </SearchSubtitle>
      
      <SearchContainer>
        <SearchInputContainer>
          <SearchIcon sx={{ color: '#1976d2', fontSize: 24 }} />
          <StyledInputBase
            placeholder="Cari produk, merek, atau kategori..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
          />
        </SearchInputContainer>
        <SearchButton onClick={handleSearch}>
          <SearchIcon sx={{ fontSize: 20 }} />
        </SearchButton>
      </SearchContainer>
      
      <TrendingContainer>
        {trendingSearches.map((term, index) => (
          <TrendingChip key={index} onClick={() => handleTrendingClick(term)}>
            <TrendingUpIcon sx={{ fontSize: 16 }} />
            {term}
          </TrendingChip>
        ))}
      </TrendingContainer>
    </SearchSection>
  );
};

export default SearchBar;