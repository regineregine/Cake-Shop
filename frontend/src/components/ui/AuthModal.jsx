import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Eye, EyeOff } from "lucide-react";
import { login, register } from "../../services/authService";
import toast from "react-hot-toast";

const AuthModal = ({ isOpen, onClose, initialMode = "login" }) => {
  const [mode, setMode] = useState(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    address: "",
    email: "",
    phone_number: "",
    password: "",
    password_confirmation: "",
  });
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setMode(initialMode);
    setShowPassword(false);
    setShowConfirmPassword(false);
    setError(null);
    setFormData({
      first_name: "",
      last_name: "",
      address: "",
      email: "",
      phone_number: "",
      password: "",
      password_confirmation: "",
    });
  }, [initialMode, isOpen]);

  if (!isOpen) return null;

  const toggleMode = () => {
    setMode(mode === "login" ? "signup" : "login");
    setShowPassword(false);
    setShowConfirmPassword(false);
    setError(null);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    if (mode === "signup" && formData.password !== formData.password_confirmation) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    try {
      let data;
      if (mode === "login") {
        data = await login({ email: formData.email, password: formData.password });
        toast.success("Welcome back! Successfully logged in.");
      } else {
        const { password_confirmation, ...signupData } = formData;
        data = await register(signupData);
        toast.success("Account created successfully! Welcome!");
      }

      localStorage.setItem("token", data.access_token);
      onClose();
      setTimeout(() => window.location.reload(), 1000);
    } catch (err) {
      console.error("Auth error:", err);
      const errorMessage = err.response?.data?.message || "Authentication failed";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-cocoa-dark border-gold/20 relative w-full max-w-md overflow-hidden rounded-2xl border shadow-2xl"
          >
            {/* Close Button */}
            <button onClick={onClose} className="text-cream/60 hover:text-gold absolute top-4 right-4 transition-colors">
              <X size={24} />
            </button>

            <div className="p-8">
              <h2 className="font-playfair text-cream mb-2 text-center text-3xl font-bold">{mode === "login" ? "Welcome Back" : "Create Account"}</h2>
              <p className="text-neutral-gray mb-8 text-center text-sm">
                {mode === "login" ? "Enter your details to access your account" : "Join us to start your sweet journey"}
              </p>

              {error && <p className="mb-4 text-center text-red-500">{error}</p>}

              <form className="space-y-4" onSubmit={handleSubmit}>
                {mode === "signup" && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-cream text-xs font-bold tracking-wider uppercase">First Name</label>
                        <input
                          type="text"
                          name="first_name"
                          value={formData.first_name}
                          onChange={handleChange}
                          className="text-cream focus:border-gold w-full rounded-lg border border-white/10 bg-black/20 px-4 py-3 transition-colors outline-none"
                          placeholder="John"
                          required
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-cream text-xs font-bold tracking-wider uppercase">Last Name</label>
                        <input
                          type="text"
                          name="last_name"
                          value={formData.last_name}
                          onChange={handleChange}
                          className="text-cream focus:border-gold w-full rounded-lg border border-white/10 bg-black/20 px-4 py-3 transition-colors outline-none"
                          placeholder="Doe"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-cream text-xs font-bold tracking-wider uppercase">Address</label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        className="text-cream focus:border-gold w-full rounded-lg border border-white/10 bg-black/20 px-4 py-3 transition-colors outline-none"
                        placeholder="123 Sweet Street"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-cream text-xs font-bold tracking-wider uppercase">Phone Number</label>
                      <input
                        type="tel"
                        name="phone_number"
                        value={formData.phone_number}
                        onChange={handleChange}
                        className="text-cream focus:border-gold w-full rounded-lg border border-white/10 bg-black/20 px-4 py-3 transition-colors outline-none"
                        placeholder="+1 234 567 8900"
                        required
                      />
                    </div>
                  </>
                )}

                <div className="space-y-1">
                  <label className="text-cream text-xs font-bold tracking-wider uppercase">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="text-cream focus:border-gold w-full rounded-lg border border-white/10 bg-black/20 px-4 py-3 transition-colors outline-none"
                    placeholder="hello@example.com"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-cream text-xs font-bold tracking-wider uppercase">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="text-cream focus:border-gold w-full rounded-lg border border-white/10 bg-black/20 px-4 py-3 transition-colors outline-none"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-neutral-gray hover:text-gold absolute top-1/2 right-3 -translate-y-1/2 transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {mode === "signup" && (
                  <div className="space-y-1">
                    <label className="text-cream text-xs font-bold tracking-wider uppercase">Retype Password</label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        name="password_confirmation"
                        value={formData.password_confirmation}
                        onChange={handleChange}
                        className="text-cream focus:border-gold w-full rounded-lg border border-white/10 bg-black/20 px-4 py-3 transition-colors outline-none"
                        placeholder="••••••••"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="text-neutral-gray hover:text-gold absolute top-1/2 right-3 -translate-y-1/2 transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-gold hover:bg-gold-light text-cocoa-dark mt-4 flex w-full items-center justify-center rounded-lg py-3 font-bold shadow-lg transition-all hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isLoading ? (
                    <svg className="text-cocoa-dark h-5 w-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                  ) : mode === "login" ? (
                    "Login"
                  ) : (
                    "Create Account"
                  )}
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-neutral-gray text-sm">
                  {mode === "login" ? "Don't have an account? " : "Already have an account? "}
                  <button onClick={toggleMode} className="text-gold font-bold hover:underline">
                    {mode === "login" ? "Create one" : "Login"}
                  </button>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;
