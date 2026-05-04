import React from 'react';
import Section from '../core/Section';
import Background from '../core/Background';
import Link from 'next/link';

const HeroHeader = () => {
  return (
    <>
      <section className="py-11 bg-light-gradient border-bottom border-white border-5 position-relative">
        <Background
          image="/assets/img/gallery/family-hero.png"
          attrs={{ style: { backgroundSize: 'cover', backgroundPosition: 'center center' } }}
          className="overlay"
        />
        <div className="container">
          <div className="row flex-center">
            <div className="col-12 mb-10">
              <div className="d-flex align-items-center flex-column">
                <h1 className="fw-normal">With an outstanding style, only for you</h1>
                <h1 className="fs-4 fs-lg-8 fs-md-6 fw-bold">Exclusively designed for you</h1>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Section
        className="py-0"
        id="header"
        style={{ marginTop: '-23rem' }}
        container="container"
      >
        <div className="row g-0">
          <div className="col-md-4">
            <div className="card card-span h-100 text-white">
              <img className="img-fluid h-100" src="/assets/img/gallery/her-new.png" style={{ objectFit: 'cover' }} alt="..." />
              <div className="card-img-overlay d-flex flex-center">
                <Link className="btn btn-lg btn-light" href="/women">For Her</Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card card-span h-100 text-white">
              <img className="img-fluid h-100" src="/assets/img/gallery/him-new.png" style={{ objectFit: 'cover' }} alt="..." />
              <div className="card-img-overlay d-flex flex-center">
                <Link className="btn btn-lg btn-light" href="/men">For Him</Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card card-span h-100 text-white">
              <img className="img-fluid h-100" src="/assets/img/gallery/kids.png" style={{ objectFit: 'cover' }} alt="..." />
              <div className="card-img-overlay d-flex flex-center">
                <Link className="btn btn-lg btn-light" href="/kids">For Kids</Link>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
};

export default HeroHeader;
