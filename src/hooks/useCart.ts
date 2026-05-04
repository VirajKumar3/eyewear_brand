'use client';

import { useState, useEffect } from 'react';

export interface CartItem {
  id: string;
  image: string;
  brand: string;
  price: string;
  originalPrice: string;
  discount: string;
  quantity: number;
}

export const useCart = () => {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const savedCart = localStorage.getItem('optix-cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  const addToCart = (product: CartItem) => {
    const existingIndex = cart.findIndex((item) => item.id === product.id);
    let newCart = [...cart];
    
    if (existingIndex > -1) {
      newCart[existingIndex].quantity += 1;
    } else {
      newCart.push({ ...product, quantity: 1 });
    }
    
    setCart(newCart);
    localStorage.setItem('optix-cart', JSON.stringify(newCart));
  };

  const removeFromCart = (id: string) => {
    const newCart = cart.filter((item) => item.id !== id);
    setCart(newCart);
    localStorage.setItem('optix-cart', JSON.stringify(newCart));
  };

  const updateQuantity = (id: string, delta: number) => {
    const newCart = cart.map((item) => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return { ...item, quantity: Math.max(1, newQty) };
      }
      return item;
    });
    setCart(newCart);
    localStorage.setItem('optix-cart', JSON.stringify(newCart));
  };

  return { cart, addToCart, removeFromCart, updateQuantity };
};
