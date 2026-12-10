import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import TopBar from "./component/TopBar";
import Header from "./component/Header";
import HeroBanner from "./component/HeroBanner";
import CategoryIcons from "./component/CategoryIcons";
import PromoCards from "./component/PromoCards";
import BestSellers from "./component/BestSellers";
import Footer from "./component/Footer";
import CategoryPage from "./pages/CategoryPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import ScrollToTop from "./component/ScrollToTop";
import Toast from "./component/Toast";
import WhyChooseUs from "./component/WhyChooseUs";
import StatsBanner from "./component/StatsBanner";
import ShopPage from "./pages/ShopPage";
import SearchResultsPage from "./pages/SearchResultsPage";
import CategoryCarousel from "./component/CategoryCarousel";
import { categories, categoryProducts } from "./data";

// Home page ka content ek chhota function me nikal diya,
// taaki App.jsx sirf routing handle kare
function Home() {
  return (
    <>
      <HeroBanner />
      
      <StatsBanner />
      <CategoryIcons />
      <PromoCards />
      
      

{categories
  .filter((cat) => categoryProducts[cat.slug] && categoryProducts[cat.slug].length > 0)
  .map((cat, index) => (
    <CategoryCarousel
      key={cat.slug}
      title={cat.name}
      icon={cat.icon}  
      items={categoryProducts[cat.slug]}
      reverse={index % 2 !== 0}
    />
  ))}
      <WhyChooseUs />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <TopBar />
        <Header />
        <ScrollToTop /> 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/:slug" element={<CategoryPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/search" element={<SearchResultsPage />} />
        </Routes>
        <Footer />
        <Toast />
      </div>
    </BrowserRouter>
  );
}

export default App;