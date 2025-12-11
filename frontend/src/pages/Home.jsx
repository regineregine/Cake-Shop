import React from "react";
import { motion } from "motion/react";
import Hero from "../components/ui/Hero";
import { Link } from "react-router-dom";
import Categories from "../components/ui/Categories";
import ProductGrid from "../components/ui/ProductGrid";
import Gallery from "../components/ui/Gallery";
import { pageTransition } from "../components/motion/variants";

// Import images for About section
import aboutImg from "../assets/Habout.png";

const Home = () => {
  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>
      <Hero />
      <Categories />
      <ProductGrid limit={6} />

      {/* About Section Preview */}
      <section className="bg-cocoa-dark relative overflow-hidden py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div className="relative h-[500px] overflow-hidden rounded-2xl">
              <img src={aboutImg} alt="About Us" className="h-full w-full object-cover" />
            </div>
            <div className="text-cream">
              <h2 className="font-playfair mb-6 text-4xl font-bold md:text-5xl">
                About <span className="text-gold">Us</span>
              </h2>
              <p className="text-neutral-gray mb-6 text-lg leading-relaxed">
                Experience the perfect blend of creativity, flavor, and craftsmanship with our delicious cake collection. Each cake is thoughtfully designed to
                suit every celebration — from elegant weddings and playful birthdays to themed events and modern creations.
              </p>
              <p className="text-neutral-gray mb-8 text-lg leading-relaxed">
                Our Cake A selection showcases the finest ingredients, rich textures, and stunning decorations that make every slice unforgettable.
              </p>
              <Link to="/about">
                <button className="bg-gold hover:bg-gold-light text-cocoa-dark transform rounded-full px-8 py-3 font-bold transition-all hover:scale-105">
                  Read More
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Gallery />
    </motion.div>
  );
};

export default Home;
