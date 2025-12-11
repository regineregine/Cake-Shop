import React from "react";
import { motion } from "motion/react";
import { Truck, Clock, CreditCard, Star, Quote } from "lucide-react";
import { pageTransition } from "../components/motion/variants";

import bgImage from "../assets/Habout.png";
import user1 from "../assets/costomer1.jfif";
import user2 from "../assets/regular customer.jfif";
import user3 from "../assets/wedding client.jpg";

const Review = () => {
  const features = [
    {
      icon: <Truck className="h-8 w-8" />,
      title: "Fast Delivery",
      subtitle: "Within 30 Minutes",
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "24/7 Available",
      subtitle: "Call us Anytime",
    },
    {
      icon: <CreditCard className="h-8 w-8" />,
      title: "Easy Payments",
      subtitle: "Cash or Credit",
    },
  ];

  const reviews = [
    {
      id: 1,
      name: "Austine Dave",
      role: "Birthday Event",
      image: user1,
      rating: 5,
      text: "The wedding cake was absolutely stunning and tasted even better than it looked! The attention to detail was incredible.",
    },
    {
      id: 2,
      name: "Gervy Masbate",
      role: "Regular Customer",
      image: user2,
      rating: 5,
      text: "Best chocolate cake in the city. The delivery was super fast and the packaging kept everything perfect.",
    },
    {
      id: 3,
      name: "margaret Lee",
      role: "wedding client",
      image: user3,
      rating: 4,
      text: "Ordered a custom birthday cake and it was a hit! Everyone loved the flavor. Highly recommended.",
    },
  ];

  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition} className="pt-20">
      {/* Hero / Features Section based on image */}
      <section className="relative min-h-[60vh] w-full overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img src={bgImage} alt="Client Reviews Background" className="h-full w-full object-cover" />
          <div className="bg-cocoa-dark/60 absolute inset-0"></div>
        </div>

        <div className="relative container mx-auto flex h-full flex-col items-center justify-center px-6 py-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-playfair text-cream mb-16 text-center text-5xl font-bold md:text-7xl"
          >
            Client's <span className="text-gold">Review</span>
          </motion.h1>

          {/* Feature Cards */}
          <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.2 }}
                className="bg-cocoa-dark border-gold/20 hover:border-gold/50 hover:shadow-gold/10 group flex items-center rounded-2xl border p-6 shadow-lg transition-all duration-300"
              >
                <div className="bg-gold/10 group-hover:bg-gold/20 border-gold/30 mr-6 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border shadow-md transition-colors">
                  <div className="text-gold">{feature.icon}</div>
                </div>
                <div>
                  <h3 className="font-playfair text-cream text-xl font-bold">{feature.title}</h3>
                  <p className="text-neutral-gray text-sm font-medium">{feature.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Actual Reviews Section */}
      <section className="bg-cocoa py-20">
        <div className="container mx-auto px-6">
          <div className="mb-12 text-center">
            <h2 className="font-playfair text-gold mb-4 text-4xl font-bold">What They Say</h2>
            <p className="text-cream/80 mx-auto max-w-2xl text-lg">
              We take pride in serving our customers with the best quality cakes and service. Here's what they have to say about us.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {reviews.map((review) => (
              <motion.div
                key={review.id}
                whileHover={{ y: -10 }}
                className="bg-cocoa-dark border-gold/20 group relative rounded-2xl border p-8 transition-all hover:shadow-2xl"
              >
                <div className="absolute -top-6 left-8">
                  <div className="border-gold h-12 w-12 overflow-hidden rounded-full border-2">
                    <img src={review.image} alt={review.name} className="h-full w-full object-cover" />
                  </div>
                </div>
                <div className="absolute top-8 right-8 opacity-20">
                  <Quote size={40} className="text-gold" />
                </div>

                <div className="mt-6">
                  <div className="mb-4 flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className={`${i < review.rating ? "fill-gold text-gold" : "text-gray-600"}`} />
                    ))}
                  </div>
                  <p className="text-cream/90 mb-6 leading-relaxed italic">"{review.text}"</p>
                  <div>
                    <h4 className="font-playfair text-gold text-xl font-bold">{review.name}</h4>
                    <p className="text-cream/60 text-sm">{review.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Review;
