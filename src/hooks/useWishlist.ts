'use client';

import { useState, useEffect } from 'react';

export interface WishlistItem {
  id: string;
  image: string;
  brand: string;
  price: string;
  originalPrice: string;
  discount: string;
}

export const useWishlist = () => {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);

  useEffect(() => {
    const savedWishlist = localStorage.getItem('optix-wishlist');
    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist));
    }
  }, []);

  const toggleWishlist = (product: WishlistItem) => {
    const existingIndex = wishlist.findIndex((item) => item.id === product.id);
    let newWishlist = [...wishlist];
    
    if (existingIndex > -1) {
      newWishlist.splice(existingIndex, 1);
    } else {
      newWishlist.push(product);
    }
    
    setWishlist(newWishlist);
    localStorage.setItem('optix-wishlist', JSON.stringify(newWishlist));
  };

  const isInWishlist = (id: string) => {
    return wishlist.some((item) => item.id === id);
  };

  return { wishlist, toggleWishlist, isInWishlist };
};
