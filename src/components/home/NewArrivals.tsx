import React from 'react';
import Link from 'next/link';

const arrivals = [
  {
    image: 'full-body.png',
    title: 'Flat Hill Slingback',
    subTitle: 'Jumper set for Women',
    price: '$175',
  },
  {
    image: 'formal-coat.png',
    title: 'Ocean Blue Ring',
    subTitle: 'Jumper set for Women',
    price: '$175',
  },
  {
    image: 'ocean-blue.png',
    title: 'Brown Leathered Wallet',
    subTitle: 'Jumper set for Women',
    price: '$175',
  },
  {
    image: 'sweater.png',
    title: 'Silverside Wristwatch',
    subTitle: 'Jumper set for Women',
    price: '$175',
  },
];

const NewArrivalsItems = ({ config }: { config: any }) => (
  <div className="col-sm-6 col-md-3 mb-3 mb-md-0 h-100">
    <div className="card card-span h-100 text-white">
      <img className="card-img h-100" src={`/assets/img/gallery/${config.image}`} alt="..." />
      <div className="card-img-overlay bg-dark-gradient d-flex flex-column-reverse">
        <h6 className="text-primary">{config.price}</h6>
        <p className="text-400 fs-1">{config.subTitle}</p>
        <h4 className="text-light">{config.title}</h4>
      </div>
      <Link className="stretched-link" href="#"></Link>
    </div>
  </div>
);

const NewArrivals = () => {
  return (
    <section className="py-0">
      <div className="container">
        <div className="row h-100">
          <div className="col-lg-7 mx-auto text-center mb-6">
            <h5 className="fs-3 fs-lg-5 lh-sm mb-3">Checkout New Arrivals</h5>
          </div>
          <div className="col-12">
            <div className="carousel slide" id="carouselNewArrivals" data-bs-ride="carousel">
              <div className="carousel-inner">
                <div className="carousel-item active" data-bs-interval="10000">
                  <div className="row h-100 align-items-center g-2">
                    {arrivals.map((arrival, index) => (
                      <NewArrivalsItems key={index} config={arrival} />
                    ))}
                  </div>
                </div>
                <div className="carousel-item" data-bs-interval="5000">
                  <div className="row h-100 align-items-center g-2">
                    {arrivals.map((arrival, index) => (
                      <NewArrivalsItems key={index} config={arrival} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="row">
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselNewArrivals" data-bs-slide="prev">
                  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselNewArrivals" data-bs-slide="next">
                  <span className="carousel-control-next-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
