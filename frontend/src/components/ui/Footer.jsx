import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { GiCakeSlice } from "react-icons/gi";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your email address");
      return;
    }

    if (!email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }

    toast.success("Successfully subscribed to our newsletter! 🎉");
    setEmail("");
  };

  return (
    <footer className="bg-cocoa-dark border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div>
            <Link to="/" className="font-playfair text-cream mb-6 flex items-center gap-2 text-3xl font-bold">
              <GiCakeSlice className="text-gold" size={36} /> Ganache
            </Link>
            <p className="text-neutral-gray mb-6 leading-relaxed">
              Experience the perfect blend of creativity, flavor, and craftsmanship with our delicious cake collection. Each cake is thoughtfully designed to
              suit every celebration.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/regine.javier.764929"
                className="text-cream hover:text-gold transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/javier_reana/"
                className="text-cream hover:text-gold transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair text-cream mb-6 text-xl font-bold">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/" className="text-neutral-gray hover:text-gold flex items-center gap-2 transition-colors">
                  <span className="bg-gold h-1.5 w-1.5 rounded-full"></span> Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-neutral-gray hover:text-gold flex items-center gap-2 transition-colors">
                  <span className="bg-gold h-1.5 w-1.5 rounded-full"></span> Shop
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-neutral-gray hover:text-gold flex items-center gap-2 transition-colors">
                  <span className="bg-gold h-1.5 w-1.5 rounded-full"></span> About
                </Link>
              </li>
              <li>
                <Link to="/review" className="text-neutral-gray hover:text-gold flex items-center gap-2 transition-colors">
                  <span className="bg-gold h-1.5 w-1.5 rounded-full"></span> Review
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-neutral-gray hover:text-gold flex items-center gap-2 transition-colors">
                  <span className="bg-gold h-1.5 w-1.5 rounded-full"></span> Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-playfair text-cream mb-6 text-xl font-bold">Contact Us</h3>
            <ul className="space-y-6">
              <li className="text-neutral-gray flex items-start gap-4">
                <MapPin className="text-gold shrink-0" size={20} />
                <span>123 Cake Street, Sweet City, SC 12345</span>
              </li>
              <li className="text-neutral-gray flex items-center gap-4">
                <Phone className="text-gold shrink-0" size={20} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="text-neutral-gray flex items-center gap-4">
                <Mail className="text-gold shrink-0" size={20} />
                <span>hello@cakeshop.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-playfair text-cream mb-6 text-xl font-bold">Newsletter</h3>
            <p className="text-neutral-gray mb-6">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="text-cream focus:border-gold w-full rounded-full border border-white/10 bg-white/5 px-6 py-3 transition-colors focus:outline-none"
              />
              <button
                type="submit"
                className="bg-gold hover:bg-gold-light text-cocoa-dark absolute top-1 right-1 rounded-full p-2 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Subscribe"
                disabled={!email.trim()}
              >
                <ArrowRight size={20} />
              </button>
            </form>
          </div>
        </div>

        <div className="text-neutral-gray border-t border-white/5 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Ganache. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
