import React, { useState, useRef } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { Star, Minus, Plus, ShoppingBag, Heart, Check, ArrowLeft, LogIn } from "lucide-react";
import AuthModal from "../components/ui/AuthModal";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { pageTransition } from "../components/motion/variants";
import { getProductById } from "../data/products";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isImageLoading, setIsImageLoading] = useState(false);
  const [authModal, setAuthModal] = useState({ isOpen: false, mode: "login" });
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const { addToCart, toggleFavorite, isFavorite } = useCart();

  // Get product by ID from centralized data
  const product = getProductById(id);

  // Handle back navigation - go to previous page or default to products
  const handleBackClick = () => {
    if (location.state?.from) {
      navigate(location.state.from);
    } else if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate("/products");
    }
  };

  // If product not found, show error
  if (!product) {
    return (
      <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition} className="pt-32 pb-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-playfair text-cream mb-4 text-4xl font-bold">Product Not Found</h1>
          <p className="text-neutral-gray mb-8">The product you're looking for doesn't exist.</p>
          <button onClick={() => navigate("/products")} className="bg-gold hover:bg-gold-light text-cocoa-dark rounded-full px-8 py-3 font-bold transition-all">
            Back to Products
          </button>
        </div>
      </motion.div>
    );
  }

  const handleQuantityChange = (val) => {
    if (quantity + val >= 1) setQuantity(quantity + val);
  };

  const handleAddToCart = () => {
    if (!isLoggedIn) {
      setAuthModal({ isOpen: true, mode: "login" });
      toast.error("Please log in to add items to cart");
      return;
    }
    addToCart(product, quantity);
    toast.success(`${quantity} ${product.name}${quantity > 1 ? "s" : ""} added to cart!`);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleToggleFavorite = () => {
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

  // Get product images (use images array if available, otherwise fallback to single image)
  const productImages = product.images || [product.image];
  const swiperRef = useRef(null);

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
      <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition} className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          {/* Back Button */}
          <motion.button
            onClick={handleBackClick}
            className="text-cream hover:text-gold group mb-8 flex items-center gap-2 transition-colors"
            whileHover={{ x: -5 }}
            transition={{ duration: 0.2 }}
          >
            <ArrowLeft size={20} className="group-hover:animate-pulse" />
            <span className="font-medium">Back</span>
          </motion.button>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:gap-20">
            {/* Product Images */}
            <div className="space-y-4">
              {/* Main Image with Swiper */}
              <div className="bg-cocoa-dark relative aspect-square overflow-hidden rounded-2xl border border-white/5">
                {isImageLoading && (
                  <div className="bg-cocoa-dark absolute inset-0 z-10 flex items-center justify-center">
                    <div className="bg-gold/20 h-12 w-12 animate-pulse rounded-full"></div>
                  </div>
                )}
                <Swiper
                  ref={swiperRef}
                  modules={[Navigation, Pagination]}
                  spaceBetween={0}
                  slidesPerView={1}
                  navigation
                  pagination={{ clickable: true }}
                  onSlideChange={(swiper) => setSelectedImage(swiper.activeIndex)}
                  className="h-full w-full"
                >
                  {productImages.map((img, i) => (
                    <SwiperSlide key={i}>
                      <motion.img
                        src={img}
                        alt={`${product.name} - View ${i + 1}`}
                        className="h-full w-full object-cover"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        onLoadStart={() => setIsImageLoading(true)}
                        onLoad={() => setIsImageLoading(false)}
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              {/* Thumbnail Gallery */}
              <div className={`grid gap-4`} style={{ gridTemplateColumns: `repeat(${productImages.length}, minmax(0, 1fr))` }}>
                {productImages.map((img, i) => (
                  <div
                    key={i}
                    onClick={() => {
                      setSelectedImage(i);
                      swiperRef.current?.swiper.slideTo(i);
                    }}
                    className={`bg-cocoa-dark aspect-square cursor-pointer overflow-hidden rounded-xl border transition-all ${
                      selectedImage === i ? "border-gold shadow-gold/20 scale-105 border-2 shadow-lg" : "hover:border-gold border-white/5"
                    }`}
                  >
                    <img src={img} alt={`View ${i + 1}`} className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="text-cream">
              <h1 className="font-playfair mb-4 text-3xl font-bold md:text-5xl">{product.name}</h1>

              <div className="mb-6 flex items-center gap-4">
                <div className="text-gold flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill={i < product.rating ? "currentColor" : "none"} />
                  ))}
                </div>
                <span className="text-neutral-gray text-sm">({product.reviews} Reviews)</span>
              </div>

              <p className="text-gold-light mb-6 text-3xl font-bold">₱{(product.price * quantity).toFixed(2)}</p>

              <p className="text-neutral-gray mb-8 leading-relaxed">{product.description}</p>

              {/* Quantity & Add to Cart */}
              <div className="mb-8 flex flex-col gap-6 sm:flex-row">
                <div className="flex w-fit items-center rounded-full border border-white/10 bg-white/5">
                  <button onClick={() => handleQuantityChange(-1)} className="hover:text-gold p-4 transition-colors">
                    <Minus size={20} />
                  </button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <button onClick={() => handleQuantityChange(1)} className="hover:text-gold p-4 transition-colors">
                    <Plus size={20} />
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className={`flex-1 ${isAdded ? "bg-green-500" : isLoggedIn ? "bg-gold hover:bg-gold-light" : "bg-neutral-gray hover:bg-neutral-gray/80"} text-cocoa-dark flex transform items-center justify-center gap-2 rounded-full px-8 py-4 font-bold transition-all hover:scale-105`}
                >
                  {isAdded ? (
                    <>
                      <Check size={20} />
                      Added to Cart
                    </>
                  ) : !isLoggedIn ? (
                    <>
                      <LogIn size={20} />
                      Login to Add to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={20} />
                      Add to Cart
                    </>
                  )}
                </button>

                <button
                  onClick={handleToggleFavorite}
                  className={`${isFavorite(product.id) ? "bg-red-500 text-white" : "hover:text-gold bg-white/5"} rounded-full border border-white/10 p-4 transition-colors hover:bg-white/10`}
                >
                  <Heart size={24} fill={isFavorite(product.id) ? "currentColor" : "none"} />
                </button>
              </div>

              {/* Additional Info */}
              <div className="border-t border-white/10 pt-8">
                <h3 className="font-playfair mb-4 text-xl font-bold">Ingredients</h3>
                <ul className="text-neutral-gray list-inside list-disc space-y-2">
                  {product.ingredients.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default ProductDetail;
