import React from 'react';
import Section from '../../components/core/Section';
import Link from 'next/link';

const CategoryCard = ({ image, title }: { image: string, title: string }) => (
  <div className="col-md-4 mb-4">
    <div className="card card-span h-100 shadow-sm border-0 rounded-0 overflow-hidden">
      <img className="card-img h-100" src={`/assets/img/gallery/${image}`} style={{ objectFit: 'cover', minHeight: '400px' }} alt={title} />
      <div className="card-img-overlay d-flex flex-column justify-content-end p-4" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 50%)' }}>
        <h4 className="text-white fw-bold mb-0">{title}</h4>
      </div>
      <Link className="stretched-link" href="#!"></Link>
    </div>
  </div>
);

const PromoCard = ({ image, title, subtitle, colClass }: { image: string, title: string, subtitle: string, colClass: string }) => (
  <div className={`${colClass} mb-4`}>
    <div className="card card-span h-100 shadow-none border-0 rounded-0 overflow-hidden bg-transparent">
      <img className="card-img-top rounded-0" src={`/assets/img/gallery/${image}`} style={{ objectFit: 'cover', minHeight: '280px' }} alt={title} />
      <div className="card-body ps-0 pt-3">
        <h5 className="text-secondary fw-medium mb-1">{subtitle}</h5>
        <h2 className="text-dark fw-bold fs-1 fs-lg-2">{title}</h2>
      </div>
      <Link className="stretched-link" href="#!"></Link>
    </div>
  </div>
);

const BestDeals = () => {
  return (
    <Section className="py-8">
      <div className="row justify-content-center">
        <div className="col-lg-8 text-center mb-6">
          <h2 className="fw-bold display-4">What Are You Looking For?</h2>
        </div>
      </div>
      <div className="row">
        <CategoryCard image="eyeglasses-cat.png" title="Eyeglasses" />
        <CategoryCard image="sunglasses-cat.png" title="Sunglasses" />
        <CategoryCard image="contacts-cat.png" title="Contact Lens" />
      </div>

      <div className="row justify-content-center mt-8 mb-5">
        <div className="col-lg-10 text-center">
          <h2 className="fw-bold display-5">Always In Style With Our Best Picks</h2>
        </div>
      </div>

      <div className="row g-4">
        <PromoCard image="promo-rimless.png" title="Rimless" subtitle="Timeless" colClass="col-md-4" />
        <PromoCard image="promo-transparence.png" title="Transparence" subtitle="Slay with" colClass="col-md-4" />
        <PromoCard image="promo-titanium.png" title="Tales" subtitle="Titanium" colClass="col-md-4" />
      </div>
      <div className="row g-4">
        <PromoCard image="promo-spring-new.png" title="Spring" subtitle="Shades of" colClass="col-md-6" />
        <PromoCard image="promo-dreams.png" title="Dreams" subtitle="Big on" colClass="col-md-6" />
      </div>
    </Section>
  );
};

export default BestDeals;
