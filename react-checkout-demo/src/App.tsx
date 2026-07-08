import { useCallback, useMemo, useState } from 'react';
import { VWOProvider } from 'vwo-fme-react-sdk';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme';
import { CartProvider } from './context/CartContext';
import { CheckoutProvider } from './context/CheckoutContext';
import { CheckoutConfigProvider } from './hooks/useCheckoutConfig';
import Layout from './components/layout/Layout';
import VwoDebugPanel from './components/VwoDebugPanel';
import HomePage from './pages/HomePage';
import ProductListingPage from './pages/ProductListingPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import { createUserContext, createVwoConfig, generateUserId, logGeneratedUserId } from './services/vwo';

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="products" element={<ProductListingPage />} />
          <Route path="product/:id" element={<ProductDetailsPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="success" element={<OrderSuccessPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
      <VwoDebugPanel />
    </BrowserRouter>
  );
}

function VwoIntegration() {
  const [userId, setUserId] = useState(() => {
    const id = generateUserId();
    logGeneratedUserId(id);
    return id;
  });

  const userContext = useMemo(() => createUserContext(userId), [userId]);
  const handleUserIdChange = useCallback((newId: string) => {
    setUserId(newId);
  }, []);

  return (
    <VWOProvider key={userId} config={createVwoConfig()} userContext={userContext}>
      <CheckoutConfigProvider userId={userId} onUserIdChange={handleUserIdChange}>
        <CartProvider>
          <CheckoutProvider>
            <AppRoutes />
          </CheckoutProvider>
        </CartProvider>
      </CheckoutConfigProvider>
    </VWOProvider>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <VwoIntegration />
    </ThemeProvider>
  );
}
