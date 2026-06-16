import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { 
  Typography, 
  Breadcrumbs, 
  Link as MuiLink, 
  CircularProgress,
  Pagination,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Drawer,
  Button,
  Checkbox,
  FormGroup,
  FormControlLabel,
  Slider,
  Divider
} from '@mui/material';
import { Grid } from '../components/mui-v7-fixes';
import { Link } from 'react-router-dom';
import FilterListIcon from '@mui/icons-material/FilterList';
import ProductCard from '../components/common/ProductCard';
import { useProducts } from '../context/ProductContext';

// Mock data - in a real app, this would come from an API
const productData = [
  {
    id: 1,
    name: 'Fresh Organic Apples (1kg)',
    price: 25000,
    originalPrice: 30000,
    image: 'https://via.placeholder.com/300/FFAA33?text=Apples',
    rating: 4.5,
    discount: 17,
    category: 'groceries'
  },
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
    id: 4,
    name: 'Premium Coffee Beans (250g)',
    price: 45000,
    image: 'https://via.placeholder.com/300/FF33AA?text=Coffee',
    rating: 4.7,
    category: 'beverages'
  },
  {
    id: 5,
    name: 'Fresh Orange Juice (1L)',
    price: 22000,
    originalPrice: 28000,
    image: 'https://via.placeholder.com/300/33AAFF?text=Juice',
    rating: 4.3,
    discount: 21,
    category: 'beverages'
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
  },
  {
    id: 8,
    name: 'Dishwashing Liquid (750ml)',
    price: 15000,
    originalPrice: 22000,
    image: 'https://via.placeholder.com/300/33A8FF?text=Dishwash',
    rating: 4.4,
    discount: 32,
    category: 'household'
  },
  {
    id: 9,
    name: 'Laundry Detergent (1kg)',
    price: 28000,
    originalPrice: 35000,
    image: 'https://via.placeholder.com/300/33FF57?text=Detergent',
    rating: 4.6,
    discount: 20,
    category: 'household'
  },
  {
    id: 10,
    name: 'Bathroom Cleaner (500ml)',
    price: 12000,
    originalPrice: 18000,
    image: 'https://via.placeholder.com/300/5733FF?text=Cleaner',
    rating: 4.3,
    discount: 33,
    category: 'household'
  },
  {
    id: 11,
    name: 'Kitchen Towels (Pack of 3)',
    price: 10000,
    originalPrice: 15000,
    image: 'https://via.placeholder.com/300/FF33A8?text=Towels',
    rating: 4.2,
    discount: 33,
    category: 'household'
  },
  {
    id: 12,
    name: 'Air Freshener (300ml)',
    price: 20000,
    originalPrice: 25000,
    image: 'https://via.placeholder.com/300/A833FF?text=Freshener',
    rating: 4.0,
    discount: 20,
    category: 'household'
  }
];

const PageContainer = styled.div`
  padding: 20px 0;
`;

const PageHeader = styled.div`
  margin-bottom: 20px;
`;

const FilterSortContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  
  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
`;

const SortContainer = styled.div`
  min-width: 200px;
`;

const FilterButton = styled(Button)`
  display: none;
  
  @media (max-width: 960px) {
    display: flex;
  }
`;

const FilterContainer = styled.div`
  width: 240px;
  padding: 20px;
  
  @media (max-width: 960px) {
    width: 280px;
  }
`;

const FilterSection = styled.div`
  margin-bottom: 20px;
`;

const FilterTitle = styled(Typography)`
  font-weight: 500;
  margin-bottom: 10px;
`;

const PriceRangeContainer = styled.div`
  padding: 0 10px;
`;

const PriceInputs = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
`;

const PaginationContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 40px;
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
`;

const NoResultsContainer = styled.div`
  text-align: center;
  padding: 40px 0;
`;

const ProductListPage: React.FC = () => {
  const location = useLocation();
  const { products: allProducts, loading, getProductsByCategory, searchProducts } = useProducts();
  const [products, setProducts] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState('popularity');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<number[]>([0, 50000]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  
  const itemsPerPage = 12;
  
  useEffect(() => {
    if (!loading) {
      // Get query parameters
      const params = new URLSearchParams(location.search);
      const categoryParam = params.get('category');
      const searchParam = params.get('search');
      
      let filteredProducts = allProducts.length > 0 ? [...allProducts] : [...productData];
      
      // Filter by category if provided
      if (categoryParam) {
        if (allProducts.length > 0) {
          filteredProducts = getProductsByCategory(categoryParam);
        } else {
          filteredProducts = productData.filter(p => p.category === categoryParam);
        }
        setSelectedCategories([categoryParam]);
      }
      
      // Filter by search term if provided
      if (searchParam) {
        if (allProducts.length > 0) {
          filteredProducts = searchProducts(searchParam);
        } else {
          filteredProducts = productData.filter(p => 
            p.name.toLowerCase().includes(searchParam.toLowerCase())
          );
        }
      }
      
      // Sort products
      switch (sortBy) {
        case 'price-low':
          filteredProducts.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          filteredProducts.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          filteredProducts.sort((a, b) => (b.rating || 0) - (a.rating || 0));
          break;
        case 'discount':
          filteredProducts.sort((a, b) => (b.discount || 0) - (a.discount || 0));
          break;
        default: // popularity
          break;
      }
      
      setProducts(filteredProducts);
    }
  }, [allProducts, loading, location.search, sortBy, getProductsByCategory, searchProducts]);
  
  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo(0, 0);
  };
  
  const handleSortChange = (event: any) => {
    setSortBy(event.target.value);
  };
  
  const handlePriceRangeChange = (event: Event, newValue: number | number[]) => {
    setPriceRange(newValue as number[]);
  };
  
  const handleCategoryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = event.target;
    
    if (checked) {
      setSelectedCategories([...selectedCategories, value]);
    } else {
      setSelectedCategories(selectedCategories.filter(cat => cat !== value));
    }
  };
  
  const toggleFilterDrawer = () => {
    setFilterDrawerOpen(!filterDrawerOpen);
  };
  
  const renderFilters = () => (
    <FilterContainer>
      <Typography variant="h6" gutterBottom>Filters</Typography>
      <Divider sx={{ mb: 2 }} />
      
      <FilterSection>
        <FilterTitle variant="subtitle2">Categories</FilterTitle>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox 
                checked={selectedCategories.includes('groceries')} 
                onChange={handleCategoryChange}
                value="groceries"
                size="small"
              />
            }
            label="Groceries"
          />
          <FormControlLabel
            control={
              <Checkbox 
                checked={selectedCategories.includes('beverages')} 
                onChange={handleCategoryChange}
                value="beverages"
                size="small"
              />
            }
            label="Beverages"
          />
          <FormControlLabel
            control={
              <Checkbox 
                checked={selectedCategories.includes('household')} 
                onChange={handleCategoryChange}
                value="household"
                size="small"
              />
            }
            label="Household"
          />
          <FormControlLabel
            control={
              <Checkbox 
                checked={selectedCategories.includes('personal-care')} 
                onChange={handleCategoryChange}
                value="personal-care"
                size="small"
              />
            }
            label="Personal Care"
          />
        </FormGroup>
      </FilterSection>
      
      <FilterSection>
        <FilterTitle variant="subtitle2">Price Range</FilterTitle>
        <PriceRangeContainer>
          <Slider
            value={priceRange}
            onChange={handlePriceRangeChange}
            valueLabelDisplay="auto"
            min={0}
            max={50000}
            step={1000}
          />
          <PriceInputs>
            <Typography variant="body2">
              Rp {priceRange[0].toLocaleString()}
            </Typography>
            <Typography variant="body2">
              Rp {priceRange[1].toLocaleString()}
            </Typography>
          </PriceInputs>
        </PriceRangeContainer>
      </FilterSection>
      
      <FilterSection>
        <FilterTitle variant="subtitle2">Discount</FilterTitle>
        <FormGroup>
          <FormControlLabel
            control={<Checkbox size="small" />}
            label="All Discounts"
          />
          <FormControlLabel
            control={<Checkbox size="small" />}
            label="10% or more"
          />
          <FormControlLabel
            control={<Checkbox size="small" />}
            label="25% or more"
          />
          <FormControlLabel
            control={<Checkbox size="small" />}
            label="50% or more"
          />
        </FormGroup>
      </FilterSection>
      
      <FilterSection>
        <FilterTitle variant="subtitle2">Rating</FilterTitle>
        <FormGroup>
          <FormControlLabel
            control={<Checkbox size="small" />}
            label="4★ & above"
          />
          <FormControlLabel
            control={<Checkbox size="small" />}
            label="3★ & above"
          />
          <FormControlLabel
            control={<Checkbox size="small" />}
            label="2★ & above"
          />
        </FormGroup>
      </FilterSection>
      
      <Button variant="contained" fullWidth>
        Apply Filters
      </Button>
    </FilterContainer>
  );
  
  if (loading) {
    return (
      <LoadingContainer>
        <CircularProgress color="primary" />
      </LoadingContainer>
    );
  }
  
  // Calculate pagination
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const displayedProducts = products.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );
  
  return (
    <PageContainer>
      <PageHeader>
        <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
          <MuiLink href="/" color="inherit">
            Home
          </MuiLink>
          <Typography color="text.primary">Products</Typography>
        </Breadcrumbs>
        
        <Typography variant="h5" gutterBottom>
          All Products
        </Typography>
      </PageHeader>
      
      <FilterSortContainer>
        <FilterButton 
          variant="outlined" 
          startIcon={<FilterListIcon />}
          onClick={toggleFilterDrawer}
        >
          Filters
        </FilterButton>
        
        <SortContainer>
          <FormControl fullWidth size="small">
            <InputLabel id="sort-select-label">Sort By</InputLabel>
            <Select
              labelId="sort-select-label"
              id="sort-select"
              value={sortBy}
              label="Sort By"
              onChange={handleSortChange}
            >
              <MenuItem value="popularity">Popularity</MenuItem>
              <MenuItem value="price-low">Price: Low to High</MenuItem>
              <MenuItem value="price-high">Price: High to Low</MenuItem>
              <MenuItem value="rating">Customer Rating</MenuItem>
              <MenuItem value="discount">Discount</MenuItem>
            </Select>
          </FormControl>
        </SortContainer>
      </FilterSortContainer>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={3} lg={2} sx={{ display: { xs: 'none', md: 'block' } }}>
          {renderFilters()}
        </Grid>
        
        <Grid item xs={12} md={9} lg={10}>
          {displayedProducts.length > 0 ? (
            <Grid container spacing={2}>
              {displayedProducts.map((product) => (
                <Grid item xs={6} sm={4} md={4} lg={3} key={product.id}>
                  <ProductCard
                    id={product.id}
                    name={product.name}
                    price={product.price}
                    originalPrice={product.originalPrice}
                    image={product.image}
                    rating={product.rating}
                    discount={product.discount}
                  />
                </Grid>
              ))}
            </Grid>
          ) : (
            <NoResultsContainer>
              <Typography variant="h6">No products found</Typography>
              <Typography variant="body1" color="textSecondary">
                Try adjusting your search or filter criteria
              </Typography>
            </NoResultsContainer>
          )}
          
          {totalPages > 1 && (
            <PaginationContainer>
              <Pagination 
                count={totalPages} 
                page={page} 
                onChange={handlePageChange} 
                color="primary" 
              />
            </PaginationContainer>
          )}
        </Grid>
      </Grid>
      
      <Drawer
        anchor="left"
        open={filterDrawerOpen}
        onClose={toggleFilterDrawer}
      >
        {renderFilters()}
      </Drawer>
    </PageContainer>
  );
};

export default ProductListPage;