import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Phone, Mail, MapPin, Send, Clock, Award } from "lucide-react";
import bgImage from "../assets/bg1.png";
import toast from "react-hot-toast";
import { useLocation } from "react-router-dom";

const Contact = () => {
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  // Pre-fill subject if coming from gallery "Order Similar"
  useEffect(() => {
    if (location.state?.cakeReference) {
      setFormData((prev) => ({
        ...prev,
        subject: `Custom Order - Similar to ${location.state.cakeReference}`,
      }));
    }
  }, [location.state]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate email sending
    toast.loading("Sending message...", { duration: 1000 });
    setTimeout(() => {
      toast.success("Message sent successfully! We'll get back to you soon.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    }, 1000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-cocoa pt-20">
      {/* Banner Section */}
      <div className="relative h-[40vh] w-full overflow-hidden">
        <img src={bgImage} alt="Contact Us" className="h-full w-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center bg-black/60">
          <div className="text-center">
            <h1 className="font-playfair text-cream mb-4 text-5xl font-bold md:text-7xl">
              Contact <span className="text-gold">Us</span>
            </h1>
            <p className="text-cream/80 mx-auto max-w-2xl px-6 text-lg">
              Let's create something sweet together. Reach out for custom orders, inquiries, or just to say hello!
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16">
        {/* Contact Info Cards */}
        <div className="mb-16 grid gap-6 md:grid-cols-3">
          {/* Card 1: Phone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-cocoa-dark border-gold/20 hover:border-gold/50 hover:shadow-gold/10 group rounded-2xl border p-8 text-center shadow-lg transition-all duration-300"
          >
            <div className="bg-gold/10 group-hover:bg-gold/20 text-gold border-gold/30 mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border transition-colors">
              <Phone size={28} />
            </div>
            <h3 className="font-playfair text-cream mb-3 text-xl font-bold">Call Us</h3>
            <p className="text-neutral-gray mb-2 text-sm">Available Mon-Sat, 9AM-6PM</p>
            <p className="text-cream font-semibold">+63 9091963292</p>
            <p className="text-cream font-semibold">+63 4117 732611</p>
          </motion.div>

          {/* Card 2: Email */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="bg-cocoa-dark border-gold/20 hover:border-gold/50 hover:shadow-gold/10 group rounded-2xl border p-8 text-center shadow-lg transition-all duration-300"
          >
            <div className="bg-gold/10 group-hover:bg-gold/20 text-gold border-gold/30 mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border transition-colors">
              <Mail size={28} />
            </div>
            <h3 className="font-playfair text-cream mb-3 text-xl font-bold">Email Us</h3>
            <p className="text-neutral-gray mb-2 text-sm">We respond within 24 hours</p>
            <p className="text-cream font-semibold break-all">cakeA032104@gmail.com</p>
          </motion.div>

          {/* Card 3: Address */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-cocoa-dark border-gold/20 hover:border-gold/50 hover:shadow-gold/10 group rounded-2xl border p-8 text-center shadow-lg transition-all duration-300"
          >
            <div className="bg-gold/10 group-hover:bg-gold/20 text-gold border-gold/30 mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border transition-colors">
              <MapPin size={28} />
            </div>
            <h3 className="font-playfair text-cream mb-3 text-xl font-bold">Visit Us</h3>
            <p className="text-neutral-gray mb-2 text-sm">Come see our creations</p>
            <p className="text-cream font-semibold">Brgy. F. Reyes</p>
            <p className="text-cream font-semibold">GMA, Cavite</p>
          </motion.div>
        </div>

        {/* Form and Map Section */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-cocoa-dark border-gold/20 rounded-2xl border p-8 shadow-xl"
          >
            <div className="mb-8 text-center">
              <h2 className="font-playfair text-cream mb-2 text-3xl font-bold">
                Get in <span className="text-gold">Touch</span>
              </h2>
              <p className="text-neutral-gray text-sm">Fill out the form below and we'll respond as soon as possible</p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="text-cream placeholder-neutral-gray focus:border-gold w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition-all focus:bg-white/10 focus:outline-none"
                    required
                  />
                </div>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    className="text-cream placeholder-neutral-gray focus:border-gold w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition-all focus:bg-white/10 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="relative">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your Phone"
                    className="text-cream placeholder-neutral-gray focus:border-gold w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition-all focus:bg-white/10 focus:outline-none"
                    required
                  />
                </div>
                <div className="relative">
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Subject"
                    className="text-cream placeholder-neutral-gray focus:border-gold w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition-all focus:bg-white/10 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="relative">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows="6"
                  className="text-cream placeholder-neutral-gray focus:border-gold w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition-all focus:bg-white/10 focus:outline-none"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-gold hover:bg-gold-light text-cocoa-dark shadow-gold/20 hover:shadow-gold/40 flex w-full items-center justify-center gap-2 rounded-xl py-4 font-bold shadow-lg transition-all duration-300 hover:scale-[1.02]"
              >
                Send Message <Send size={18} />
              </button>
            </form>

            {/* Additional Info */}
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
              <div className="text-center">
                <div className="text-gold mb-1 flex items-center justify-center gap-2">
                  <Clock size={16} />
                  <span className="text-sm font-semibold">Quick Response</span>
                </div>
                <p className="text-neutral-gray text-xs">Within 24 hours</p>
              </div>
              <div className="text-center">
                <div className="text-gold mb-1 flex items-center justify-center gap-2">
                  <Award size={16} />
                  <span className="text-sm font-semibold">Quality Service</span>
                </div>
                <p className="text-neutral-gray text-xs">Trusted by many</p>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="border-gold/20 h-full min-h-[500px] overflow-hidden rounded-2xl border shadow-xl"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d5466.873781077804!2d121.03090200144817!3d14.330967097434733!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sph!4v1765046540021!5m2!1sen!2sph"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Our Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
