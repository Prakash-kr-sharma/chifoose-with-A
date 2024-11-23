import React from "react";
import { Link } from "react-router-dom";
import MobileViewCartPage from "./CartMobileView";
import cartImage from "@assets/images/01.png";
import paymentIcon from "@assets/images/1 (2).png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTruck, faXmark, faChevronDown  } from "@fortawesome/free-solid-svg-icons";

const CartPage: React.FC = () => {
  return (
    <>
      <section className="cart-section section">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-8 col-md-12">
              <div className="row">
                <div className="col-lg-4 col-md-4">
                  <h6>Product-Details</h6>
                </div>

                <div className="col-lg-3 col-md-3 Quantity-sec">
                  <h6>Quantity</h6>
                </div>

                <div className="col-lg-2 col-md-2">
                  <h6>Price</h6>
                </div>

                <div className="col-lg-2 col-md-2">
                  <h6>Total</h6>
                </div>
              </div>

              <div className="carts-sec">
                <div className="row mt-2 align-items-center">
                  <div className="col-lg-2 col-md-2">
                    <div className="carts-img">
                      <img src={cartImage} alt="" />
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-3 carts-heading">
                    <h5>Product Name</h5>
                    <p>Product code</p>
                  </div>

                  <div className="col-lg-2 col-md-2">
                    <div className="texts">
                      <div className="plus">-</div>

                      <div className="broder-boxs">01</div>

                      <div className="minus">+</div>
                    </div>
                  </div>

                  <div className="col-lg-2 col-md-2">
                    <div className="cart-span">
                      <span>$ 54.00</span>
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-3">
                    <div className="d-flex align-items-center">
                      <div className="cart-span">
                        <span>$ 54.00</span>
                      </div>
                      <div className="errow-sec text-align-end">
                        <FontAwesomeIcon icon={faXmark} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row mt-5 align-items-center ">
                  <div className="col-lg-2 col-md-2">
                    <div className="carts-img">
                      <img src={cartImage} alt="" />
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-3 carts-heading">
                    <h5>Product Name</h5>
                    <p>Product code</p>
                  </div>

                  <div className="col-lg-2 col-md-2">
                    <div className="texts">
                      <div className="plus">-</div>

                      <div className="broder-boxs">01</div>

                      <div className="minus">+</div>
                    </div>
                  </div>

                  <div className="col-lg-2 col-md-2">
                    <div className="cart-span">
                      <span>$ 54.00</span>
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-3">
                    <div className="d-flex align-items-center">
                      <div className="cart-span">
                        <span>$ 54.00</span>
                      </div>
                      <div className="errow-sec text-align-end">
                        <FontAwesomeIcon icon={faXmark} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row mt-5 align-items-center">
                  <div className="col-lg-2 col-md-2">
                    <div className="carts-img">
                      <img src={cartImage} alt="" />
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-3 carts-heading">
                    <h5>Product Name</h5>
                    <p>Product code</p>
                  </div>

                  <div className="col-lg-2 col-md-2">
                    <div className="texts">
                      <div className="plus">-</div>

                      <div className="broder-boxs">01</div>

                      <div className="minus">+</div>
                    </div>
                  </div>

                  <div className="col-lg-2 col-md-2">
                    <div className="cart-span">
                      <span>$ 54.00</span>
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-3">
                    <div className="d-flex align-items-center">
                      <div className="cart-span">
                        <span>$ 54.00</span>
                      </div>
                      <div className="errow-sec text-align-end">
                        <FontAwesomeIcon icon={faXmark} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row mt-5 align-items-center">
                  <div className="col-lg-2 col-md-2">
                    <div className="carts-img">
                      <img src={cartImage} alt="" />
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-3 carts-heading">
                    <h5>Product Name</h5>
                    <p>Product code</p>
                  </div>

                  <div className="col-lg-2 col-md-2">
                    <div className="texts">
                      <div className="plus">-</div>

                      <div className="broder-boxs">01</div>

                      <div className="minus">+</div>
                    </div>
                  </div>

                  <div className="col-lg-2 col-md-2">
                    <div className="cart-span">
                      <span>$ 54.00</span>
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-3">
                    <div className="d-flex align-items-center">
                      <div className="cart-span">
                        <span>$ 54.00</span>
                      </div>
                      <div className="errow-sec text-align-end">
                        <FontAwesomeIcon icon={faXmark} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row mt-5 align-items-center">
                  <div className="col-lg-2 col-md-2">
                    <div className="carts-img">
                      <img src={cartImage} alt="" />
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-3 carts-heading">
                    <h5>Product Name</h5>
                    <p>Product code</p>
                  </div>

                  <div className="col-lg-2 col-md-2">
                    <div className="texts">
                      <div className="plus">-</div>

                      <div className="broder-boxs">01</div>

                      <div className="minus">+</div>
                    </div>
                  </div>

                  <div className="col-lg-2 col-md-2">
                    <div className="cart-span">
                      <span>$ 54.00</span>
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-3">
                    <div className="d-flex align-items-center">
                      <div className="cart-span">
                        <span>$ 54.00</span>
                      </div>
                      <div className="errow-sec text-align-end">
                        <FontAwesomeIcon icon={faXmark} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row mt-5 align-items-center">
                  <div className="col-lg-2 col-md-2">
                    <div className="carts-img">
                      <img src={cartImage} alt="" />
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-3 carts-heading">
                    <h5>Product Name</h5>
                    <p>Product code</p>
                  </div>

                  <div className="col-lg-2 col-md-2">
                    <div className="texts">
                      <div className="plus">-</div>

                      <div className="broder-boxs">01</div>

                      <div className="minus">+</div>
                    </div>
                  </div>

                  <div className="col-lg-2 col-md-2">
                    <div className="cart-span">
                      <span>$ 54.00</span>
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-3">
                    <div className="d-flex align-items-center">
                      <div className="cart-span">
                        <span>$ 54.00</span>
                      </div>
                      <div className="errow-sec text-align-end">
                        <FontAwesomeIcon icon={faXmark} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row mt-5 align-items-center ">
                  <div className="col-lg-2 col-md-2">
                    <div className="carts-img">
                      <img src={cartImage} alt="" />
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-3 carts-heading">
                    <h5>Product Name</h5>
                    <p>Product code</p>
                  </div>

                  <div className="col-lg-2 col-md-2">
                    <div className="texts">
                      <div className="plus">-</div>

                      <div className="broder-boxs">01</div>

                      <div className="minus">+</div>
                    </div>
                  </div>

                  <div className="col-lg-2 col-md-2">
                    <div className="cart-span">
                      <span>$ 54.00</span>
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-3">
                    <div className="d-flex align-items-center">
                      <div className="cart-span">
                        <span>$ 54.00</span>
                      </div>
                      <div className="errow-sec text-align-end">
                        <FontAwesomeIcon icon={faXmark} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-12 tablet-padding product-stikcy ">
              <div className="cart-sections">
                <div className="sub-sec">
                  <h3>Total</h3>
                </div>

                <div className="Sub-Total-sec top-border-items">
                  <div className="inner-items">
                    <div className="Sub-Total-section">
                      <h6>Sub-Total</h6>
                    </div>
                  </div>

                  <div className="inner-items">
                    <div className="Sub-Total-sections">
                      <span>$151.00</span>
                    </div>
                  </div>
                </div>

                <div className="Sub-Total-sec">
                  <div className="inner-items">
                    <div className="Sub-Total-section">
                      <h6>Delivery</h6>
                    </div>
                  </div>

                  <div className="inner-items">
                    <div className="Sub-Total-sections">
                      <div className="svg-img">
                        <FontAwesomeIcon icon={faTruck} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="Sub-Total-sec bottom-border-items">
                  <div className="inner-items">
                    <div className="Sub-Total-section ">
                      <h5>Standard Delivery (Free)</h5>
                    </div>
                  </div>

                  <div className="inner-items">
                    <div className="Sub-Total-sections">
                      <FontAwesomeIcon icon={faChevronDown} />
                    </div>
                  </div>
                </div>

                <div className="row text-center mt-3">
                  <div className="col-lg-12 col-md-12">
                    <div className="float-end">
                      <Link
                        className="primary-button cursor-pointer"
                        to="/checkout"
                      >
                        Check Out
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="row  mt-3">
                  <div className="col-lg-12 col-md-12">
                    <div className="accept-sec">
                      <h5>We Accept</h5>
                    </div>
                  </div>
                </div>

                <div className="row ">
                  <div className="col-lg-3 col-md-3">
                    <div className="accept-sec">
                      <img src={paymentIcon} alt="" />
                    </div>
                  </div>
                  <div className="col-lg-3 col-md-3">
                    <div className="accept-sec">
                      <img src={paymentIcon} alt="" />
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-3">
                    <div className="accept-sec">
                      <img src={paymentIcon} alt="" />
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-3">
                    <div className="accept-sec">
                      <img src={paymentIcon} alt="" />
                    </div>
                  </div>
                </div>

                <div className="row mt-3">
                  <div className="col-lg-12 col-md-12">
                    <div className="Sub-Total-section text-center">
                      <p>Got A discount code ? add in the next step</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <MobileViewCartPage />
    </>
  );
};

export default CartPage;
