'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/home/Footer";
import EyewearCard from "@/components/eyewear/EyewearCard";
import { useWishlist } from "@/hooks/useWishlist";

export default function WishlistPage() {
  const { wishlist } = useWishlist();

  return (
    <>
      <Navbar />
      <section className="wishlist-section eyewear-section pt-8">
        <div className="container">
          <div className="eyewear-header">
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb">
                <li className="breadcrumb-item"><Link href="/">Home</Link></li>
                <li className="breadcrumb-item active" aria-current="page">Wishlist</li>
              </ol>
            </nav>
            <h2 className="eyewear-title">My Wishlist</h2>
          </div>
          
          {wishlist.length === 0 ? (
            <div id="empty-wishlist-msg" className="text-center py-5">
              <p className="text-muted fs-1">Your wishlist is empty.</p>
              <Link className="btn btn-dark rounded-pill mt-3 px-4" href="/eyeglasses">SHOP NOW</Link>
            </div>
          ) : (
            <div id="wishlist-container" className="eyewear-grid">
              {wishlist.map((item, index) => (
                <EyewearCard key={item.id} product={item} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}
