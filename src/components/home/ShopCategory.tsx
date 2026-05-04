import React from 'react';
import Link from 'next/link';

const categories = [
  { image: 'red-tshirt.png', title: 'Red T-Shirt', prevPrice: '$200', price: '$175' },
  { image: 'pink-tshirt.png', title: 'Pink T-Shirt', prevPrice: '$200', price: '$175' },
  { image: 'orange-tshirt.png', title: 'Orange T-Shirt', prevPrice: '$200', price: '$175' },
  { image: 'purple-tshirt.png', title: 'Purple T-Shirt', prevPrice: '$200', price: '$175' },
  { image: 'white-tshirt.png', title: 'White T-Shirt', prevPrice: '$200', price: '$175' },
  { image: 'sky-tshirt.png', title: 'Sky T-Shirt', prevPrice: '$200', price: '$175' },
  { image: 'yellow-tshirt.png', title: 'Yellow T-Shirt', prevPrice: '$200', price: '$175' },
  { image: 'black-tshirt.png', title: 'Black T-Shirt', prevPrice: '$200', price: '$175' },
  // ... more can be added as needed
];

const CategoryItems = ({ config }: { config: any }) => (
  <div className="col-sm-6 col-md-3 mb-3 mb-md-0 h-100">
    <div className="card card-span h-100 text-white">
      <img className="img-fluid h-100" src={`/assets/img/gallery/${config.image}`} alt="..." />
      <div className="card-img-overlay ps-0"></div>
      <div className="card-body ps-0 bg-200">
        <h5 className="fw-bold text-1000 text-truncate">{config.title}</h5>
        <div className="fw-bold">
          <span className="text-600 me-2 text-decoration-line-through">{config.prevPrice}</span>
          <span className="text-primary">{config.price}</span>
        </div>
      </div>
      <Link className="stretched-link" href="#"></Link>
    </div>
  </div>
);

const ShopCategory = () => {
  return (
    <section id="categoryWomen">
      <div className="container">
        <div className="row h-100">
          <div className="col-lg-7 mx-auto text-center mb-6">
            <h5 className="fw-bold fs-3 fs-lg-5 lh-sm mb-3">Shop By Category</h5>
          </div>

          <div className="col-12">
            <nav>
              <div className="nav nav-tabs majestic-tabs mb-4 justify-content-center" id="nav-tab" role="tablist">
                <button className="nav-link active" id="nav-women-tab" data-bs-toggle="tab" data-bs-target="#nav-women" type="button" role="tab" aria-controls="nav-women" aria-selected="true">For Women</button>
                <button className="nav-link" id="nav-men-tab" data-bs-toggle="tab" data-bs-target="#nav-men" type="button" role="tab" aria-controls="nav-men" aria-selected="false">For Men</button>
              </div>
              <div className="tab-content" id="nav-tabContent">
                <div className="tab-pane fade show active" id="nav-women" role="tabpanel" aria-labelledby="nav-women-tab">
                  <ul className="nav nav-pills justify-content-center mb-5" id="pills-tab-women" role="tablist">
                    <li className="nav-item" role="presentation">
                      <button className="nav-link active" id="pills-wtshirt-tab" data-bs-toggle="pill" data-bs-target="#pills-wtshirt" type="button" role="tab" aria-controls="pills-wtshirt" aria-selected="true">T-Shirt</button>
                    </li>
                    <li className="nav-item" role="presentation">
                      <button className="nav-link" id="pills-dresses-tab" data-bs-toggle="pill" data-bs-target="#pills-dresses" type="button" role="tab" aria-controls="pills-dresses" aria-selected="false">Shirt</button>
                    </li>
                    {/* ... other tabs ... */}
                  </ul>
                  <div className="tab-content" id="pills-tabContentWomen">
                    <div className="tab-pane fade show active" id="pills-wtshirt" role="tabpanel" aria-labelledby="pills-wtshirt-tab">
                      <div className="carousel slide" id="carouselCategoryWTshirt" data-bs-touch="false" data-bs-interval="false">
                        <div className="carousel-inner">
                          <div className="carousel-item active">
                            <div className="row h-100 align-items-center g-2">
                              {categories.slice(0, 4).map((cat, i) => <CategoryItems key={i} config={cat} />)}
                            </div>
                          </div>
                        </div>
                        <div className="row">
                          <button className="carousel-control-prev" type="button" data-bs-target="#carouselCategoryWTshirt" data-bs-slide="prev">
                            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                            <span className="visually-hidden">Previous</span>
                          </button>
                          <button className="carousel-control-next" type="button" data-bs-target="#carouselCategoryWTshirt" data-bs-slide="next">
                            <span className="carousel-control-next-icon" aria-hidden="true"></span>
                            <span className="visually-hidden">Next</span>
                          </button>
                        </div>
                      </div>
                      <div className="col-12 d-flex justify-content-center mt-5">
                        <Link className="btn btn-lg btn-dark" href="#!">View All</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShopCategory;
