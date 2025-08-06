import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Register from "./components/Register";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import { UserProvider } from "./components/context/userContext";

import { getAuth, onAuthStateChanged } from "firebase/auth"; 
import UserProfile from "./components/user/UserProfile";
import ShopAccount from "./components/shop/ShopAccount";
import HeroSection from "./components/HeroSection";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import ShopList from "./components/shop/ShopList";
import AllProduct from "./components/Products/AllProduct";
import ProductPage from "./components/Products/ProductPage";
import { CartProvider } from "./components/context/CartContext";
import CategoryProduct from "./components/Products/CategoryProduct";
// import FarmpureAssistant from "./components/FarmpureAssistant";

const App = () => {
  const location = useLocation();
  const [isAuth, setIsAuth] = useState(false); 

  useEffect(() => {
    const auth = getAuth();

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsAuth(true);
      } else {
        setIsAuth(false); 
      }
    });

    return () => unsubscribe();
  }, []);

  const excludeNavbarRoutes = ["/login", "/register"];

  return (
    <>
      {/* Render Navbar, HeroSection, and Footer only when the user is not authenticated */}
      {!isAuth && !excludeNavbarRoutes.includes(location.pathname) && (
        <>
          <Navbar />
          <HeroSection />
          <Footer />
        </>
      )}

      <Routes>
        {/* Routes for non-authenticated users */}
        {!isAuth && (
          <>
            <Route path="/" element={<Navigate to="/" />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/shops" element={<ShopList />} />
            
            <Route path="/about" element={<h1>About Us Page</h1>} />
          </>
        )}

        {/* Routes for authenticated users */}
        {isAuth && (
          <>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/dashboard/userprofile" element={<UserProfile />} />
            <Route path="/dashboard/shopaccount" element={<ShopAccount />} />
            <Route path="/dashboard/cart" element={<Cart />} />
            <Route path="/dashboard/checkout" element={<Checkout />} />
            <Route path="/dashboard/shops" element={<ShopList />} />
            <Route path="/dashboard/products" element={<AllProduct />} />
            <Route path="/dashboard/item/:productId" element={<ProductPage />} />
            <Route path="/dashboard/product/:category" element={<CategoryProduct />} />

          </>
        )}

        {/* Redirect non-authenticated users trying to access dashboard */}
        <Route path="*" element={<Navigate to={isAuth ? "/dashboard" : "/"} />} />
      </Routes>
  
    </>
  );
};

const AppWrapper = () => (
  <Router>
    <UserProvider>
      <CartProvider>
      <App />
      </CartProvider>
    
    </UserProvider>
  </Router>
);

export default AppWrapper;
