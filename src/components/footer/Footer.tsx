import logo from '@assets/images/logo.png';
import img1 from '@assets/images/1 (2).png';
import payment from '@assets/images/payment/2.png';
import img3 from '@assets/images/3.png';
import img4 from '@assets/images/payment/4.png';
import img5 from '@assets/images/payment/5.png';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faInstagram, faLinkedin, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { Link } from 'react-router-dom';

const FooterComponent: React.FC = () => {
  return (
    <>
      <section className="bottom-footer section">
        <div className="container-fluid">
          <div className="row  ">
            <div className="col-lg-3 col-md-8">
              <div className="logo-image">
                <img src={logo} alt="" />
              </div>

              <p>
                Te pri oblique ullamcorper, magna persequeris has eu. Mei
                prompta dolores examad debet suavitate. Pri te vocibus electram.
                Eu eleifend rationibus vis, at.
              </p>
              <ul className="d-flex footer-social">
                <li>
                  <a href="#">
                  <FontAwesomeIcon icon={faFacebookF  as any} color='#f195b2'/>
                  </a>
                </li>
                <li>
                  <a href="#">
                  <FontAwesomeIcon icon={faYoutube  as any} color='#f195b2'/>
                  </a>
                </li>
                <li>
                  <a href="#">
                  <FontAwesomeIcon icon={faLinkedin  as any} color='#f195b2'/>
                  </a>
                </li>
                <li>
                  <a href="#">
                  <FontAwesomeIcon icon={faInstagram  as any} color='#f195b2'/>
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-md-9">
              <div className="row">
                <div className="col-lg-3 col-md-3">
                  <div className="small-work">
                    <h5>Company</h5>

                    <ul>
                      <li>
                        <a href="#">About </a>
                      </li>
                      <li>
                        {" "}
                        <a href="#">Features</a>
                      </li>
                      <li>
                        <a href="#">Works</a>
                      </li>
                      <li>
                        {" "}
                        <a href="#">Career</a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-lg-3 col-md-3">
                  <div className="small-work">
                    <h5>Help</h5>

                    <ul>
                      <li>
                        <Link className='cursor-pointer' to="/contact">Customer Support</Link>
                      </li>
                      <li>
                        {" "}
                        <a href="#">Delivery Details</a>
                      </li>
                      <li>
                        <a href="#">Terms & Conditions</a>
                      </li>
                      <li>
                        {" "}
                        <a href="#">Privacy Policy</a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-lg-3 col-md-3">
                  <div className="small-work">
                    <h5>FAQ</h5>

                    <ul>
                      <li>
                        <a href="#">Account</a>
                      </li>
                      <li>
                        {" "}
                        <a href="#">Manage Deliveries</a>
                      </li>
                      <li>
                        <a href="#">Orders</a>
                      </li>
                      <li>
                        {" "}
                        <a href="#">Payments</a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-lg-3 col-md-3">
                  <div className="small-work">
                    <h5>Resources</h5>
                    <ul>
                      <li>
                        <a href="#">Free eBooks</a>
                      </li>
                      <li>
                        {" "}
                        <a href="#">Development Tutorial</a>
                      </li>
                      <li>
                        <a href="#">How to - Blog</a>
                      </li>
                      <li>
                        {" "}
                        <a href="#">Youtube Playlist</a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 border-top-footer">
              <div className="row align-items-center">
                <div className="col-md-6">
                  <div className="text-copy">
                    TREBTA © 2000-2023, All Rights Reserved
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="small-img">
                    <img src={img1} alt="" />
                    <img src={payment} alt="" />
                    <img src={img3} alt="" />
                    <br />
                    <img src={img4} alt="" />
                    <img src={img5} alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FooterComponent;
