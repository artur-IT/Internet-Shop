import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import './global.css';
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import Home from './pages/Home/Home.tsx';
import Contact from './pages/Contact/Contact.tsx';
import NotFound from './components/NotFound.tsx';
import Register from './components/Register/Register.tsx';
import Cart from './pages/Cart/Cart.tsx';
import Category from './components/Category/Category.tsx';
import About from './pages/About/About.tsx';
import ProductsList from './pages/ProductsList/ProductsList.tsx';
import OrderHistory from './pages/OrderHistory/OrderHistory.tsx';
import {AuthProvider} from './context/AuthContext.tsx';
import {ToastProvider} from './components/Toast/ToastProvider.tsx';
import ProductPage from './pages/ProductPage/ProductPage.tsx';
import {CartProvider} from './context/CartContext.tsx';
import Advices from './pages/Advices/Advices.tsx';
import Documents from './pages/Documents/Documents.tsx';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element not found');
}

createRoot(rootElement).render(
  <StrictMode>
    <AuthProvider>
      <CartProvider>
        <ToastProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Home />}>
                <Route path="/category/:slug" element={<Category />} />
                <Route
                  path="/category/:categorySlug/:subSlug"
                  element={<ProductsList />}
                />
                <Route
                  path="/category/:categorySlug/:subSlug/:prodSlug"
                  element={<ProductPage />}
                />
                <Route path="/about" element={<About />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/order-history" element={<OrderHistory />} />
                <Route path="/register" element={<Register />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/advices/:slug" element={<Advices />} />
                <Route path="/documents/:slug" element={<Documents />} />
                {/* Grupa tras chronionych */}
                {/* <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
          </Route> */}
              </Route>
              <Route
                path="*"
                element={
                  <NotFound info="Pod tym adresem nie ma żadnej strony." />
                }
              />
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </CartProvider>
    </AuthProvider>
  </StrictMode>,
);
