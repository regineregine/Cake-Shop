import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { useSearchParams } from "react-router-dom";
import ProductGrid from "../components/ui/ProductGrid";
import { pageTransition } from "../components/motion/variants";
import { products } from "../data/products";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedVariant, setSelectedVariant] = useState("All");

  // Get unique categories and variants from products
  const categories = ["All", ...new Set(products.map((product) => product.category))];
  const cakeVariants = ["All", ...new Set(products.filter((p) => p.category === "Cake" && p.variant).map((p) => p.variant))];

  // Initialize from URL parameters
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    const variantParam = searchParams.get("variant");

    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
    if (variantParam) {
      setSelectedVariant(variantParam);
    }
  }, [searchParams]);

  // Handle category change
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === "All") {
      setSearchParams({});
      setSelectedVariant("All");
    } else {
      const params = { category };
      if (category === "Cake" && selectedVariant !== "All") {
        params.variant = selectedVariant;
      }
      setSearchParams(params);
      if (category !== "Cake") {
        setSelectedVariant("All");
      }
    }
  };

  // Handle variant change (for Cake category)
  const handleVariantChange = (variant) => {
    setSelectedVariant(variant);
    if (variant === "All") {
      setSearchParams({ category: selectedCategory });
    } else {
      setSearchParams({ category: selectedCategory, variant });
    }
  };

  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition} className="pt-24 pb-20">
      <div className="container mx-auto mb-12 px-6 text-center">
        <h1 className="font-playfair text-cream mb-4 text-4xl font-bold md:text-6xl">
          Our <span className="text-gold">Collection</span>
        </h1>
        <p className="text-neutral-gray mx-auto mb-8 max-w-2xl">
          Explore our wide range of handcrafted cakes, cookies, and chocolates made with the finest ingredients.
        </p>

        {/* Category Filter */}
        <div className="mb-6">
          <h3 className="text-cream mb-3 text-sm font-semibold tracking-wider uppercase">Categories</h3>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => handleCategoryChange(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`${
                  selectedCategory === category ? "bg-gold text-cocoa-dark" : "bg-cocoa-dark text-cream hover:bg-gold/20 border border-white/10"
                } rounded-full px-6 py-2 font-semibold transition-all`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Cake Variant Filter - Only show when Cake category is selected */}
        {selectedCategory === "Cake" && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <h3 className="text-cream mb-3 text-sm font-semibold tracking-wider uppercase">Cake Types</h3>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {cakeVariants.map((variant) => (
                <motion.button
                  key={variant}
                  onClick={() => handleVariantChange(variant)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`${
                    selectedVariant === variant ? "bg-gold/80 text-cocoa-dark" : "bg-cocoa text-cream hover:bg-gold/10 border-gold/30 border"
                  } rounded-full px-5 py-2 text-sm font-semibold transition-all`}
                >
                  {variant}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <ProductGrid category={selectedCategory} variant={selectedVariant} />
    </motion.div>
  );
};

export default Products;
