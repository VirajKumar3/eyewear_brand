'use client';

import React from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/home/Footer";
import EyewearGrid from "@/components/eyewear/EyewearGrid";

import { getProducts, Product } from '@/lib/productService';

export default function WomenPage() {
  const [products, setProducts] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const load = async () => {
      try {
        const all = await getProducts();
        setProducts(all.filter(p => p.gender.toLowerCase() === 'female'));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <>
      <Navbar />
      <div className="pt-8 min-vh-100">
        {loading ? (
          <div className="container py-5 text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <EyewearGrid title="Women Eyewear" products={products} />
        )}
      </div>
      <Footer />
    </>
  );
}
