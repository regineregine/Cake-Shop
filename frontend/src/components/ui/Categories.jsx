import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { products } from "../../data/products";

import "swiper/css";
import "swiper/css/navigation";

const categories = [
  { id: 1, name: "Classic Cake", image: products.find((p) => p.id === 1).image, link: "/products?category=Cake&variant=Classic" },
  { id: 2, name: "Wedding Cake", image: products.find((p) => p.id === 29).image, link: "/products?category=Cake&variant=Wedding" },
  { id: 3, name: "Halloween Cake", image: products.find((p) => p.id === 23).image, link: "/products?category=Cake&variant=Halloween" },
  { id: 4, name: "Cupcakes", image: products.find((p) => p.id === 27).image, link: "/products?category=Cupcakes" },
  { id: 5, name: "Brown Bread", image: products.find((p) => p.id === 12).image, link: "/products?category=Brown Bread" },
  { id: 6, name: "Dark Chocolates", image: products.find((p) => p.id === 10).image, link: "/products?category=Dark Chocolates" },
  { id: 7, name: "Cookies", image: products.find((p) => p.id === 7).image, link: "/products?category=Cookies" },
];

const Categories = () => {
  return (
    <section className="bg-cocoa relative py-20">
      <div className="container mx-auto px-6">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="font-playfair text-cream text-3xl font-bold md:text-4xl">
              Our <span className="text-gold">Category</span>
            </h2>
          </div>
          <Link to="/products" className="text-gold text-sm font-bold tracking-wider uppercase transition-colors hover:text-white">
            View All »
          </Link>
        </div>

        <Swiper
          modules={[Navigation]}
          spaceBetween={24}
          slidesPerView={1.2}
          navigation
          breakpoints={{
            640: { slidesPerView: 2.2 },
            768: { slidesPerView: 3.2 },
            1024: { slidesPerView: 4 },
          }}
          className="pb-12"
        >
          {categories.map((cat) => (
            <SwiperSlide key={cat.id}>
              <Link to={cat.link} className="group block">
                <motion.div whileHover={{ y: -10 }} className="bg-cocoa-dark overflow-hidden rounded-2xl border border-white/5 shadow-xl">
                  <div className="h-64 overflow-hidden">
                    <img src={cat.image} alt={cat.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="absolute bottom-0 w-full bg-linear-to-t from-black/80 to-transparent p-6 text-center">
                    <h3 className="font-playfair text-cream group-hover:text-gold text-xl font-bold transition-colors">{cat.name}</h3>
                  </div>
                </motion.div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Categories;
