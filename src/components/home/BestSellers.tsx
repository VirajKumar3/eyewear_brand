import React from 'react';

const testimonials = [
  {
    image: 'handbag.png',
    title: 'Marie Claire Handbag',
    prevPrice: '$399',
    price: '$365',
  },
  {
    image: 'earrings.png',
    title: 'Red Gem Earrings',
    prevPrice: '$489',
    price: '$466',
  },
  {
    image: 'lathered-wristwatch.png',
    title: 'Black Leathered Wristwatch',
    prevPrice: '$799',
    price: '$745',
  },
  {
    image: 'tie.png',
    title: 'Red-White Stripped Tie',
    prevPrice: '$299',
    price: '$243',
  },
];

const Items = ({ config }: { config: any }) => (
  <div className="col-md-3 mb-3 mb-md-0 h-100">
    <div className="card card-span h-100 text-white">
      <img className="img-fluid h-100" src={`/assets/img/gallery/${config.image}`} alt="..." />
      <div className="card-img-overlay ps-0"></div>
      <div className="card-body ps-0 bg-200">
        <h5 className="fw-bold text-1000 text-truncate">{config.title}</h5>
        <div className="fw-bold">
          <span className="text-600 me-2 text-decoration-line-through">{config.prevPrice}</span>
          <span className="text-danger">{config.price}</span>
        </div>
      </div>
      <a className="stretched-link" href="#"></a>
    </div>
  </div>
);

const BestSellers = () => {
  return (
    <section>
      <div className="container">
        <div className="row h-100">
          <div className="col-lg-7 mx-auto text-center mb-6">
            <h5 className="fw-bold fs-3 fs-lg-5 lh-sm mb-3">Best Sellers</h5>
          </div>
          <div className="col-12">
            <div id="carouselBestSellers" className="carousel slide" data-bs-touch="false" data-bs-interval="false">
              <div className="carousel-inner">
                <div className="carousel-item active" data-bs-interval="10000">
                  <div className="row h-100 align-items-center g-2">
                    {testimonials.map((item, idx) => (
                      <Items key={idx} config={item} />
                    ))}
                  </div>
                </div>
                {/* Other slides can be added if needed, original has redundant slides */}
              </div>
              <div className="row">
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselBestSellers" data-bs-slide="prev">
                  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselBestSellers" data-bs-slide="next">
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

export default BestSellers;
