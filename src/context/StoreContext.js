
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  getStorage,
  setStorage,
} from "../utils/storage";

const StoreContext = createContext();

// Store Provider
export const StoreProvider = ({ children }) => {

  // Cart State
  const [cart, setCart] = useState(() =>
    getStorage("cart", [])
  );

  // Wishlist State
  const [wishlist, setWishlist] = useState(() =>
    getStorage("wishlist", [])
  );

  // Save Cart
  useEffect(() => {
    setStorage("cart", cart);
  }, [cart]);

  // Save Wishlist
  useEffect(() => {
    setStorage("wishlist", wishlist);
  }, [wishlist]);

  // Add Product to Cart
  const addToCart = (product, quantity = 1) => {
    if (!product || quantity < 1) return;

    setCart((prevCart) => {
      const existing = prevCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item
        );
      }

      return [...prevCart, { ...product, quantity }];
    });
  };

  // Remove Product from Cart
  const removeFromCart = (productId) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== productId)
    );
  };

  // Update Product Quantity
  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return;

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Clear Cart
  const clearCart = () => {
    setCart([]);
  };

  // Toggle Wishlist
  const toggleWishlist = (product) => {
    if (!product) return;

    setWishlist((prevWishlist) => {
      const exists = prevWishlist.some(
        (item) => item.id === product.id
      );

      if (exists) {
        return prevWishlist.filter(
          (item) => item.id !== product.id
        );
      }

      return [...prevWishlist, product];
    });
  };

  // Check Wishlist
  const isWishlisted = (productId) => {
    return wishlist.some(
      (item) => item.id === productId
    );
  };

  // Total Cart Items
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Total Wishlist Items
  const wishlistCount = wishlist.length;

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        cartCount,
        wishlistCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

// Custom Hook
export const useStore = () => {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error(
      "useStore must be used inside StoreProvider"
    );
  }

  return context;
};
