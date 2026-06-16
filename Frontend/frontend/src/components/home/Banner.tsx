import React from 'react';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import styled from 'styled-components';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface BannerProps {
  banners: {
    id: number;
    image: string;
    title: string;
    link: string;
  }[];
}

const BannerContainer = styled.div`
  margin-bottom: 30px;
  
  .slick-dots {
    bottom: 15px;
    z-index: 3;
    
    li button:before {
      color: white;
      font-size: 12px;
      opacity: 0.7;
      transition: all 0.2s ease;
    }
    
    li.slick-active button:before {
      color: #e53935;
      opacity: 1;
      transform: scale(1.2);
    }
    
    li:hover button:before {
      opacity: 1;
      transform: scale(1.1);
    }
  }
  
  .slick-prev, .slick-next {
    z-index: 3;
    width: 50px;
    height: 50px;
    background: rgba(0, 0, 0, 0.3);
    border-radius: 50%;
    transition: all 0.3s ease;
    
    &:hover {
      background: rgba(229, 57, 53, 0.8);
      transform: scale(1.1);
    }
    
    &:before {
      font-size: 20px;
      color: white;
    }
  }
  
  .slick-prev {
    left: 20px;
  }
  
  .slick-next {
    right: 20px;
  }
`;

const BannerSlide = styled(Link)`
  position: relative;
  display: block !important;
  height: 300px;
  overflow: hidden;
  border-radius: 12px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  
  &:hover {
    transform: scale(1.02);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  }
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(25, 118, 210, 0.1);
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: 1;
  }
  
  &:hover:before {
    opacity: 1;
  }
  
  @media (max-width: 768px) {
    height: 200px;
    border-radius: 8px;
  }
  
  @media (max-width: 480px) {
    height: 150px;
    border-radius: 6px;
  }
`;

const BannerImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: fill;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  
  ${BannerSlide}:hover & {
    transform: scale(1.05);
  }
`;

const BannerTitle = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  color: white;
  padding: 20px;
  font-size: 24px;
  font-weight: bold;
  transition: all 0.3s ease;
  z-index: 2;
  
  ${BannerSlide}:hover & {
    background: linear-gradient(transparent, rgba(25, 118, 210, 0.9));
    transform: translateY(-5px);
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
  }
  
  @media (max-width: 768px) {
    font-size: 20px;
    padding: 15px;
  }
  
  @media (max-width: 480px) {
    font-size: 16px;
    padding: 10px;
  }
`;

const Banner: React.FC<BannerProps> = ({ banners }) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
  };

  return (
    <BannerContainer>
      <Slider {...settings}>
        {banners.map((banner) => (
          <BannerSlide key={banner.id} to={banner.link}>
            <BannerImage src={banner.image} alt={banner.title} />
            <BannerTitle>{banner.title}</BannerTitle>
          </BannerSlide>
        ))}
      </Slider>
    </BannerContainer>
  );
};

export default Banner;