import React from 'react';
import { Layout } from 'antd';
import { Routes, Route } from 'react-router-dom';
import HeaderBar from './components/layout/HeaderBar.jsx';
import ProductListPage from './pages/ProductListPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import CartDrawer from './components/cart/CartDrawer.jsx';

const { Content } = Layout;

function App() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <HeaderBar />
      <Content style={{ padding: '16px', maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        <Routes>
          <Route path="/" element={<ProductListPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
        </Routes>
      </Content>
      <CartDrawer />
    </Layout>
  );
}

export default App;
