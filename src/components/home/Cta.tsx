import React from 'react';
import Background from '../core/Background';

const cta = [
  { place: 'London' },
  { place: 'Bristol' },
  { place: 'Birmingham' },
];

const CtaItem = ({ config }: { config: any }) => (
  <div className="col-12">
    <div className="text-light text-center py-2">
      <h5 className="display-4 fw-normal text-400 mb-4">visit our Outlets in</h5>
      <h1 className="display-1 text-white fw-normal mb-8">{config.place}</h1>
      <a className="btn btn-lg text-light fs-1" href="#!" role="button">
        See Addresses
        <svg className="bi bi-arrow-right-short" xmlns="http://www.w3.org/2000/svg" width="23" height="23" fill="currentColor" viewBox="0 0 16 16">
          <path fillRule="evenodd" d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8z" />
        </svg>
      </a>
    </div>
  </div>
);

const Cta = () => {
  return (
    <section className="py-11">
      <Background 
        image="/assets/img/gallery/cta.png" 
        style={{ backgroundPosition: 'center', backgroundSize: 'cover' }} 
        className="overlay overlay-0" 
      />
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div id="carouseCta" className="carousel slide carousel-fade" data-bs-ride="carousel">
              <div className="carousel-inner">
                {cta.map((item, idx) => (
                  <div key={idx} className={`carousel-item ${idx === 0 ? 'active' : ''}`} data-bs-interval={idx === 0 ? '10000' : (idx === 1 ? '5000' : '3000')}>
                    <div className="row h-100 align-items-center g-2">
                      <CtaItem config={item} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="row">
                <button className="carousel-control-prev" type="button" data-bs-target="#carouseCta" data-bs-slide="prev">
                  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouseCta" data-bs-slide="next">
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

export default Cta;
