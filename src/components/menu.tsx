import React, { useState } from 'react';
import { FaBars } from 'react-icons/fa';
import { FaSearch } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import SideNavComponent from '@components/side-nav';
import logo from '@assets/images/logo.png';
import stickyLogo from '@assets/images/sticky-logo.png';

const MenuLayout: React.FC = () => {
  const [showSideNav, setShowSideNav] = useState(false);

  const handleShow = () => setShowSideNav(true);

  return (
    <>
      <SideNavComponent show={showSideNav} handleClose={() => setShowSideNav(false)} />

      {/* <header className="bg-dark text-white py-3">
      <nav className="container-fluid d-flex justify-content-between align-items-center">
          <FaBars 
            onClick={handleShow} 
            style={{ fontSize: '1.5rem', cursor: 'pointer' }} 
            className="text-white d-block"
          />

          <ul className="nav d-none d-lg-flex">
            <li className="nav-item">
              <Link to="/" className="nav-link text-white">Home</Link>
            </li>
            <li className="nav-item">
              <Link to="/Products" className="nav-link text-white">Product</Link>
            </li>
            <li className="nav-item">
              <Link to="/product-detail" className="nav-link text-white">Product Detail</Link>
            </li>
            <li className="nav-item">
              <Link to="/cart" className="nav-link text-white">Cart</Link>
            </li>
            <li className="nav-item">
              <Link to="/order" className="nav-link text-white">Order</Link>
            </li>
            <li className="nav-item">
              <Link to="/user-profile" className="nav-link text-white">User Profile</Link>
            </li>
            <li className="nav-item">
              <Link to="/order-cancel" className="nav-link text-white">Order Cancel</Link>
            </li>
            <li className="nav-item">
              <Link to="/thank-you" className="nav-link text-white">Thank you</Link>
            </li>
            <li className="nav-item">
              <Link to="/login" className="nav-link text-white">Login</Link>
            </li>
          </ul>
        </nav>
      </header>  */}
 <section className="backery-top-bar">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="col-md-6 col-lg-6">
              <div className="adrs-top-bar">
                <span>
                  178, Janta Flat, Ekta Enclave, Peera Garhi Metro Station, Delhi-110087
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

      <header className="header mobile-bottom-section">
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
                    <Link to="#">Products<i className="plus"></i></Link>
                    <ul className="sub-menu">
                      <div className="back-icon">
                        <i className="fa-solid fa-arrow-left"></i>
                      </div>
                      <li className="menu-item">
                        <Link to="/product-details">Product Details</Link>
                      </li>
                      <li className="menu-item">
                        <Link to="/products-listings">Product Listing</Link>
                      </li>
                    </ul>
                  </li>

                  <li className="menu-item menu-item-has-children mega-menu">
                    <Link to="#">Cakes<i className="plus"></i></Link>
                    <ul className="sub-menu">
                      <li className="menu-item">
                        <div className="back-icon">
                          <i className="fa-solid fa-arrow-left"></i>
                        </div>
                        <div className="row">
                          {["Menu items 1", "Menu items 2", "Menu items 3", "Menu items 4"].map((menu, index) => (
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
                    <Link to="#">Events<i className="plus"></i></Link>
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

              <div className="open-nav-menu">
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
                 <FaSearch className="search-icon" />
                {/* <i className="fa-solid fa-magnifying-glass"></i> */}
              </div>
            </div>

            <div className="carts-area">
              <div className="d-flex gap-2 justify-content-mobile align-items-center justify-content-end">
                <div className="account-login mobile-none-account-login">
                  <button
                    type="button"
                    className="border-0 p-0 bg-taransparent"
                    data-bs-toggle="modal"
                    data-bs-target="#exampleModal"
                  >
                    <Link to="#">
                      <i className="fa-solid fa-user"></i>
                    </Link>
                  </button>
                </div>

                <div className="cart-items-icon">
                  <div className="d-block">
                    <div className="count-items-number">20</div>
                    <Link to="/cart">
                      <i className="fa-solid fa-basket-shopping"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default MenuLayout;
