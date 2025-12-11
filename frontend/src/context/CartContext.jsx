import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

// Helper function to get user-specific storage key
const getStorageKey = (baseKey) => {
  const token = localStorage.getItem("token");
  if (token) {
    // Extract user ID from token (assuming JWT format)
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      const userId = payload.id || payload.user_id || payload.sub;
      return `${baseKey}_${userId}`;
    } catch (e) {
      // If token parsing fails, use token hash as identifier
      return `${baseKey}_${token.substring(0, 10)}`;
    }
  }
  // For guests, use a guest key (will be cleared on login)
  return `${baseKey}_guest`;
};

// Helper function to load user-specific data
const loadUserData = (baseKey) => {
  const storageKey = getStorageKey(baseKey);
  const data = localStorage.getItem(storageKey);
  return data ? JSON.parse(data) : baseKey === "cart" ? [] : [];
};

// Helper function to save user-specific data
const saveUserData = (baseKey, data) => {
  const storageKey = getStorageKey(baseKey);
  localStorage.setItem(storageKey, JSON.stringify(data));
};

// Helper function to clear user data on logout
export const clearUserData = () => {
  const token = localStorage.getItem("token");
  if (token) {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      const userId = payload.id || payload.user_id || payload.sub;
      localStorage.removeItem(`cart_${userId}`);
      localStorage.removeItem(`favorites_${userId}`);
    } catch (e) {
      const tokenHash = token.substring(0, 10);
      localStorage.removeItem(`cart_${tokenHash}`);
      localStorage.removeItem(`favorites_${tokenHash}`);
    }
  }
  // Also clear guest data
  localStorage.removeItem("cart_guest");
  localStorage.removeItem("favorites_guest");
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => loadUserData("cart"));
  const [favorites, setFavorites] = useState(() => loadUserData("favorites"));
  const [currentUser, setCurrentUser] = useState(localStorage.getItem("token"));

  // Monitor authentication changes
  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("token");
      if (token !== currentUser) {
        // User logged in or out - reload data
        setCurrentUser(token);
        setCartItems(loadUserData("cart"));
        setFavorites(loadUserData("favorites"));
      }
    };

    // Check on mount and when storage changes
    checkAuth();
    window.addEventListener("storage", checkAuth);

    // Custom event for same-tab logout
    const handleLogout = () => {
      setCurrentUser(null);
      setCartItems([]);
      setFavorites([]);
    };
    window.addEventListener("user-logout", handleLogout);

    return () => {
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener("user-logout", handleLogout);
    };
  }, [currentUser]);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    saveUserData("cart", cartItems);
  }, [cartItems]);

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    saveUserData("favorites", favorites);
  }, [favorites]);

  // Add item to cart
  const addToCart = (product, quantity = 1) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item));
      }
      return [...prev, { ...product, quantity }];
    });
  };

  // Remove item from cart
  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  // Update item quantity
  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prev) => prev.map((item) => (item.id === productId ? { ...item, quantity } : item)));
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Toggle favorite
  const toggleFavorite = (productId) => {
    setFavorites((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      return [...prev, productId];
    });
  };

  // Check if item is favorite
  const isFavorite = (productId) => {
    return favorites.includes(productId);
  };

  // Get cart total
  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  // Get cart count
  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  const value = {
    cartItems,
    favorites,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleFavorite,
    isFavorite,
    getCartTotal,
    getCartCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
