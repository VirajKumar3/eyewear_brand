import React from 'react';
import Link from 'next/link';
import EyewearCard, { Product } from './EyewearCard';

const EyewearGrid = ({ title, products }: { title: string, products: Product[] }) => {
  return (
    <section className="eyewear-section">
      <div className="container">
        <div className="eyewear-header">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><Link href="/">Home</Link></li>
              <li className="breadcrumb-item active" aria-current="page">{title}</li>
            </ol>
          </nav>
          <h2 className="eyewear-title">{title}</h2>
        </div>

        <div className="eyewear-grid" data-category={title.toLowerCase().replace(/\s/g, '')}>
          {products.map((product, index) => (
            <EyewearCard key={index} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EyewearGrid;
