import React from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faPen, faTrash  } from "@fortawesome/free-solid-svg-icons";
import thumbnail from '@assets/images/thumbnail1.jpg';

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const navaigetUrl = () => {
    navigate('/thank-you');
  }

  return (
    <>
      <section className="checkout-new section">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-12 col-md-12">
              <ul
                className="nav nav-tabs justify-content-center"
                id="myTab"
                role="tablist"
              >
                <li className="nav-item dot-border" role="presentation">
                  <button
                    className="nav-link active"
                    id="home-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#home"
                    type="button"
                    role="tab"
                    aria-controls="home"
                    aria-selected="true"
                  >
                    <span>1</span>Information
                  </button>
                </li>
                <li className="nav-item dot-border" role="presentation">
                  <button
                    className="nav-link"
                    id="profile-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#profile"
                    type="button"
                    role="tab"
                    aria-controls="profile"
                    aria-selected="false"
                  >
                    <span>2</span>Payment Details
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link"
                    id="contact-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#contact"
                    type="button"
                    role="tab"
                    aria-controls="contact"
                    aria-selected="false"
                  >
                    <span>3</span>Complete order
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className="tab-content pt-0" id="myTabContent">
            <div
              className="tab-pane fade show active"
              id="home"
              role="tabpanel"
              aria-labelledby="home-tab"
            >
              <div className="row">
                <div className="col-lg-6 col-md-6 pt-4">
                  <div className="cart-white-bg">
                    <h4>Default belling address</h4>
                    <div className="cart-pink-bg">
                      <div className="row align-items-center">
                        <div className="col-lg-6 col-md-12 my-2">
                          <p>There is no belling address yet</p>
                        </div>
                        <div className="col-lg-6 col-md-12 my-2">
                          <div className="button">
                            <a className="primary-button" href="#">
                              Add Belling Address
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="cart-white-bg mt-4">
                    <h4>Default Belling Address</h4>
                    <div className="cart-pink-border-bg">
                      <div className="d-flex justify-content-around">
                        <div className="right-icoon">
                          <p>
                            <FontAwesomeIcon icon={faCheck} />
                          </p>
                        </div>
                        <div>
                          <p>
                            {" "}
                            <span className="font-500 text-black m-0 p-0  ">
                              {" "}
                              Wassim Samad{" "}
                            </span>{" "}
                            <span className="primary-color">Company name</span>
                          </p>
                          <p>128 rue </p>
                          <p>75015 pairs fainance</p>
                        </div>
                        <div>
                          <p>
                            <FontAwesomeIcon icon={faPen} />
                          </p>
                          <p>
                            <FontAwesomeIcon icon={faTrash} />
                          </p>
                        </div>
                      </div>
                    </div>
                    <h5
                      className="mt-4 primary-color "
                      data-bs-toggle="modal"
                      data-bs-target="#exampleModal1"
                    >
                      <span>
                        <i className="fa-solid fa-plus"></i>
                      </span>{" "}
                      Add Belling Address
                    </h5>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6 pt-4">
                  <div className="inner-blog">
                    <div className="heading-blog">
                      <h4 className="text-black">Summary Order </h4>
                      <p className="text-black">
                        Check Your item and select Your Shiping better experince
                        Order Item
                      </p>
                    </div>

                    <div className="main-prent">
                      <div className="mobile-img">
                        <img src={thumbnail} alt="" />
                      </div>

                      <div className="main-div">
                        <div className="mobile-heading">
                          <h5>
                            Women's Yellow Sleeveless
                            <br /> Dress
                          </h5>
                        </div>

                        <div className="iconss">
                          <i className="fa-solid fa-xmark"></i>
                        </div>

                        <div className="mobile-sapn-className">
                          <span>#5247</span>

                          <div className="minus-plus-buttons">
                            <div className="texts">
                              <div className="pluss">-</div>

                              <div className="broder-boxss">01</div>

                              <div className="minuss">+</div>
                            </div>
                          </div>
                        </div>

                        <div className="mobile-max">
                          <span>$55.00</span>
                        </div>
                      </div>
                    </div>
                    <div className="main-prent">
                      <div className="mobile-img">
                      <img src={thumbnail} alt="" />
                      </div>

                      <div className="main-div">
                        <div className="mobile-heading">
                          <h5>
                            Women's Yellow Sleeveless
                            <br /> Dress
                          </h5>
                        </div>

                        <div className="iconss">
                          <i className="fa-solid fa-xmark"></i>
                        </div>

                        <div className="mobile-sapn-className">
                          <span>#5247</span>

                          <div className="minus-plus-buttons">
                            <div className="texts">
                              <div className="pluss">-</div>

                              <div className="broder-boxss">01</div>

                              <div className="minuss">+</div>
                            </div>
                          </div>
                        </div>

                        <div className="mobile-max">
                          <span>$55.00</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="inner-blog mt-4">
                    <div className="heading-blog">
                      <h4 className="text-black">Billing Summary </h4>
                      <p className="text-black">
                        Check Your item and select Your Shiping better experince
                        Order Item
                      </p>
                    </div>
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="inner-heading-inn ">
                        <span className="text-black">Select Coupon </span>
                      </div>
                      <div className="inner-heading-inn">
                        <span className="primary-color font-500">
                          Exclusive Coupon{" "}
                        </span>
                      </div>
                    </div>
                    <div className="inner-coupan mb-3 mt-3">
                      <p className="text-black">Promo Code</p>
                      <div className="row align-items-center">
                        <div className="col-7">
                          <input
                            className="form-control m-0"
                            type="text"
                            value=""
                            id="promo-code"
                            placeholder="Enter Promo code"
                          />
                        </div>
                        <div className="col-5">
                          <div className="button-group">
                            <a href="#" className="primary-button">
                              Apply Now
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="inner-heading-inn ">
                        <span className="text-black">Product Cost </span>
                      </div>
                      <div className="inner-heading-inn">
                        <span className="text-black font-500">$100</span>
                      </div>
                    </div>
                    <div className="d-flex align-items-center mb-2 mt-2 justify-content-between">
                      <div className="inner-heading-inn ">
                        <span className="text-black">Shoping </span>
                      </div>
                      <div className="inner-heading-inn">
                        <span className="text-black font-500">$100</span>
                      </div>
                    </div>
                    <div className="d-flex border-bottom-1  align-items-center justify-content-between">
                      <div className="inner-heading-inn ">
                        <span className="text-black">Exclusive Coupon </span>
                      </div>
                      <div className="inner-heading-inn">
                        <span className="text-black font-500">-40$</span>
                      </div>
                    </div>
                    <div className="d-flex mt-2  align-items-center justify-content-between">
                      <div className="inner-heading-inn ">
                        <span className="text-black">Total </span>
                      </div>
                      <div className="inner-heading-inn">
                        <span className="text-black font-500">60$</span>
                      </div>
                    </div>
                    <div className="button-group">
                      <a onClick={() => navaigetUrl()} className="primary-button mt-4 text-center">
                        Place Order
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="tab-pane fade"
              id="profile"
              role="tabpanel"
              aria-labelledby="profile-tab"
            >
              <div className="payments-details">
                <div className="row">
                  <div className="col-md-6">
                    <div className="form-group-1">
                      <label>Email Address</label>
                      <input
                        className="form-control"
                        type="email"
                        placeholder="Enter Your Email"
                        id="email"
                      />
                    </div>
                    <div className="form-group-1">
                      <label>Card Details</label>
                      <div className="g-0 row">
                        <div className="col-md-9">
                          <input
                            className="form-control border-radius-end border-end-0"
                            type="email"
                            placeholder="Enter Your 16 Digit Number"
                            id="card-number"
                          />
                        </div>
                        <div className="col-md-3">
                          <input
                            className="form-control  border-radius-start"
                            type="email"
                            placeholder="Enter Your Cvv"
                            id="card-cvv"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="cart-white-bg mt-4">
                      <h4>Default Belling Address</h4>
                      <div className="cart-pink-border-bg">
                        <div className="d-flex justify-content-around">
                          <div>
                            <p>
                              <i className="fa-solid fa-check"></i>
                            </p>
                          </div>
                          <div>
                            <p>
                              {" "}
                              <span className="font-500 text-black m-0 p-0  ">
                                {" "}
                                Wassim Samad{" "}
                              </span>{" "}
                              <span className="primary-color">
                                Company name
                              </span>
                            </p>
                            <p>128 rue </p>
                            <p>75015 pairs fainance</p>
                          </div>
                          <div>
                            <p>
                              <i className="fa-solid fa-pen"></i>
                            </p>
                            <p>
                              {" "}
                              <i className="fa-solid fa-trash"></i>
                            </p>
                          </div>
                        </div>
                      </div>
                      <h5
                        className="mt-4 primary-color "
                        data-bs-toggle="modal"
                        data-bs-target="#exampleModal1"
                      >
                        <span>
                          <i className="fa-solid fa-plus"></i>
                        </span>{" "}
                        Add Belling Address
                      </h5>
                    </div>
                  </div>

                  <div className="col-lg-6 col-md-6">
                    <div className="inner-blog">
                      <div className="heading-blog">
                        <h4 className="text-black">Summary Order </h4>
                        <p className="text-black">
                          Check Your item and select Your Shiping better
                          experince Order Item
                        </p>
                      </div>

                      <div className="main-prent">
                        <div className="mobile-img">
                        <img src={thumbnail} alt="" />
                        </div>

                        <div className="main-div">
                          <div className="mobile-heading">
                            <h5>
                              Women's Yellow Sleeveless
                              <br /> Dress
                            </h5>
                          </div>

                          <div className="iconss">
                            <i className="fa-solid fa-xmark"></i>
                          </div>

                          <div className="mobile-sapn-className">
                            <span>#5247</span>

                            <div className="minus-plus-buttons">
                              <div className="texts">
                                <div className="pluss">-</div>

                                <div className="broder-boxss">01</div>

                                <div className="minuss">+</div>
                              </div>
                            </div>
                          </div>

                          <div className="mobile-max">
                            <span>$55.00</span>
                          </div>
                        </div>
                      </div>
                      <div className="main-prent">
                        <div className="mobile-img">
                          <img src={thumbnail} alt="" />
                        </div>

                        <div className="main-div">
                          <div className="mobile-heading">
                            <h5>
                              Women's Yellow Sleeveless
                              <br /> Dress
                            </h5>
                          </div>

                          <div className="iconss">
                            <i className="fa-solid fa-xmark"></i>
                          </div>

                          <div className="mobile-sapn-className">
                            <span>#5247</span>

                            <div className="minus-plus-buttons">
                              <div className="texts">
                                <div className="pluss">-</div>

                                <div className="broder-boxss">01</div>

                                <div className="minuss">+</div>
                              </div>
                            </div>
                          </div>

                          <div className="mobile-max">
                            <span>$55.00</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="inner-blog mt-4">
                      <div className="heading-blog">
                        <h4 className="text-black">Billing Summary </h4>
                        <p className="text-black">
                          Check Your item and select Your Shiping better
                          experince Order Item
                        </p>
                      </div>
                      <div className="d-flex align-items-center justify-content-between">
                        <div className="inner-heading-inn ">
                          <span className="text-black">Select Coupon </span>
                        </div>
                        <div className="inner-heading-inn">
                          <span className="primary-color font-500">
                            Exclusive Coupon{" "}
                          </span>
                        </div>
                      </div>
                      <div className="inner-coupan mb-3 mt-3">
                        <p className="text-black">Promo Code</p>
                        <div className="row align-items-center">
                          <div className="col-7">
                            <input
                              className="form-control m-0"
                              type="text"
                              value=""
                              id="promo-code"
                              placeholder="Enter Promo code"
                            />
                          </div>
                          <div className="col-5">
                            <div className="button-group">
                              <a href="#" className="primary-button">
                                Apply Now
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center justify-content-between">
                        <div className="inner-heading-inn ">
                          <span className="text-black">Product Cost </span>
                        </div>
                        <div className="inner-heading-inn">
                          <span className="text-black font-500">$100</span>
                        </div>
                      </div>
                      <div className="d-flex align-items-center mb-2 mt-2 justify-content-between">
                        <div className="inner-heading-inn ">
                          <span className="text-black">Shoping </span>
                        </div>
                        <div className="inner-heading-inn">
                          <span className="text-black font-500">$100</span>
                        </div>
                      </div>
                      <div className="d-flex border-bottom-1  align-items-center justify-content-between">
                        <div className="inner-heading-inn ">
                          <span className="text-black">Exclusive Coupon </span>
                        </div>
                        <div className="inner-heading-inn">
                          <span className="text-black font-500">-40$</span>
                        </div>
                      </div>
                      <div className="d-flex mt-2  align-items-center justify-content-between">
                        <div className="inner-heading-inn ">
                          <span className="text-black">Total </span>
                        </div>
                        <div className="inner-heading-inn">
                          <span className="text-black font-500">60$</span>
                        </div>
                      </div>
                      <div className="button-group">
                        <a
                          onClick={() => navaigetUrl()}
                          className="primary-button  mt-4 text-center"
                        >
                          Place Order
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="tab-pane fade"
              id="contact"
              role="tabpanel"
              aria-labelledby="contact-tab"
            >
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CheckoutPage;
