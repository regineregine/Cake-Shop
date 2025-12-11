import React from "react";
import { motion } from "motion/react";
import Gallery from "../components/ui/Gallery";
import { pageTransition } from "../components/motion/variants";

const GalleryPage = () => {
  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition} className="pt-24 pb-20">
      <div className="container mx-auto mb-12 px-6 text-center">
        <h1 className="font-playfair text-cream mb-4 text-4xl font-bold md:text-6xl">
          Our <span className="text-gold">Gallery</span>
        </h1>
        <p className="text-neutral-gray mx-auto max-w-2xl">
          Explore our collection of custom cakes and creations. Each masterpiece is crafted with love, precision, and creativity to make your celebrations
          unforgettable.
        </p>
      </div>

      <Gallery isFullPage={true} />
    </motion.div>
  );
};

export default GalleryPage;
