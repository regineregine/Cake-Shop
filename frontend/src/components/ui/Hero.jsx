import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, Keyboard, EffectFade } from "swiper/modules";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AuthModal from "./AuthModal";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import bg3 from "../../assets/bg3.png";
import bg4 from "../../assets/bg4.png";
import bg5 from "../../assets/bg5.png";
import bg6 from "../../assets/bg6.png";

const slides = [
  {
    id: 1,
    image: bg3,
    title: "Mini chocolate bundt cake",
    subtitle: "Upto 50% off",
    cta: "Shop Now",
  },
  {
    id: 2,
    image: bg4,
    title: "Delicious Fruit Cake",
    subtitle: "Upto 50% off",
    cta: "Shop Now",
  },
  {
    id: 3,
    image: bg5,
    title: "Wedding Special",
    subtitle: "Upto 50% off",
    cta: "Shop Now",
  },
  {
    id: 4,
    image: bg6,
    title: "Premium Chocolates",
    subtitle: "Upto 50% off",
    cta: "Shop Now",
  },
];

const Hero = () => {
  const navigate = useNavigate();
  const [authModal, setAuthModal] = useState({ isOpen: false, mode: "login" });

  const handleShopNowClick = () => {
    const token = localStorage.getItem("token");
    
    if (token) {
      // User is logged in, redirect to products page
      navigate("/products");
    } else {
      // User is not logged in, show auth modal
      setAuthModal({ isOpen: true, mode: "login" });
    }
  };

  const handleAuthModalClose = () => {
    setAuthModal({ ...authModal, isOpen: false });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <AuthModal isOpen={authModal.isOpen} onClose={handleAuthModalClose} initialMode={authModal.mode} />
      <Swiper
        modules={[Autoplay, Pagination, Navigation, Keyboard, EffectFade]}
        effect="fade"
        loop={true}
        pagination={{ clickable: true }}
        navigation={true}
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        keyboard={{ enabled: true }}
        grabCursor={true}
        className="h-full w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id} className="relative h-full w-full">
            {/* Background Image */}
            <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${slide.image})` }}>
              {/* Overlay */}
              <div className="absolute inset-0 bg-linear-to-r from-black/30 via-transparent to-black/60 md:to-black/40" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto flex h-full items-center justify-center px-6 md:justify-end">
              <div className="text-cream mt-20 max-w-xl text-center md:mt-0 md:text-right">
                <motion.h3
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="mb-2 text-xl font-bold text-white drop-shadow-md md:text-2xl"
                >
                  {slide.title}
                </motion.h3>
                <motion.h1
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="font-playfair mb-6 text-4xl leading-tight font-bold drop-shadow-lg md:text-6xl lg:text-7xl"
                >
                  {slide.subtitle}
                </motion.h1>
                <motion.div initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: 0.6, duration: 0.6 }}>
                  <button 
                    onClick={handleShopNowClick}
                    className="bg-gold hover:bg-gold-light text-cocoa-dark mx-auto flex transform items-center gap-2 rounded-full px-8 py-3 font-bold transition-all hover:scale-105 md:mx-0 md:ml-auto"
                  >
                    {slide.cta} 
                  </button>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Hero;
