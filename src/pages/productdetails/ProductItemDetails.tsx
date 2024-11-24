const ProductItemDetails:React.FC = () => {
    return(
    <>
      <section className="main-product-list section" id="main_section">
         <div className="tabs">
            <div className="container-fluid">
               <div className="row ">
                  <div className="col-md-12 col-lg-6 product-stikcy product-stikcy-tablet">
                     <div className="row height-100-vh">
                        <div className="col-md-3 p-0 ">
                           <ul id="tabs-nav">
                              <div className="multiple-items">
                                 <div className="slider-item">
                                    <li>
                                       <a href="#tab1">
                                       <img src="https://nouthemes.net/html/bakery/images/cake/img-cake-12.jpg" />
                                       </a>
                                    </li>
                                 </div>
                                 <div className="slider-item">
                                    <li>
                                       <a href="#tab2"> <img src="https://nouthemes.net/html/bakery/images/cake/img-cake-10.jpg" /></a>
                                    </li>
                                 </div>
                                 <div className="slider-item" data-slide="3" data-video="video3">
                                    <li>
                                       <a href="#tab3"> <img src="https://nouthemes.net/html/bakery/images/cake/img-cake-6.jpg" /></a>
                                    </li>
                                 </div>
                                 <div className="slider-item">
                                    <li>
                                       <a href="#tab3"> <img src="https://nouthemes.net/html/bakery/images/cake/img-cake-6.jpg" /></a>
                                    </li>
                                 </div>
                              </div>
                           </ul>
                        </div>
                        <div className="col-md-9 pr-0">
                           <div id="tabs-content">
                              <div id="tab1" className="tab-content">
                                 <img src="https://nouthemes.net/html/bakery/images/cake/img-cake-12.jpg" alt="Image Gallery" />
                              </div>
                              <div id="tab2" className="tab-content">
                                 <img src="https://nouthemes.net/html/bakery/images/cake/img-cake-6.jpg" alt="Image Gallery" />
                              </div>
                              <div id="tab3" className="tab-content">
                                 <img src="https://nouthemes.net/html/bakery/images/cake/img-cake-10.jpg" alt="Image Gallery" />
                              </div>
                              <div id="tab4" className="tab-content">
                                 <img src="https://nouthemes.net/html/bakery/images/cake/img-cake-6.jpg" alt="Image Gallery" />
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="col-lg-6 col-md-12">
                     <div className="main-className">
                        <div className="free-icon d-flex">
                           <a href="#"> <i className="fa-solid fa-star"></i></a>
                           <a href="#"> <i className="fa-solid fa-star"></i></a>
                           <a href="#"> <i className="fa-solid fa-star"></i></a>
                           <a href="#"> <i className="fa-solid fa-star"></i></a>
                           <a href="#"> <i className="fa-solid fa-star"></i></a>
                           <h6>( 3 customer reviews)</h6>
                        </div>
                        <div className="main-heading">
                           <h2>Chicken Masala</h2>
                        </div>
                        <div className="main-span">
                           <p> <span>₹180.85</span><del>₹350.99</del></p>
                        </div>
                        <div className="main-paragraph">
                           <p>There are many variations of passages of lorem Ipum available theresu anything embarrassing It’s a long established fact that a reader will be looking at its layout.
                           </p>
                        </div>
                        <div className="upgrade">
                           <p>Pick an upgrade</p>
                        </div>
                        <div className="selctcake-price d-flex align-items-center gap-4">
                           <div className="cake-main">
                              <div className="cake-weight active-items-border">
                                 <a href="#">
                                 <img src="images/cake/heavenly-butterscotch-cream-cake-1-kg-eggless_1.webp" alt="" />
                                 </a>
                              </div>
                              <div className="numiracal-number pt-2">
                                 <h6> 1/2 Kg </h6>
                                 <span> ₹ 575</span>
                              </div>
                           </div>
                           <div className="cake-main">
                              <a href="#">
                                 <div className="cake-weights">
                                    <img src="images/cake/heavenly-butterscotch-cream-cake-1-kg-eggless_1.webp" alt="" />
                                 </div>
                              </a>
                              <div className="numiracal-number pt-2">
                                 <h6> 1 Kg </h6>
                                 <span> ₹ 1075</span>
                              </div>
                           </div>
                        </div>
                        <div className="row pt-3">
                           <div className="col-lg-6 col-md-6 pt-3">
                              <div className="cake-location">
                                 <input type="number" placeholder="Area PIN "/>
                              </div>
                           </div>
                           <div className="col-lg-6 col-md-6 pt-3 checks">
                              <div className="cake-locatio">
                                 <input type="date" placeholder="Select Delivery Date" />
                              </div>
                           </div>
                        </div>
                        <div className="row pt-3 align-items-baseline">
                           <div className="col-lg-6 col-md-6">
                              <div className="row">
                                 <div className="col-lg-6 col-md-6">
                                    <div className="form-check">
                                       <input className="form-check-input" type="radio" name="exampleRadios" id="exampleRadios2" value="option2" />
                                       <label className="form-check-label" htmlFor="exampleRadios2">
                                       With egg </label>
                                    </div>
                                 </div>
                                 <div className="col-lg-6 col-md-6 checks">
                                    <div className="form-check">
                                       <input className="form-check-input" type="radio" name="exampleRadios" id="exampleRadios3" value="option3" disabled />
                                       <label className="form-check-label" htmlFor="exampleRadios3">
                                       Egg less
                                       </label>
                                    </div>
                                 </div>
                              </div>
                           </div>
                           <div className="col-lg-6 col-md-6 pt-3 checks">
                              <div className="cake-location d-flex">
                                 <input type="text" placeholder="Message on cake" />
                              </div>
                           </div>
                        </div>
                        <div className="main-btn mb-3 pt-3">
                           <div className="main-input d-flex">
                              <div className="form-group--number">
                                 <button className="minus"><span>-</span></button>
                                 <input className="form-control" type="text" value="1" />
                                 <button className="plus"><span>+</span></button>
                              </div>
                           </div>
                           <div className="main-icon">
                              <i className="fa-regular fa-heart"></i>
                           </div>
                           <div className="main-sec-btn">
                              <a className="primary-button" href="#">ADD TO CART</a>
                           </div>
                           <div className="main-sec-btn">
                              <a className="secondary-button" href="#">Buy Now</a>
                           </div>
                        </div>
                        <div className="product-deatials-list">
                           <div className="discripation-className pt-3">
                              <h5>Description</h5>
                           </div>
                           <div className="produt-className pt-3">
                              <h5>Product Detalis:</h5>
                              <ul>
                                 <li>Cake Flavour: Butterscotch</li>
                                 <li>Version: Eggless</li>
                                 <li>Type of Cake: Cream</li>
                                 <li>Weight: Half Kg</li>
                                 <li>Shape: Round</li>
                                 <li>Serves: 4-6 People</li>
                                 <li>Size: 6 inches in Diameter</li>
                              </ul>
                           </div>
                           <div className="discripations-className pt-3">
                              <h5>Plese Note:</h5>
                           </div>
                           <div className="produt-className pt-3">
                              <ul>
                                 <li>The cake stand, cutlery & accessories used in the image are only for representation purposes. They are not delivered with the cake.</li>
                                 <li>This cake is hand-delivered in a good quality cardboard box.</li>
                                 <li>Country of Origin: India</li>
                              </ul>
                           </div>
                           <div className="discripation-className pt-3">
                              <h5>Delivery informatian </h5>
                           </div>
                           <div className="produt-className pt-3">
                              <ul>
                                 <li>Every cake we offer is handcrafted, and there might be slight variation in the product in terms of design and shape due to each chef's individual style.</li>
                                 <li>The chosen delivery time is an estimate and depends on the availability of the product and the destination.</li>
                                 <li>Since cakes are perishable, delivery is attempted only once and cannot be redirected to any other address.</li>
                                 <li>This product is hand delivered and will not be delivered along with courier products.</li>
                                 <li>Occasionally, substitutions of flavours/designs are necessary due to temporary and/or regional unavailability issues.</li>
                              </ul>
                           </div>
                           <div className="discripation-className pt-3">
                              <h5>Care Instrucations </h5>
                           </div>
                           <div className="produt-className pt-3">
                              <ul>
                                 <li>Store cream cakes in a refrigerator.</li>
                                 <li>Fondant cakes should be stored in an air-conditioned environment.</li>
                                 <li>Slice and serve the cake at room temperature, making sure it is not exposed to heat.</li>
                                 <li>Use a serrated knife to cut a fondant cake.</li>
                                 <li>Sculptural elements and figurines may contain wire supports, toothpicks, or wooden skewers for support.</li>
                                 <li>Check the placement of these items before serving to small children.</li>
                                 <li>The cake should be consumed within 24 hours.</li>
                                 <li>Enjoy your cake!</li>
                              </ul>
                           </div>
                        </div>
                        <div className="skus-sec mt-4">
                           <div className="sku-sec">
                              <p>SKU:</p>
                              <span>C2546</span>
                           </div>
                           <div className="sku-sec">
                              <p>Category:</p>
                              <span><a href="#">Chicken Pizza</a></span>
                           </div>
                           <div className="sku-sec">
                              <p>Tags:</p>
                              <span><a href="#">Fast Food Grill</a></span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
    </>
    )}

export default ProductItemDetails;