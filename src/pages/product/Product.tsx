import React from 'react';
import ProductFilter from './ProductFilter';

const ProductPage: React.FC = () => {
  return (
    <>
      <section className="choclate-section bg-white pt-2 pb-0">
        <ProductFilter />
      </section>
      <section className="choclate-section bg-white pb-5">
        <div className="container-fluid">
          <div className="row">
            {Array.from({ length: 10 }).map((_, index) => (
              <div className="width-20" key={index}>
                <div className="chocolate-cake">
                  <img
                    src="https://nouthemes.net/html/bakery/images/cake/img-cake-12.jpg"
                    alt=""
                  />
                  <div className="decorated-cake align-items-center">
                    <p>Decorated Chocolate Truffle Cake Half Kg Eggless</p>
                    <div className="d-flex justify-content-between align-items-center pt-2">
                      <div className="product-cards">
                        <span
                          className="product-card_product-price-info__17tj7"
                          data-testid="currency"
                        >
                          ₹<span>575</span>
                        </span>
                      </div>
                      <div className="product-card">
                        <span>
                          5.0<i className="fa-solid fa-star"></i>
                        </span>
                      </div>
                    </div>
                    <div className="d-flex mt-3 justify-content-between flex-wrap align-items-center">
                      <div className="today-clases">
                        <p className="m-0">
                          Earliest Delivery:
                          <span>
                            <a href="#">Today</a>
                          </span>
                        </p>
                      </div>
                      <div className="today-className">
                        <span>867 Reviews</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductPage;