import React from 'react';
import  testimonial from '@assets/images/testimonial/2.jpg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faCommentDots, faStarHalfStroke, faStarHalfAlt, faShareNodes, faUsers, faThumbsUp } from '@fortawesome/free-solid-svg-icons';

const CustomerDetailsComponent: React.FC = () => {
    return (
      <>
       <section className="product-overview-feedback section">
         <div className="container-fluid">
            <div className="heading-section text-center mb-5">
               <h2>What Customers Are Saying</h2>
            </div>
            <div className="row">
               <div className="col-lg-5 col-md-5 product-stikcy">
                  <div className="text-center">
                     <div className="d-flex align-items-baseline justify-content-center">
                        <span> <FontAwesomeIcon icon={faUsers} /></span>
                        <h5> Customrs reviwes</h5>
                     </div>
                     <h2>4.0</h2>
                     <div className="tab-className">
                        <ul className="d-flex gap-2 justify-content-center mb-2">
                           <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                           <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                           <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                           <li><a href="#"><FontAwesomeIcon icon={faStarHalfStroke} color="gold"/></a></li>
                           <li><a href="#"><FontAwesomeIcon icon={faStarHalfAlt} color="gold" /></a></li>
                        </ul>
                        <span>based on 15 reviews</span>
                     </div>
                  </div>
                  <div className="progres-bars-box">
                     <div className="d-flex align-items-baseline gap-3 mb-1">
                        <p>5 <a href="#"><FontAwesomeIcon icon={faStar} color="gold" className='ms-2'/></a></p>
                        <div className="progress">
                           <div className="progress-bar progress-bar1"></div>
                        </div>
                        <span>65%</span>
                     </div>
                     <div className="d-flex align-items-baseline gap-3 mb-1">
                        <p>4 <a href="#"><FontAwesomeIcon icon={faStar} color="gold" className='ms-2'/></a></p>
                        <div className="progress">
                           <div className="progress-bar progress-bar2"></div>
                        </div>
                        <span>22%</span>
                     </div>
                     <div className="d-flex align-items-baseline gap-3 mb-1">
                        <p>3 <a href="#"><FontAwesomeIcon icon={faStar} color="gold" className='ms-2'/></a></p>
                        <div className="progress">
                           <div className="progress-bar progress-bar3"></div>
                        </div>
                        <span>7%</span>
                     </div>
                     <div className="d-flex align-items-baseline gap-3 mb-1">
                        <p>2 <a href="#"><FontAwesomeIcon icon={faStar} color="gold" className='ms-2'/></a></p>
                        <div className="progress">
                           <div className="progress-bar progress-bar4"></div>
                        </div>
                        <span>4%</span>
                     </div>
                     <div className="d-flex align-items-baseline gap-3 mb-1">
                        <p>1 <a href="#"><FontAwesomeIcon icon={faStar} color="gold" className='ms-2'/></a></p>
                        <div className="progress">
                           <div className="progress-bar progress-bar5"></div>
                        </div>
                        <span>2%</span>
                     </div>
                  </div>
               </div>
               <div className="col-lg-7 col-md-7">
                  <div className="row">
                     <div className="col-lg-12 col-md-12">
                        <div className="privew-box mb-4">
                           <div className="tab-className d-flex gap-4 flex-wrap">
                              <div className="crazye">
                                 <img src={testimonial} alt="" />
                              </div>
                              <div>
                                 <div className="tab-className d-flex align-items-baseline justify-content-between">
                                    <div>
                                       <h4>Frank Garrent</h4>
                                       <span>28 oct, 2020</span>
                                    </div>
                                    <ul className="d-flex gap-2">
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    </ul>
                                 </div>
                                 <div className="deatels">
                                    <p>Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print, graphic or web designs. The passage is attributed to an unknown typesetter in the 15th century who is thought to have
                                       scrambled parts of Cicero's De Finibus Bonorum et Malorum for use in a type specimen book
                                    </p>
                                 </div>
                                 <div className="d-flex align-items-center justify-content-between share-tab">
                                    <ul>
                                       <li><a href=""><FontAwesomeIcon icon={faCommentDots} /> Reply </a></li>
                                       <li>
                                          <a href=""> <FontAwesomeIcon icon={faShareNodes} /> </a>
                                       </li>
                                    </ul>
                                    <p>10 <FontAwesomeIcon icon={faThumbsUp} /> </p>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                     <div className="col-lg-12 col-md-12">
                        <div className="privew-box mb-4">
                           <div className="tab-className d-flex gap-4 flex-wrap">
                              <div className="crazye">
                              <img src={testimonial} alt="" />
                              </div>
                              <div>
                                 <div className="tab-className d-flex align-items-baseline justify-content-between">
                                    <div>
                                       <h4>Bill Gates</h4>
                                       <span>26 oct, 2020</span>
                                    </div>
                                    <ul className="d-flex gap-2">
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    </ul>
                                 </div>
                                 <div className="deatels">
                                    <p>Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print, graphic or web designs. The passage is attributed to an unknown typesetter in the 15th century who is thought to have
                                       scrambled parts of Cicero's De Finibus Bonorum et Malorum for use in a type specimen book
                                    </p>
                                 </div>
                                 <div className="d-flex align-items-center justify-content-between share-tab">
                                    <ul>
                                       <li><a href=""><FontAwesomeIcon icon={faCommentDots} /> Reply </a></li>
                                       <li>
                                          <a href="">  <FontAwesomeIcon icon={faShareNodes} /> Share </a>
                                       </li>
                                    </ul>
                                    <p>16 <FontAwesomeIcon icon={faThumbsUp} /> </p>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                     <div className="col-lg-12 col-md-12">
                        <div className="privew-box">
                           <div className="tab-className d-flex gap-4 flex-wrap">
                              <div className="crazye">
                              <img src={testimonial} alt="" />
                              </div>
                              <div>
                                 <div className="tab-className d-flex align-items-baseline justify-content-between">
                                    <div>
                                       <h4>Frank Garrent</h4>
                                       <span>28 oct, 2020</span>
                                    </div>
                                    <ul className="d-flex gap-2">
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    </ul>
                                 </div>
                                 <div className="deatels">
                                    <p>Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print, graphic or web designs. The passage is attributed to an unknown typesetter in the 15th century who is thought to have
                                       scrambled parts of Cicero's De Finibus Bonorum et Malorum for use in a type specimen book
                                    </p>
                                 </div>
                                 <div className="d-flex align-items-center justify-content-between share-tab">
                                    <ul>
                                       <li><a href=""><FontAwesomeIcon icon={faCommentDots} /> Reply </a></li>
                                       <li>
                                          <a href="">  <FontAwesomeIcon icon={faShareNodes} /> Share </a>
                                       </li>
                                    </ul>
                                    <p>10 <FontAwesomeIcon icon={faThumbsUp} /> </p>
                                 </div>
                                 <div className="reply-box-tab mt-3">
                                    <p>Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print, graphic or web designs. The passage is attributed to an unknown typesetter in the 15th century.</p>
                                    <ul>
                                       <li><a href="#">Cancel</a></li>
                                       <li><a href="#" className="reply-btn">Reply</a></li>
                                    </ul>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                     <div className="col-lg-12 col-md-12">
                        <div className="privew-box mb-4">
                           <div className="tab-className d-flex gap-4 flex-wrap">
                              <div className="crazye">
                              <img src={testimonial} alt="" />
                              </div>
                              <div>
                                 <div className="tab-className d-flex align-items-baseline justify-content-between">
                                    <div>
                                       <h4>Frank Garrent</h4>
                                       <span>28 oct, 2020</span>
                                    </div>
                                    <ul className="d-flex gap-2">
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    </ul>
                                 </div>
                                 <div className="deatels">
                                    <p>Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print, graphic or web designs. The passage is attributed to an unknown typesetter in the 15th century who is thought to have
                                       scrambled parts of Cicero's De Finibus Bonorum et Malorum for use in a type specimen book
                                    </p>
                                 </div>
                                 <div className="d-flex align-items-center justify-content-between share-tab">
                                    <ul>
                                       <li><a href=""><FontAwesomeIcon icon={faCommentDots} /> Reply </a></li>
                                       <li>
                                          <a href="">  <FontAwesomeIcon icon={faShareNodes} /> Share </a>
                                       </li>
                                    </ul>
                                    <p>10 <FontAwesomeIcon icon={faThumbsUp} /> </p>
                                 </div>
                                 <div className="reply-box-tab mt-3">
                                    <p>Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print, graphic or web designs. The passage is attributed to an unknown typesetter in the 15th century.</p>
                                    <ul>
                                       <li><a href="#">Cancel</a></li>
                                       <li><a href="#" className="reply-btn">Reply</a></li>
                                    </ul>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                     <div className="col-lg-12 col-md-12">
                        <div className="privew-box">
                           <div className="tab-className d-flex gap-4 flex-wrap">
                              <div className="crazye">
                              <img src={testimonial} alt="" />
                              </div>
                              <div>
                                 <div className="tab-className d-flex align-items-baseline justify-content-between">
                                    <div>
                                       <h4>Frank Garrent</h4>
                                       <span>28 oct, 2020</span>
                                    </div>
                                    <ul className="d-flex gap-2">
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faStar} color="gold"/></a></li>
                                    </ul>
                                 </div>
                                 <div className="deatels">
                                    <p>Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print, graphic or web designs. The passage is attributed to an unknown typesetter in the 15th century who is thought to have
                                       scrambled parts of Cicero's De Finibus Bonorum et Malorum for use in a type specimen book
                                    </p>
                                 </div>
                                 <div className="d-flex align-items-center justify-content-between share-tab">
                                    <ul>
                                       <li><a href=""><FontAwesomeIcon icon={faCommentDots} /> Reply </a></li>
                                       <li>
                                          <a href="">  <FontAwesomeIcon icon={faShareNodes} /> Share </a>
                                       </li>
                                    </ul>
                                    <p>10 <FontAwesomeIcon icon={faThumbsUp} /> </p>
                                 </div>
                                 <div className="reply-box-tab mt-3">
                                    <p>Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print, graphic or web designs. The passage is attributed to an unknown typesetter in the 15th century.</p>
                                    <ul>
                                       <li><a href="#">Cancel</a></li>
                                       <li><a href="#" className="reply-btn">Reply</a></li>
                                    </ul>
                                 </div>
                              </div>
                           </div>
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

export default CustomerDetailsComponent;
