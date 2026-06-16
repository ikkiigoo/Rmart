import React from 'react';
import Header from './Header';
import Footer from './Footer';
import styled from 'styled-components';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
`;

const Content = styled.main`
  flex: 1;
  padding-top: 60px; /* Height of the fixed header */
  min-height: calc(100vh - 60px);
  
  @media (max-width: 768px) {
    padding-top: 56px;
    min-height: calc(100vh - 56px);
  }
  
  @media (max-width: 480px) {
    padding-top: 52px;
    min-height: calc(100vh - 52px);
  }
`;

const ContentWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  
  @media (max-width: 768px) {
    padding: 0 15px;
  }
  
  @media (max-width: 480px) {
    padding: 0 10px;
  }
`;

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <MainContainer>
      <Header />
      <Content>
        <ContentWrapper>
          {children}
        </ContentWrapper>
      </Content>
      <Footer />
    </MainContainer>
  );
};

export default MainLayout;