import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('obsidian-cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('obsidian-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, config = null) => {
    setCartItems((prev) => {
      const existing = prev.find(item => item.id === product.id && JSON.stringify(item.config) === JSON.stringify(config));
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && JSON.stringify(item.config) === JSON.stringify(config))
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, config, cartId: `${product.id}-${Date.now()}` }];
    });
  };

  const removeFromCart = (cartId) => {
    setCartItems((prev) => prev.filter(item => item.cartId !== cartId));
  };

  const updateQuantity = (cartId, newQuantity) => {
    setCartItems((prev) => prev.map(item => {
      if (item.cartId === cartId) {
        return { ...item, quantity: Math.max(1, newQuantity) };
      }
      return item;
    }));
  };

  const clearCart = () => setCartItems([]);

  const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider value={{ 
      cart: cartItems, 
      cartItems,
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart,
      totalPrice,
      totalCount
    }}>
      {children}
    </CartContext.Provider>
  );
};
