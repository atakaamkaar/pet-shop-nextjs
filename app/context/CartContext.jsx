"use client";

import { createContext, useContext, useState } from "react";

// 1️⃣ Create the context
const CartContext = createContext();

// 2️⃣ Create provider component
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Add item to cart
  const addToCart = (product, quantity = 1) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        // If already exists, update quantity
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      // Otherwise, add new item
      return [...prev, { ...product, quantity }];
    });
  };

  // Remove item by id
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Update quantity manually
  const updateQuantity = (id, newQty) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: newQty } : item
      )
    );
  };

  // Clear entire cart
  const clearCart = () => setCartItems([]);

  // Count total items (for the header badge)
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Total cost (for the cart page)
  const totalCost = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalCost,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// 3️⃣ Custom hook for using the context
export const useCart = () => useContext(CartContext);
