import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SideNavComponent from "@components/side-nav";
import logo from "@assets/images/logo.png";
import stickyLogo from "@assets/images/sticky-logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass, faBasketShopping, faUser } from "@fortawesome/free-solid-svg-icons";
import UserLogin from "@pages/user-login/UserLogin";

const MenuLayout: React.FC = () => {
  const [showSideNav, setShowSideNav] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isSticky, setIsSticky] = useState(false); // State to track sticky class

  const handleShow = () => setShowSideNav(true);

  const ShowUserLogin = () => setShowModal(true);
  const CloseUserLogin = () => setShowModal(false);

  // Scroll event handler to manage sticky class
  const handleScroll = () => {
    if (window.scrollY > 100) {
      setIsSticky(true);
    } else {
      setIsSticky(false);
    }
  };

  // Set up the scroll event listener on component mount
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    // Clean up event listener when component is unmounted
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <SideNavComponent
        show={showSideNav}
        handleClose={() => setShowSideNav(false)}
      />

      <section className="backery-top-bar">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="col-md-6 col-lg-6">
              <div className="adrs-top-bar">
                <span>
                  178, Janta Flat, Ekta Enclave, Peera Garhi Metro Station,
                  Delhi-110087
                </span>
              </div>
            </div>
            <div className="col-md-5 col-8 col-lg-5 text-end">
              <div className="w-100"></div>
            </div>
            <div className="col-md-1 col-4 col-lg-1"></div>
          </div>
        </div>
      </section>

      <header className={`header mobile-bottom-section ${isSticky ? 'sticky' : ''}`}>
        <div className="container-fluid">
          <div className="header-main">
            <div className="logo-blog">
              <div className="logo-h2 simple-logo">
                <Link to="/">
                  <img src={logo} alt="logo" title="logo" />
                </Link>
              </div>
              <div className="logo-h2 sticky-logo">
                <Link to="/">
                  <img src={stickyLogo} alt="logo" title="logo" />
                </Link>
              </div>
            </div>
            <div className="menu-blog">
              <div className="menu-overlay"></div>
              <nav className="nav-menu">
                <div className="close-nav-menu">
                  <span></span>
                </div>
                <ul className="menu left-menu">
                  <li className="menu-item">
                    <Link to="/">Home</Link>
                  </li>

                  <li className="menu-item menu-item-has-children">
                    <Link to="#">
                      Products<i className="plus"></i>
                    </Link>
                    <ul className="sub-menu">
                      <div className="back-icon">
                        <i className="fa-solid fa-arrow-left"></i>
                      </div>
                      <li className="menu-item">
                        <Link to="/product-detail">Product Details</Link>
                      </li>
                      <li className="menu-item">
                        <Link to="/products-listings">Product Listing</Link>
                      </li>
                    </ul>
                  </li>

                  <li className="menu-item menu-item-has-children mega-menu">
                    <Link to="#">
                      Cakes<i className="plus"></i>
                    </Link>
                    <ul className="sub-menu">
                      <li className="menu-item">
                        <div className="back-icon">
                          <i className="fa-solid fa-arrow-left"></i>
                        </div>
                        <div className="row">
                          {[
                            "Menu items 1",
                            "Menu items 2",
                            "Menu items 3",
                            "Menu items 4",
                          ].map((menu, index) => (
                            <div key={index} className="col-md-3 col-6">
                              <div className="inner-menu-list">
                                <ul>
                                  <h3>{menu}</h3>
                                  {Array.from({ length: 5 }).map((_, i) => (
                                    <li key={i}>
                                      <Link to="#">menu Item</Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          ))}
                        </div>
                      </li>
                    </ul>
                  </li>

                  <li className="menu-item menu-item-has-children">
                    <Link to="#">
                      Events<i className="plus"></i>
                    </Link>
                    <ul className="sub-menu">
                      <div className="back-icon">
                        <i className="fa-solid fa-arrow-left"></i>
                      </div>
                      <li className="menu-item">
                        <Link to="/menu">Menu</Link>
                      </li>
                      <li className="menu-item">
                        <Link to="/product-listing">menu-2</Link>
                      </li>
                    </ul>
                  </li>
                </ul>
              </nav>

              <div className="open-nav-menu" onClick={handleShow}>
                <span></span>
              </div>
            </div>

            <div className="search-icon-top">
              <div className="mobile-input">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search for products..."
                />
                <FontAwesomeIcon
                  icon={faMagnifyingGlass}
                  className="search-icon"
                />
              </div>
            </div>

            <div className="carts-area">
              <div className="d-flex gap-2 justify-content-mobile align-items-center justify-content-end">
                <div className="account-login mobile-none-account-login">
                  <FontAwesomeIcon
                    icon={faUser}
                    className="black-icon"
                    onClick={ShowUserLogin}
                  />
                </div>

                <div className="cart-items-icon">
                  <div className="d-block">
                    <div className="count-items-number">20</div>
                    <Link to="/cart">
                      <FontAwesomeIcon
                        icon={faBasketShopping}
                        className="black-icon"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <UserLogin show={showModal} handleClose={CloseUserLogin} />
    </>
  );
};

export default MenuLayout;
