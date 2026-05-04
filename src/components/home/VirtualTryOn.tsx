import React from 'react';

const VirtualTryOn = () => {
  return (
    <section className="py-0">
      <div className="container-fluid px-0">
        <div className="row g-0">
          <div className="col-md-5 bg-dark text-white p-5 p-lg-10 d-flex flex-column justify-content-center">
            <div style={{ maxWidth: '500px', margin: '0 auto' }}>
              <h6 className="text-primary fw-bold ls-2 mb-3">VIRTUAL EXPERIENCE</h6>
              <h2 className="display-3 fw-bold mb-4 text-white">Virtual Try-On Zone</h2>
              <p className="lead text-400 mb-6">See how any frame looks on your face in real-time. Our advanced AR technology brings the showroom to your home. Try on 500+ styles instantly.</p>
              <div className="d-grid gap-3 d-sm-flex">
                <a className="btn btn-lg btn-primary px-5 rounded-0" href="#!" role="button">Start Try-On</a>
                <a className="btn btn-lg btn-outline-light px-5 rounded-0" href="#!" role="button">How it Works</a>
              </div>
            </div>
          </div>
          <div className="col-md-7">
            <div className="card card-span h-100 border-0 rounded-0">
              <img className="card-img h-100" src="/assets/img/gallery/virtual-try-on.png" style={{ objectFit: 'cover', minHeight: '700px' }} alt="Virtual Try-On" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VirtualTryOn;
