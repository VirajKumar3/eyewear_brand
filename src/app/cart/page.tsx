'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/home/Footer";
import { useCart } from "@/hooks/useCart";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  const subtotal = cart.reduce((acc, item) => {
    const priceNum = parseInt(item.price.replace(/,/g, ''), 10);
    return acc + priceNum * item.quantity;
  }, 0);

  return (
    <>
      <Navbar />
      <section className="cart-section eyewear-section pt-8">
        <div className="container">
          <div className="eyewear-header">
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb">
                <li className="breadcrumb-item"><Link href="/">Home</Link></li>
                <li className="breadcrumb-item active" aria-current="page">Shopping Cart</li>
              </ol>
            </nav>
            <h2 className="eyewear-title">Your Cart</h2>
          </div>
          
          <div className="row">
            <div className="col-lg-8">
              {cart.length === 0 ? (
                <div id="empty-cart-msg" className="text-center py-5">
                  <p className="text-muted fs-1">Your cart is empty.</p>
                  <Link className="btn btn-dark rounded-pill mt-3 px-4" href="/eyeglasses">SHOP NOW</Link>
                </div>
              ) : (
                <div id="cart-items-container" className="mb-4">
                  {cart.map((item) => (
                    <div key={item.id} className="card border-0 shadow-sm rounded-3 p-3 mb-3 cart-item">
                      <div className="row align-items-center">
                        <div className="col-md-2">
                          <img src={`/assets/img/gallery/${item.image}`} alt={item.brand} className="img-fluid rounded" />
                        </div>
                        <div className="col-md-4">
                          <h6 className="fw-bold mb-1">{item.brand}</h6>
                          <p className="text-muted small mb-0">Premium Eyewear</p>
                        </div>
                        <div className="col-md-3">
                          <div className="d-flex align-items-center gap-2">
                            <button 
                              className="btn btn-sm btn-outline-dark rounded-circle" 
                              onClick={() => updateQuantity(item.id, -1)}
                              style={{ width: '28px', height: '28px', padding: 0 }}
                            >-</button>
                            <span className="fw-bold">{item.quantity}</span>
                            <button 
                              className="btn btn-sm btn-outline-dark rounded-circle" 
                              onClick={() => updateQuantity(item.id, 1)}
                              style={{ width: '28px', height: '28px', padding: 0 }}
                            >+</button>
                          </div>
                        </div>
                        <div className="col-md-2 text-end">
                          <p className="fw-bold mb-0">₹{item.price}</p>
                        </div>
                        <div className="col-md-1 text-end">
                          <button className="btn btn-link text-danger p-0" onClick={() => removeFromCart(item.id)}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-trash-2">
                              <polyline points="3 6 5 6 21 6"></polyline>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                              <line x1="10" y1="11" x2="10" y2="17"></line>
                              <line x1="14" y1="11" x2="14" y2="17"></line>
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {cart.length > 0 && (
              <div className="col-lg-4">
                <div className="card border-0 shadow-sm rounded-3 p-4" id="cart-summary">
                  <h5 className="fw-bold mb-4">Order Summary</h5>
                  <div className="d-flex.justify-content-between.mb-2">
                    <span className="text-muted">Subtotal</span>
                    <span className="ms-auto">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="d-flex.justify-content-between.mb-2">
                    <span className="text-muted">Shipping</span>
                    <span className="ms-auto text-success">FREE</span>
                  </div>
                  <hr />
                  <div className="d-flex.justify-content-between.mb-4">
                    <span className="fw-bold fs-1">Total</span>
                    <span className="ms-auto fw-bold fs-1">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <button className="btn btn-dark w-100 rounded-pill py-3 fw-bold">CHECKOUT</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
