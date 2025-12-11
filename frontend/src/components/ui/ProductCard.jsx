import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { ShoppingBag, Heart, Eye, Star, Check, LogIn } from "lucide-react";
import AuthModal from "./AuthModal";
import { useCart } from "../../context/CartContext";
import toast from "react-hot-toast";

const ProductCard = ({ product }) => {
  const [isAdded, setIsAdded] = useState(false);
  const [authModal, setAuthModal] = useState({ isOpen: false, mode: "login" });
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const location = useLocation();
  const { addToCart, toggleFavorite, isFavorite } = useCart();

  const handleQuickAdd = () => {
    if (!isLoggedIn) {
      setAuthModal({ isOpen: true, mode: "login" });
      toast.error("Please log in to add items to cart");
      return;
    }
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleToggleFavorite = (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      setAuthModal({ isOpen: true, mode: "login" });
      toast.error("Please log in to add items to favorites");
      return;
    }
    const wasFavorite = isFavorite(product.id);
    toggleFavorite(product.id);
    if (wasFavorite) {
      toast.success("Removed from favorites");
    } else {
      toast.success("Added to favorites ❤️");
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <>
      <AuthModal
        isOpen={authModal.isOpen}
        onClose={() => {
          setAuthModal({ ...authModal, isOpen: false });
          setIsLoggedIn(!!localStorage.getItem("token"));
        }}
        initialMode={authModal.mode}
      />
      <motion.div variants={cardVariants} className="group bg-cocoa-dark relative overflow-hidden rounded-2xl border border-white/5 shadow-lg">
        {/* Image Container */}
        <div className="relative h-80 overflow-hidden">
          <img
            src={product.images?.[0] || product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* Overlay Actions (Desktop) */}
          <div className="absolute inset-0 flex items-center justify-center gap-4 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleToggleFavorite}
              className={`${isFavorite(product.id) ? "bg-red-500 text-white" : "text-cocoa bg-white"} hover:bg-gold rounded-full p-3 transition-colors hover:text-white`}
              aria-label="Add to Wishlist"
            >
              <Heart size={20} fill={isFavorite(product.id) ? "currentColor" : "none"} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleQuickAdd}
              className={`${isAdded ? "bg-green-500 text-white" : "bg-gold text-white"} hover:text-cocoa rounded-full p-3 shadow-lg transition-colors hover:bg-white`}
              aria-label="Quick Add"
            >
              {isAdded ? <Check size={20} /> : <ShoppingBag size={20} />}
            </motion.button>
            <Link to={`/product/${product.id}`} state={{ from: location.pathname }}>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="text-cocoa hover:bg-gold rounded-full bg-white p-3 transition-colors hover:text-white"
                aria-label="View Details"
              >
                <Eye size={20} />
              </motion.button>
            </Link>
          </div>

          {/* Mobile Quick Add (Persistent) */}
          <button
            onClick={handleQuickAdd}
            className={`absolute right-4 bottom-4 md:hidden ${isAdded ? "bg-green-500" : "bg-gold"} z-10 rounded-full p-3 text-white shadow-lg transition-colors`}
          >
            {isAdded ? <Check size={20} /> : <ShoppingBag size={20} />}
          </button>
        </div>

        {/* Content */}
        <div className="p-6 text-center">
          <h3 className="font-playfair text-cream group-hover:text-gold mb-2 text-xl font-bold transition-colors">{product.name}</h3>

          <div className="text-gold mb-3 flex items-center justify-center gap-1 text-sm">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill={i < product.rating ? "currentColor" : "none"} />
            ))}
          </div>

          <p className="text-gold-light text-2xl font-bold">₱{product.price.toFixed(2)}</p>
        </div>
      </motion.div>
    </>
  );
};

export default ProductCard;
