import { Link } from "react-router-dom";
import { motion } from "motion/react";
import ProductCard from "./ProductCard";
import { staggerContainer } from "../motion/variants";
import { products } from "../../data/products";

const ProductGrid = ({ limit, category, variant }) => {
  // Filter products by category and variant if specified
  let filteredProducts = products;

  if (category && category !== "All") {
    filteredProducts = products.filter((product) => product.category === category);

    // Further filter by variant if it's a Cake category and variant is specified
    if (category === "Cake" && variant && variant !== "All") {
      filteredProducts = filteredProducts.filter((product) => product.variant === variant);
    }
  }

  const displayProducts = limit ? filteredProducts.slice(0, limit) : filteredProducts;

  const animationProps = limit ? { whileInView: "visible", viewport: { once: true, amount: 0.1 } } : { animate: "visible" };

  return (
    <section className="bg-cocoa-dark relative py-20">
      <div className="container mx-auto px-6">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="font-playfair text-cream text-3xl font-bold md:text-4xl">
              Our <span className="text-gold">Products</span>
            </h2>
          </div>
          {limit && (
            <Link to="/products" className="text-gold text-sm font-bold tracking-wider uppercase transition-colors hover:text-white">
              View All »
            </Link>
          )}
        </div>

        <motion.div
          key={`${category || "all"}-${variant || "all"}`}
          variants={staggerContainer}
          initial="hidden"
          {...animationProps}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {displayProducts.length > 0 ? (
            displayProducts.map((product) => <ProductCard key={product.id} product={product} />)
          ) : (
            <div className="col-span-full py-12 text-center">
              <p className="text-neutral-gray text-lg">No products found in this category.</p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductGrid;
