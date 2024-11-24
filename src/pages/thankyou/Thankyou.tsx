import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import thumbnail from "@assets/images/thumbnail1.jpg";
import "./thankyou.css";

const ThankYouPage: React.FC = () => {
  return (
    <>
      <section className="container-fluid mt-5">
        <div className="row">
          <div className="col col-8">
            <div className="border rounded p-4">
              {/* Success Message */}
              <div className="text-center mb-4">
                <FontAwesomeIcon
                  icon={faCheckCircle}
                  size="3x"
                  className="text-success"
                />
                <h3 className="mt-2">Thanks for your order!</h3>
                <p className="text-muted">
                  The order confirmation has been sent to{" "}
                  <strong>rhaenyra@gmail.com</strong>.
                </p>
              </div>

              {/* Order Details */}
              <div className="mb-4">
                <div className="d-flex justify-content-between">
                  <span>Transaction Date</span>
                  <strong>Thursday, November 17, 2022 (GMT+7)</strong>
                </div>
                <hr className="dashed-border" />
                <div className="d-flex justify-content-between">
                  <span>Payment Method</span>
                  <strong>Mastercard ending with 2564</strong>
                </div>
                <hr className="dashed-border" />
                <div className="d-flex justify-content-between">
                  <span>Shipping Method</span>
                  <strong>Express delivery (1–3 business days)</strong>
                </div>
                <div className="text-end">
                  <Link to="/order-detail" className="text-primary">
                    TRACK ORDER
                  </Link>
                </div>
              </div>

              {/* Product Details */}
              <div className="border-top pt-3">
                <h5 className="mb-3">Your Order</h5>
                <div className="d-flex align-items-center">
                  <img
                    src={thumbnail} // Replace with your image
                    alt="Cahier Leather Shoulder Bag"
                    className="img-thumbnail"
                    style={{
                      width: "50px",
                      height: "50px",
                      objectFit: "cover",
                    }}
                  />
                  <div className="ms-3">
                    <h6 className="mb-0">Cahier Leather Shoulder Bag</h6>
                    <small className="text-muted">Grey</small>
                  </div>
                  <div className="ms-auto">
                    <strong>$2,500.00</strong>
                  </div>
                </div>
              </div>

              {/* Pricing Details */}
              <div className="border-top pt-3">
                <div className="d-flex justify-content-between">
                  <span>Subtotal</span>
                  <strong>$2,500.00</strong>
                </div>
                <div className="d-flex justify-content-between text-success">
                  <span>Applied discount code</span>
                  <strong>20% OFF</strong>
                </div>
                <div className="d-flex justify-content-between">
                  <span>Discount</span>
                  <strong>-$500 (20% OFF)</strong>
                </div>
                <div className="d-flex justify-content-between">
                  <span>Shipment cost</span>
                  <strong>$22.50</strong>
                </div>
              </div>

              {/* Total */}
              <div className="border-top pt-3">
                <div className="d-flex justify-content-between">
                  <h5>Grand total</h5>
                  <h5>$2,022.50</h5>
                </div>
              </div>

              {/* Continue Shopping */}
              <div className="text-center mt-4">
                <button className="btn btn-dark">Continue shopping</button>
              </div>
            </div>
          </div>
          <div className="col col-4">
            <div className="border rounded p-4 vh-100"></div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ThankYouPage;
