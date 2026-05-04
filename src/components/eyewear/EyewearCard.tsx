'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useCart, CartItem } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";

import { Product } from '@/lib/productService';

const EyewearCard = ({ product, index }: { product: Product, index: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [added, setAdded] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const productId = product.id || product._id || `${product.brand}-${product.name}`;
  const productImage = product.image ? (product.image.startsWith('http') || product.image.startsWith('/') ? product.image : `/assets/img/gallery/${product.image}`) : '/assets/img/gallery/glasses-aviator.png';

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleBuyNow = () => {
    const cartItem: CartItem = {
      id: productId,
      image: productImage,
      brand: product.brand,
      price: product.price.toString(),
      originalPrice: (product.price * 1.2).toFixed(0), // Mocking original price if missing
      discount: '20', // Mocking discount
      quantity: 1
    };
    addToCart(cartItem);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleWishlist = () => {
    toggleWishlist({
      id: productId,
      ...product,
      price: product.price.toString(),
      originalPrice: (product.price * 1.2).toFixed(0),
      discount: '20',
      image: productImage
    });
  };

  const isFavorite = isInWishlist(productId);

  return (
    <div
      ref={cardRef}
      className={`eyewear-card-wrapper ${isVisible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
      data-product-id={productId}
    >
      <div className="card eyewear-card h-100 border-0">
        <div className="eyewear-img-container">
          <img className="card-img-top" src={productImage} alt={product.brand} />
        </div>
        <div className="card-body pb-0">
          <p className="product-brand">{product.brand}</p>
          <div className="price-section">
            <span className="current-price">{`₹${product.price}`}</span>
            <span className="original-price">{`₹${(product.price * 1.2).toFixed(0)}`}</span>
          </div>
          <p className="discount-badge">20% OFF</p>
        </div>
        <div className="card-footer eyewear-card-footer bg-transparent border-0 pt-0 pb-4 px-3">
          <div className="d-flex align-items-center gap-2">
            <button 
              className={`btn flex-grow-1 buy-now-btn ${added ? 'btn-success' : 'btn-dark'}`}
              onClick={handleBuyNow}
              style={added ? { backgroundColor: '#28a745', borderColor: '#28a745' } : {}}
            >
              {added ? 'ADDED TO CART' : 'BUY NOW'}
            </button>
            <button 
              className={`btn btn-fav ${isFavorite ? 'active' : ''}`}
              onClick={handleWishlist}
              style={isFavorite ? { color: '#EB6453' } : {}}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill={isFavorite ? "#EB6453" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-heart">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EyewearCard;
