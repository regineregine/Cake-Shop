import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { pageTransition } from "../components/motion/variants";
import aboutImg from "../assets/p30.png";
import headerBg from "../assets/Habout.png";

import team1 from "../assets/Head Chef.jpg";
import team2 from "../assets/Pastry Chef.jpg";
import team3 from "../assets/Decorator.jpg";

const About = () => {
  const team = [
    { name: "Regine Javier", role: "Head Chef", image: team1 },
    { name: "John Smith", role: "Pastry Chef", image: team2 },
    { name: "Carmen Alison", role: "Decorator", image: team3 },
  ];

  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition} className="pt-20">
      {/* Page Header */}
      <div className="relative h-[40vh] min-h-[300px] w-full overflow-hidden">
        <img src={headerBg} alt="About Us" className="h-full w-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <h1 className="font-playfair text-cream text-5xl font-bold md:text-7xl">
            About <span className="text-gold">Us</span>
          </h1>
        </div>
      </div>

      {/* Welcome Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[500px] overflow-hidden rounded-2xl shadow-xl"
            >
              <img src={aboutImg} alt="Delicious Cake" className="h-full w-full object-cover transition-transform duration-700 hover:scale-110" />
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-cream"
            >
              <h3 className="font-playfair text-gold mb-2 text-2xl font-bold">Welcome to Our Products</h3>
              <h2 className="font-playfair mb-6 text-4xl font-bold md:text-5xl">Ganache - Delicious Products</h2>
              <p className="text-neutral-gray mb-6 text-lg leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
                veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
                velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
              </p>
              <p className="text-neutral-gray mb-8 text-lg leading-relaxed">
                We take pride in creating the most delicious and beautifully crafted cakes for every occasion. Our expert bakers use only the finest ingredients
                to bring your sweet dreams to life.
              </p>
              <Link to="/products">
                <button className="bg-gold hover:bg-gold-light text-cocoa-dark transform rounded-full px-8 py-3 font-bold shadow-lg transition-all hover:scale-105">
                  View Our Products
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="bg-cocoa-dark py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl text-center"
          >
            <h3 className="font-playfair text-cream mb-12 text-4xl font-bold">
              Our <span className="text-gold">Story</span>
            </h3>
            <p className="text-neutral-gray mb-6 text-lg leading-relaxed">
              Founded in 2010, our bakery started as a small family business with a passion for creating extraordinary cakes. Over the years, we have grown to
              become one of the most beloved bakeries in the city, serving thousands of happy customers.
            </p>
            <p className="text-neutral-gray text-lg leading-relaxed">
              Our commitment to quality, creativity, and customer satisfaction has been the cornerstone of our success. Every cake we create is made with love,
              using only the finest ingredients sourced from local suppliers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h3 className="font-playfair text-cream text-4xl font-bold">
              Meet Our <span className="text-gold">Team</span>
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-cocoa-dark overflow-hidden rounded-2xl shadow-lg"
              >
                <div className="h-80 overflow-hidden">
                  <img src={member.image} alt={member.name} className="h-full w-full object-cover transition-transform duration-500 hover:scale-110" />
                </div>
                <div className="p-6 text-center">
                  <h4 className="font-playfair text-cream mb-1 text-xl font-bold">{member.name}</h4>
                  <p className="text-gold font-lato">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default About;
