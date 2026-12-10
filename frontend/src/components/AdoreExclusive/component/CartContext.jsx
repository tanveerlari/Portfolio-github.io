import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem("linencasa_cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [toastMessage, setToastMessage] = useState(""); // naya — toast text

  useEffect(() => {
    localStorage.setItem("linencasa_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // jab bhi toastMessage set ho, 2.5 second baad khud khaali kar do
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(""), 2500);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });

    setToastMessage(`${product.name} added to cart ✅`); // naya
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQty = (id, qty) => {
    if (qty < 1) return;
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty } : item))
    );
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQty,
    cartCount,
    cartTotal,
    toastMessage, // naya — export kiya taaki Toast component use kar sake
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}