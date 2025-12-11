import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import { CartProvider } from "./context/CartContext";
import { Toaster } from "react-hot-toast";

import Navbar from "./components/ui/Navbar";
import Footer from "./components/ui/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import GalleryPage from "./pages/GalleryPage";
import About from "./pages/About";
import Review from "./pages/Review";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";

function App() {
  const location = useLocation();

  return (
    <CartProvider>
      <Toaster
        position="top-center"
        containerStyle={{
          top: "80px",
          maxHeight: "276px",
          overflow: "hidden",
        }}
        toastOptions={{
          duration: 2000,
          style: {
            background: "#1a0f0a",
            color: "#f5f5dc",
            border: "1px solid #d4af37",
            borderRadius: "12px",
            padding: "16px",
          },
          success: {
            iconTheme: {
              primary: "#d4af37",
              secondary: "#1a0f0a",
            },
          },
          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#1a0f0a",
            },
          },
        }}
      />
      <div className="bg-cocoa text-cream font-lato selection:bg-gold selection:text-cocoa min-h-screen">
        <Navbar />

        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/review" element={<Review />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </AnimatePresence>

        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;
