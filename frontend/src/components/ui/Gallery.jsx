import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Search, Heart, X, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import Masonry from "react-masonry-css";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { galleryItems, categories, getGalleryByCategory, searchGallery } from "../../data/galleryData";
import toast from "react-hot-toast";

const breakpointColumns = {
  default: 3,
  1024: 2,
  768: 1,
};

const Gallery = ({ isFullPage = false }) => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("galleryFavorites");
    return saved ? JSON.parse(saved) : [];
  });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Filter items based on category and search
  const getFilteredItems = () => {
    let items = getGalleryByCategory(selectedCategory);

    if (searchQuery.trim()) {
      items = searchGallery(searchQuery);
    }

    return isFullPage ? items : items.slice(0, 4);
  };

  const filteredItems = getFilteredItems();

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSearchQuery("");
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setSelectedCategory("All");
  };

  const handleKeyDown = (e, action) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      action();
    }
  };

  const toggleFavorite = (itemId) => {
    const newFavorites = favorites.includes(itemId) ? favorites.filter((id) => id !== itemId) : [...favorites, itemId];

    setFavorites(newFavorites);
    localStorage.setItem("galleryFavorites", JSON.stringify(newFavorites));

    toast.success(favorites.includes(itemId) ? "Removed from favorites" : "Added to favorites ❤️");
  };

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const handleOrderSimilar = (item) => {
    navigate("/contact", { state: { cakeReference: item.title } });
    toast.success("Redirecting to order form...");
  };

  const lightboxSlides = filteredItems.map((item) => ({
    src: item.image,
    title: item.title,
    description: item.description,
  }));

  return (
    <section className="bg-cocoa relative py-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        {!isFullPage && (
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="font-playfair text-cream text-3xl font-bold md:text-4xl">
                Our <span className="text-gold">Gallery</span>
              </h2>
            </div>
            <Link to="/gallery" className="text-gold text-sm font-bold tracking-wider uppercase transition-colors hover:text-white">
              View All »
            </Link>
          </div>
        )}

        {/* Search and Filters (Full Page Only) */}
        {isFullPage && (
          <div className="mb-12 space-y-6">
            {/* Search Bar */}
            <div className="relative mx-auto max-w-2xl">
              <Search className="text-neutral-gray absolute top-1/2 left-4 -translate-y-1/2" size={20} />
              <input
                type="text"
                placeholder="Search by name, style, or tag..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="text-cream focus:border-gold w-full rounded-full border border-white/10 bg-white/5 py-4 pr-6 pl-12 transition-colors focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="text-neutral-gray hover:text-cream absolute top-1/2 right-4 -translate-y-1/2 transition-colors"
                >
                  <X size={20} />
                </button>
              )}
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-3" role="group" aria-label="Category filters">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  onKeyDown={(e) => handleKeyDown(e, () => handleCategoryChange(category))}
                  aria-pressed={selectedCategory === category}
                  className={`rounded-full px-6 py-2 font-semibold transition-all ${
                    selectedCategory === category
                      ? "bg-gold text-cocoa-dark shadow-gold/20 shadow-lg"
                      : "text-cream border border-white/10 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Results Count */}
            <p className="text-neutral-gray text-center text-sm">
              Showing {filteredItems.length} {filteredItems.length === 1 ? "cake" : "cakes"}
              {searchQuery && ` for "${searchQuery}"`}
            </p>
          </div>
        )}

        {/* Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-neutral-gray text-xl">No cakes found matching your search.</p>
          </div>
        ) : (
          <Masonry
            breakpointCols={isFullPage ? breakpointColumns : { default: 2, 768: 1 }}
            className="-ml-6 flex w-auto"
            columnClassName="pl-6 bg-clip-padding"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative mb-6 cursor-pointer overflow-hidden rounded-2xl"
                onClick={() => openLightbox(index)}
                onKeyDown={(e) => handleKeyDown(e, () => openLightbox(index))}
                tabIndex={0}
                role="button"
                aria-label={`View ${item.title} in lightbox`}
              >
                <img src={item.image} alt={item.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />

                {/* Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="absolute right-0 bottom-0 left-0 p-6 text-white">
                    <h3 className="font-playfair mb-2 text-2xl font-bold">{item.title}</h3>
                    <p className="text-neutral-gray mb-3 text-sm">{item.description}</p>
                    <div className="mb-4 flex flex-wrap gap-2">
                      {item.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="bg-gold/20 text-gold border-gold/30 rounded-full border px-3 py-1 text-xs font-semibold">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="absolute top-4 right-4 flex gap-2">
                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(item.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleFavorite(item.id);
                        }
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      aria-label={favorites.includes(item.id) ? "Remove from favorites" : "Add to favorites"}
                      className={`rounded-full p-3 transition-colors ${
                        favorites.includes(item.id) ? "bg-red-500 text-white" : "text-cocoa hover:bg-gold bg-white hover:text-white"
                      }`}
                    >
                      <Heart size={20} fill={favorites.includes(item.id) ? "currentColor" : "none"} />
                    </motion.button>
                    {isFullPage && (
                      <motion.button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOrderSimilar(item);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            e.stopPropagation();
                            handleOrderSimilar(item);
                          }
                        }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        aria-label="Order similar cake"
                        className="bg-gold hover:bg-gold-light text-cocoa-dark rounded-full p-3 transition-colors"
                        title="Order Similar"
                      >
                        <MessageCircle size={20} />
                      </motion.button>
                    )}
                  </div>
                </div>

                {/* Featured Badge */}
                {item.featured && <div className="bg-gold text-cocoa-dark absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-bold">Featured</div>}
              </motion.div>
            ))}
          </Masonry>
        )}

        {/* Testimonials Section (Full Page Only) */}
        {isFullPage && (
          <div className="mt-20">
            <h3 className="font-playfair text-cream mb-12 text-center text-3xl font-bold">
              What Our <span className="text-gold">Clients Say</span>
            </h3>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {galleryItems
                .filter((item) => item.testimonial)
                .slice(0, 3)
                .map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6"
                  >
                    <p className="text-neutral-gray mb-4 italic">"{item.testimonial}"</p>
                    <div className="flex items-center gap-4">
                      <img src={item.image} alt={item.client} className="h-12 w-12 rounded-full object-cover" />
                      <div>
                        <p className="text-cream font-semibold">{item.client}</p>
                        <p className="text-neutral-gray text-sm">{item.title}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={lightboxIndex}
        slides={lightboxSlides}
        on={{
          view: ({ index }) => setLightboxIndex(index),
        }}
        carousel={{
          finite: filteredItems.length <= 1,
        }}
        render={{
          buttonPrev: filteredItems.length <= 1 ? () => null : undefined,
          buttonNext: filteredItems.length <= 1 ? () => null : undefined,
        }}
        styles={{
          container: { backgroundColor: "rgba(0, 0, 0, 0.95)" },
        }}
      />
    </section>
  );
};

export default Gallery;
