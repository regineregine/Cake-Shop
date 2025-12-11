import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, X, CreditCard, Wallet, Smartphone, CheckCircle } from "lucide-react";
import { pageTransition } from "../components/motion/variants";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, getCartCount, clearCart } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1); // 1: Info, 2: Payment, 3: Success
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    paymentMethod: "cash",
  });

  const handleRemoveItem = (item) => {
    removeFromCart(item.id);
    toast.success(`${item.name} removed from cart`);
  };

  const handleUpdateQuantity = (item, newQuantity) => {
    updateQuantity(item.id, newQuantity);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckoutClick = () => {
    setShowCheckout(true);
    setCheckoutStep(1);
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (checkoutStep === 1) {
      // Validate shipping info
      if (!formData.name || !formData.email || !formData.phone || !formData.address || !formData.city) {
        toast.error("Please fill in all required fields");
        return;
      }
      setCheckoutStep(2);
    } else if (checkoutStep === 2) {
      // Process payment (mock)
      toast.loading("Processing payment...", { duration: 1500 });
      setTimeout(() => {
        setCheckoutStep(3);
        toast.success("Order placed successfully!");
      }, 1500);
    }
  };

  const handleFinishOrder = () => {
    clearCart();
    setShowCheckout(false);
    setCheckoutStep(1);
    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      zipCode: "",
      paymentMethod: "cash",
    });
  };

  const subtotal = getCartTotal();
  const shipping = cartItems.length > 0 ? 50.0 : 0;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <motion.div
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageTransition}
        className="flex min-h-[60vh] flex-col items-center justify-center pt-20 text-center"
      >
        <div className="bg-cocoa-dark mb-6 rounded-full p-8">
          <ShoppingBag size={64} className="text-gold" />
        </div>
        <h2 className="font-playfair text-cream mb-4 text-3xl font-bold">Your Cart is Empty</h2>
        <p className="text-neutral-gray mb-8">Looks like you haven't added any sweet treats yet.</p>
        <Link to="/products">
          <button className="bg-gold hover:bg-gold-light text-cocoa-dark rounded-full px-8 py-3 font-bold shadow-lg transition-all hover:scale-105">
            Start Shopping
          </button>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition} className="pt-24 pb-20">
      <div className="container mx-auto px-6">
        <h1 className="font-playfair text-cream mb-12 text-center text-4xl font-bold md:text-5xl">
          Your <span className="text-gold">Cart</span>
        </h1>

        <div className="grid gap-12 lg:grid-cols-3">
          {/* Cart Items List */}
          <div className="space-y-6 lg:col-span-2">
            {cartItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-cocoa-dark flex flex-col items-center gap-6 rounded-2xl p-6 shadow-lg sm:flex-row"
              >
                {/* Product Image */}
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl sm:h-32 sm:w-32">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </div>

                {/* Product Details */}
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="font-playfair text-cream text-xl font-bold">{item.name}</h3>
                  <p className="text-neutral-gray text-sm">{item.size}</p>
                  <p className="text-gold mt-2 text-lg font-bold">₱{item.price.toFixed(2)}</p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center rounded-full border border-white/10 bg-black/20 px-2 py-1">
                    <button onClick={() => handleUpdateQuantity(item, item.quantity - 1)} className="text-cream hover:text-gold p-2 transition-colors">
                      <Minus size={16} />
                    </button>
                    <span className="text-cream w-8 text-center font-bold">{item.quantity}</span>
                    <button onClick={() => handleUpdateQuantity(item, item.quantity + 1)} className="text-cream hover:text-gold p-2 transition-colors">
                      <Plus size={16} />
                    </button>
                  </div>

                  <button
                    onClick={() => handleRemoveItem(item)}
                    className="text-neutral-gray p-2 transition-colors hover:text-red-500"
                    aria-label="Remove item"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-cocoa-dark sticky top-24 rounded-2xl p-8 shadow-lg">
              <h3 className="font-playfair text-cream mb-6 text-2xl font-bold">Order Summary</h3>

              <div className="space-y-4 border-b border-white/10 pb-6">
                <div className="text-neutral-gray flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-cream font-bold">₱{subtotal.toFixed(2)}</span>
                </div>
                <div className="text-neutral-gray flex justify-between">
                  <span>Shipping</span>
                  <span className="text-cream font-bold">₱{shipping.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-6 mb-8 flex justify-between">
                <span className="font-playfair text-cream text-xl font-bold">Total</span>
                <span className="text-gold text-2xl font-bold">₱{total.toFixed(2)}</span>
              </div>

              <button
                onClick={handleCheckoutClick}
                className="bg-gold hover:bg-gold-light text-cocoa-dark flex w-full items-center justify-center gap-2 rounded-lg py-4 font-bold shadow-lg transition-all hover:scale-[1.02]"
              >
                Proceed to Checkout <ArrowRight size={20} />
              </button>

              <p className="text-neutral-gray mt-6 text-center text-xs">Secure Checkout - 100% Satisfaction Guaranteed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      <AnimatePresence>
        {showCheckout && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => checkoutStep !== 3 && setShowCheckout(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-cocoa-dark border-gold/20 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border shadow-2xl"
            >
              {/* Success Step */}
              {checkoutStep === 3 ? (
                <div className="p-8 text-center">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", duration: 0.5 }} className="mb-6 flex justify-center">
                    <div className="bg-gold/20 rounded-full p-6">
                      <CheckCircle size={64} className="text-gold" />
                    </div>
                  </motion.div>
                  <h2 className="font-playfair text-cream mb-4 text-3xl font-bold">Order Placed Successfully!</h2>
                  <p className="text-neutral-gray mb-2">Thank you for your order, {formData.name}!</p>
                  <p className="text-neutral-gray mb-8">
                    We've sent a confirmation email to <span className="text-gold">{formData.email}</span>
                  </p>
                  <div className="mb-8 rounded-xl border border-white/10 bg-black/20 p-6">
                    <h3 className="font-playfair text-cream mb-4 text-xl font-bold">Order Summary</h3>
                    <div className="text-neutral-gray space-y-2 text-left">
                      <div className="flex justify-between">
                        <span>Items ({cartItems.length})</span>
                        <span className="text-cream">₱{subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Shipping</span>
                        <span className="text-cream">₱{shipping.toFixed(2)}</span>
                      </div>
                      <div className="mt-2 flex justify-between border-t border-white/10 pt-2">
                        <span className="text-cream font-bold">Total</span>
                        <span className="text-gold text-xl font-bold">₱{total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={handleFinishOrder}
                    className="bg-gold hover:bg-gold-light text-cocoa-dark w-full rounded-lg py-4 font-bold transition-all hover:scale-[1.02]"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <>
                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-white/10 p-6">
                    <div>
                      <h2 className="font-playfair text-cream text-2xl font-bold">Checkout</h2>
                      <p className="text-neutral-gray text-sm">
                        Step {checkoutStep} of 2 - {checkoutStep === 1 ? "Shipping Information" : "Payment Method"}
                      </p>
                    </div>
                    <button onClick={() => setShowCheckout(false)} className="text-cream hover:text-gold transition-colors">
                      <X size={24} />
                    </button>
                  </div>

                  {/* Progress Bar */}
                  <div className="px-6 pt-4">
                    <div className="flex gap-2">
                      <div className={`h-1 flex-1 rounded-full ${checkoutStep >= 1 ? "bg-gold" : "bg-white/10"}`}></div>
                      <div className={`h-1 flex-1 rounded-full ${checkoutStep >= 2 ? "bg-gold" : "bg-white/10"}`}></div>
                    </div>
                  </div>

                  <form onSubmit={handleNextStep} className="p-6">
                    {/* Step 1: Shipping Information */}
                    {checkoutStep === 1 && (
                      <div className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-2">
                          <div>
                            <label className="text-cream mb-2 block text-sm font-semibold">Full Name *</label>
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              placeholder="John Doe"
                              className="text-cream placeholder-neutral-gray focus:border-gold w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition-all focus:bg-white/10 focus:outline-none"
                              required
                            />
                          </div>
                          <div>
                            <label className="text-cream mb-2 block text-sm font-semibold">Email *</label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              placeholder="john@example.com"
                              className="text-cream placeholder-neutral-gray focus:border-gold w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition-all focus:bg-white/10 focus:outline-none"
                              required
                            />
                          </div>
                        </div>
                        <div>
                          <label className="text-cream mb-2 block text-sm font-semibold">Phone Number *</label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+63 912 345 6789"
                            className="text-cream placeholder-neutral-gray focus:border-gold w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition-all focus:bg-white/10 focus:outline-none"
                            required
                          />
                        </div>
                        <div>
                          <label className="text-cream mb-2 block text-sm font-semibold">Address *</label>
                          <input
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleInputChange}
                            placeholder="123 Main Street, Building 5"
                            className="text-cream placeholder-neutral-gray focus:border-gold w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition-all focus:bg-white/10 focus:outline-none"
                            required
                          />
                        </div>
                        <div className="grid gap-4 md:grid-cols-2">
                          <div>
                            <label className="text-cream mb-2 block text-sm font-semibold">City *</label>
                            <input
                              type="text"
                              name="city"
                              value={formData.city}
                              onChange={handleInputChange}
                              placeholder="Manila"
                              className="text-cream placeholder-neutral-gray focus:border-gold w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition-all focus:bg-white/10 focus:outline-none"
                              required
                            />
                          </div>
                          <div>
                            <label className="text-cream mb-2 block text-sm font-semibold">Zip Code</label>
                            <input
                              type="text"
                              name="zipCode"
                              value={formData.zipCode}
                              onChange={handleInputChange}
                              placeholder="1000"
                              className="text-cream placeholder-neutral-gray focus:border-gold w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition-all focus:bg-white/10 focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 2: Payment Method */}
                    {checkoutStep === 2 && (
                      <div className="space-y-4">
                        <h3 className="font-playfair text-cream mb-4 text-xl font-bold">Select Payment Method</h3>
                        <div className="space-y-3">
                          {/* Cash on Delivery */}
                          <label
                            className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 p-4 transition-all ${
                              formData.paymentMethod === "cash" ? "border-gold bg-gold/10" : "border-white/10 bg-white/5 hover:border-white/20"
                            }`}
                          >
                            <input
                              type="radio"
                              name="paymentMethod"
                              value="cash"
                              checked={formData.paymentMethod === "cash"}
                              onChange={handleInputChange}
                              className="h-5 w-5"
                            />
                            <Wallet size={24} className="text-gold" />
                            <div className="flex-1">
                              <p className="text-cream font-bold">Cash on Delivery</p>
                              <p className="text-neutral-gray text-sm">Pay when you receive your order</p>
                            </div>
                          </label>

                          {/* Credit/Debit Card */}
                          <label
                            className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 p-4 transition-all ${
                              formData.paymentMethod === "card" ? "border-gold bg-gold/10" : "border-white/10 bg-white/5 hover:border-white/20"
                            }`}
                          >
                            <input
                              type="radio"
                              name="paymentMethod"
                              value="card"
                              checked={formData.paymentMethod === "card"}
                              onChange={handleInputChange}
                              className="h-5 w-5"
                            />
                            <CreditCard size={24} className="text-gold" />
                            <div className="flex-1">
                              <p className="text-cream font-bold">Credit/Debit Card</p>
                              <p className="text-neutral-gray text-sm">Visa, Mastercard, Amex</p>
                            </div>
                          </label>

                          {/* GCash/PayMaya */}
                          <label
                            className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 p-4 transition-all ${
                              formData.paymentMethod === "ewallet" ? "border-gold bg-gold/10" : "border-white/10 bg-white/5 hover:border-white/20"
                            }`}
                          >
                            <input
                              type="radio"
                              name="paymentMethod"
                              value="ewallet"
                              checked={formData.paymentMethod === "ewallet"}
                              onChange={handleInputChange}
                              className="h-5 w-5"
                            />
                            <Smartphone size={24} className="text-gold" />
                            <div className="flex-1">
                              <p className="text-cream font-bold">E-Wallet</p>
                              <p className="text-neutral-gray text-sm">GCash, PayMaya, GrabPay</p>
                            </div>
                          </label>
                        </div>

                        {/* Order Summary in Payment Step */}
                        <div className="mt-6 rounded-xl border border-white/10 bg-black/20 p-4">
                          <h4 className="text-cream mb-3 font-bold">Order Summary</h4>
                          <div className="text-neutral-gray space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Subtotal</span>
                              <span className="text-cream">₱{subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Shipping</span>
                              <span className="text-cream">₱{shipping.toFixed(2)}</span>
                            </div>
                            <div className="mt-2 flex justify-between border-t border-white/10 pt-2">
                              <span className="text-cream font-bold">Total</span>
                              <span className="text-gold text-lg font-bold">₱{total.toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="mt-6 flex gap-3">
                      {checkoutStep > 1 && (
                        <button
                          type="button"
                          onClick={() => setCheckoutStep(checkoutStep - 1)}
                          className="text-cream flex-1 rounded-lg border border-white/20 py-3 font-bold transition-all hover:bg-white/5"
                        >
                          Back
                        </button>
                      )}
                      <button
                        type="submit"
                        className="bg-gold hover:bg-gold-light text-cocoa-dark flex flex-1 items-center justify-center gap-2 rounded-lg py-3 font-bold transition-all hover:scale-[1.02]"
                      >
                        {checkoutStep === 1 ? "Continue to Payment" : "Place Order"} <ArrowRight size={20} />
                      </button>
                    </div>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Cart;
