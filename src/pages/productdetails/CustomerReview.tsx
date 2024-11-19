import React from 'react';
import  testimonial from '@assets/images/testimonial/2.jpg'

interface ReviewProps {
    reviewerName: string;
    date: string;
    reviewText: string;
    likes: number;
    rating: number;
}

interface ProgressBarProps {
    rating: number;
    percentage: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ rating, percentage }) => (
    <div className="d-flex align-items-baseline gap-3 mb-1">
        <p>{rating} <a href="#"><i className="fa-sharp fa-solid fa-star ms-2"></i></a></p>
        <div className="progress">
            <div className={`progress-bar progress-bar${rating}`} style={{ width: `${percentage}%` }}></div>
        </div>
        <span>{percentage}%</span>
    </div>
);

const ReviewItem: React.FC<ReviewProps> = ({ reviewerName, date, reviewText, likes, rating }) => (
    <div className="privew-box mb-4">
        <div className="tab-class d-flex gap-4 flex-wrap">
            <div className="crazye">
                <img src={testimonial} alt={reviewerName} />
            </div>
            <div>
                <div className="tab-class d-flex align-items-baseline justify-content-between">
                    <div>
                        <h4>{reviewerName}</h4>
                        <span>{date}</span>
                    </div>
                    <ul className="d-flex gap-2">
                        {Array.from({ length: 5 }, (_, index) => (
                            <li key={index}>
                                <a href="#">
                                    <i className={`fa-sharp fa-solid fa-star ${index < rating ? 'filled' : ''}`}></i>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="details">
                    <p>{reviewText}</p>
                </div>
                <div className="d-flex align-items-center justify-content-between share-tab">
                    <ul>
                        <li><a href="#"><i className="fa-regular fa-comment-dots"></i> Reply </a></li>
                        <li><a href="#"><i className="fa-solid fa-share-nodes"></i> Share </a></li>
                    </ul>
                    <p>{likes} <i className="fa-solid fa-thumbs-up"></i></p>
                </div>
                <div className="reply-box-tab mt-3">
                    <p>{reviewText}</p>
                    <ul>
                        <li><a href="#">Cancel</a></li>
                        <li><a href="#" className="reply-btn">Reply</a></li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
);

const CustomerDetailsComponent: React.FC = () => {
    return (
        <section className="product-overview-feedback section">
            <div className="container-fluid">
                <div className="heading-section text-center mb-5">
                    <h2>What Customers Are Saying</h2>
                </div>

                <div className="row">
                    {/* Left Section with Customer Review Summary */}
                    <div className="col-lg-5 col-md-5 product-sticky">
                        <div className="text-center">
                            <div className="d-flex align-items-baseline justify-content-center">
                                <span><i className="fa-solid fa-users me-2"></i></span>
                                <h5>Customer Reviews</h5>
                            </div>
                            <h2>4.0</h2>
                            <div className="tab-class">
                                <ul className="d-flex gap-2 justify-content-center mb-2">
                                    <li><a href="#"><i className="fa-sharp fa-solid fa-star"></i></a></li>
                                    <li><a href="#"><i className="fa-sharp fa-solid fa-star"></i></a></li>
                                    <li><a href="#"><i className="fa-sharp fa-solid fa-star"></i></a></li>
                                    <li><a href="#"><i className="fa-solid fa-star-half-stroke"></i></a></li>
                                    <li><a href="#"><i className="fa-sharp fa-solid fa-star"></i></a></li>
                                </ul>
                                <span>based on 23 reviews</span>
                            </div>
                        </div>
                        <div className="progress-bars-box">
                            <ProgressBar rating={5} percentage={65} />
                            <ProgressBar rating={4} percentage={22} />
                            <ProgressBar rating={3} percentage={7} />
                            <ProgressBar rating={2} percentage={4} />
                            <ProgressBar rating={1} percentage={2} />
                        </div>
                    </div>

                    {/* Right Section with Customer Reviews */}
                    <div className="col-lg-7 col-md-7">
                        <div className="row">
                            <div className="col-lg-12 col-md-12">
                                <ReviewItem
                                    reviewerName="Frank Garrent"
                                    date="28 Oct, 2020"
                                    reviewText="Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print, graphic or web designs."
                                    likes={10}
                                    rating={5}
                                />
                            </div>

                            <div className="col-lg-12 col-md-12">
                                <ReviewItem
                                    reviewerName="Bill Gates"
                                    date="26 Oct, 2020"
                                    reviewText="Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print, graphic or web designs."
                                    likes={16}
                                    rating={5}
                                />
                            </div>

                            <div className="col-lg-12 col-md-12">
                                <ReviewItem
                                    reviewerName="Frank Garrent"
                                    date="28 Oct, 2020"
                                    reviewText="Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print, graphic or web designs."
                                    likes={10}
                                    rating={4}
                                />
                            </div>

                            <div className="col-lg-12 col-md-12">
                                <ReviewItem
                                    reviewerName="Alice Johnson"
                                    date="24 Oct, 2020"
                                    reviewText="Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print, graphic or web designs."
                                    likes={8}
                                    rating={4}
                                />
                            </div>

                            <div className="col-lg-12 col-md-12">
                                <ReviewItem
                                    reviewerName="Jane Smith"
                                    date="22 Oct, 2020"
                                    reviewText="Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print, graphic or web designs."
                                    likes={12}
                                    rating={5}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CustomerDetailsComponent;
