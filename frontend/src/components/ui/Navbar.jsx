import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ShoppingCart, Search, User, LogOut } from "lucide-react";
import { GiCakeSlice } from "react-icons/gi";
import AuthModal from "./AuthModal";
import { logout } from "../../services/authService";
import { useCart } from "../../context/CartContext";
import { clearUserData } from "../../context/CartContext";
import toast from "react-hot-toast";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [authModal, setAuthModal] = useState({ isOpen: false, mode: "login" });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const searchInputRef = useRef(null);
  const location = useLocation();
  const { getCartCount } = useCart();
  // Close search bar on Escape or click outside
  useEffect(() => {
    if (!showSearch) return;
    function handleKeyDown(e) {
      if (e.key === "Escape") setShowSearch(false);
    }
    function handleClick(e) {
      if (searchInputRef.current && !searchInputRef.current.contains(e.target)) {
        setShowSearch(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClick);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClick);
    };
  }, [showSearch]);

  useEffect(() => {
    if (showSearch && searchInputRef.current) {
      searchInputRef.current.querySelector("input")?.focus();
    }
  }, [showSearch]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setIsProfileOpen(false);
    setIsLoggedIn(!!localStorage.getItem("token"));
  }, [location]);

  const handleOpenAuth = (mode) => {
    setAuthModal({ isOpen: true, mode });
    setIsProfileOpen(false);
  };

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      await logout();
      toast.success("Logged out successfully. See you soon!");
    } catch (error) {
      console.error("Logout failed", error);
      toast.error("Logout failed. Please try again.");
    } finally {
      // Clear user-specific cart and favorites data
      clearUserData();
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      setIsProfileOpen(false);
      setIsLoading(false);

      // Dispatch custom event for CartContext to clear state
      window.dispatchEvent(new Event("user-logout"));

      setTimeout(() => window.location.reload(), 1000);
    }
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/products" },
    { name: "About", path: "/about" },
    { name: "Review", path: "/review" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <AuthModal isOpen={authModal.isOpen} onClose={() => setAuthModal({ ...authModal, isOpen: false })} initialMode={authModal.mode} />
      <nav
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
          scrolled ? "bg-cocoa-dark/80 border-b border-white/10 py-4 backdrop-blur-md" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-6">
          {/* Logo */}
          <Link to="/" className="font-playfair text-cream flex items-center gap-2 text-2xl font-bold md:text-3xl">
            <GiCakeSlice className="text-gold" size={32} /> Ganache
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path || (link.path !== "/" && location.pathname.startsWith(link.path));
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`font-lato relative px-1 text-sm tracking-wider uppercase transition-colors ${isActive ? "text-gold font-bold" : "text-cream/80 hover:text-gold"}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.name}
                  {isActive && <span className="bg-gold absolute -bottom-1 left-0 h-0.5 w-full rounded-full"></span>}
                </Link>
              );
            })}
          </div>

          {/* Icons */}
          <div className="text-cream relative hidden items-center gap-6 md:flex">
            {/* Search Icon and Bar */}
            <div className="relative flex items-center gap-2">
              <AnimatePresence>
                {showSearch && (
                  <motion.div
                    ref={searchInputRef}
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 220, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="absolute top-1/2 right-full z-50 mr-2 -translate-y-1/2 overflow-visible"
                    style={{ pointerEvents: "auto" }}
                  >
                    <div className="relative w-full">
                      <input
                        type="text"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        placeholder="Search..."
                        className="border-gold/30 bg-cocoa-dark text-cream placeholder-neutral-gray focus:border-gold w-full rounded-lg border px-4 py-2 pr-9 shadow-lg transition-all focus:outline-none"
                        style={{ minWidth: 0 }}
                      />
                      <button
                        type="button"
                        className="text-neutral-gray hover:text-gold absolute top-1/2 right-2 -translate-y-1/2 p-1"
                        onClick={() => setShowSearch(false)}
                        tabIndex={0}
                        aria-label="Close search bar"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <button
                className={`hover:text-gold transition-colors focus:outline-none ${showSearch ? "text-gold" : ""}`}
                onClick={() => setShowSearch((v) => !v)}
                aria-label="Open search bar"
                tabIndex={0}
              >
                <Search size={20} />
              </button>
            </div>
            <Link to="/cart" className="hover:text-gold relative transition-colors">
              <ShoppingCart size={20} />
              {getCartCount() > 0 && (
                <span className="bg-gold text-cocoa absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold">
                  {getCartCount()}
                </span>
              )}
            </Link>

            {/* Profile Dropdown */}
            <div className="relative" onMouseEnter={() => setIsProfileOpen(true)} onMouseLeave={() => setIsProfileOpen(false)}>
              <button className="hover:text-gold py-2 transition-colors">
                <User size={20} />
              </button>

              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="bg-cocoa-dark absolute top-full right-0 w-40 overflow-hidden rounded-lg border border-white/10 py-2 shadow-xl"
                  >
                    {isLoggedIn ? (
                      <button
                        onClick={handleLogout}
                        disabled={isLoading}
                        className="text-cream hover:text-gold flex w-full items-center gap-2 px-4 py-2 text-left text-sm transition-colors hover:bg-white/10 disabled:opacity-50"
                      >
                        {isLoading ? (
                          <svg className="h-4 w-4 animate-spin text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                        ) : (
                          <LogOut size={16} />
                        )}
                        Logout
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={() => handleOpenAuth("login")}
                          className="text-cream hover:text-gold w-full px-4 py-2 text-left text-sm transition-colors hover:bg-white/10"
                        >
                          Login
                        </button>
                        <button
                          onClick={() => handleOpenAuth("signup")}
                          className="text-cream hover:text-gold w-full px-4 py-2 text-left text-sm transition-colors hover:bg-white/10"
                        >
                          Signup
                        </button>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Toggle */}
          <button className="text-cream relative z-50 md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="bg-cocoa-dark/95 fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 backdrop-blur-xl md:hidden"
            >
              {navLinks.map((link) => (
                <Link key={link.name} to={link.path} className="font-playfair text-cream hover:text-gold text-2xl transition-colors">
                  {link.name}
                </Link>
              ))}
              <div className="text-cream mt-8 flex gap-8">
                <button>
                  <Search size={24} />
                </button>
                <Link to="/cart">
                  <ShoppingCart size={24} />
                </Link>
                {isLoggedIn ? (
                  <button onClick={handleLogout} disabled={isLoading}>
                    {isLoading ? (
                      <svg className="h-6 w-6 animate-spin text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                    ) : (
                      <LogOut size={24} />
                    )}
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      handleOpenAuth("login");
                    }}
                  >
                    <User size={24} />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;
