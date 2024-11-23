import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay'; // Import Autoplay CSS
import 'swiper/css/effect-fade'; // Import Fade effect CSS
import { Navigation, Autoplay, Pagination  } from 'swiper/modules';

interface ProductData {
    image: string;
    sale: boolean;
    price: number;
    discountedPrice: number;
    title: string;
    link: string;
  }

  interface ProductSliderTwoProps {
    productData: ProductData[]; // Array of product data
  }

const ProductSliderTwo: React.FC<ProductSliderTwoProps> = ({ productData }) => {
  return (
    <div className="best-seller-slider">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20} // Space between slides
        slidesPerView={1} // Default to 1 slide visible on small screens
        loop={true} // Enable looping
        autoplay={{
          delay: 5000, // Auto-slide every 5 seconds
          disableOnInteraction: false, // Continue autoplay even after user interaction
        }}
        navigation={true} // Enable navigation buttons
        pagination={{ clickable: true }} // Enable pagination dots
        breakpoints={{
          320: {
            slidesPerView: 1, // 1 slide visible on mobile devices
            spaceBetween: 10,
          },
          576: {
            slidesPerView: 2, // 2 slides visible on small tablets
            spaceBetween: 15,
          },
          768: {
            slidesPerView: 3, // 3 slides visible on medium tablets
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 4, // 4 slides visible on larger tablets and desktops
            spaceBetween: 30,
          },
          1200: {
            slidesPerView: 5, // 5 slides visible on larger screens
            spaceBetween: 40,
          },
        }}
      >
        {productData.map((product, index) => (
          <SwiperSlide key={index}>
            <div className="inner-box-items">
              <div className="inner-img">
                <img
                  src={product.image}
                  alt={product.title}
                  title={product.title}
                  loading="lazy"
                />
                {product.sale && <span className="onsale">Sale!</span>}
                <div className="item-price">
                  <h4>
                    {product.sale && (
                      <span className="cross-price">
                        <span className="woocommerce-Price-currencySymbol">$</span>
                        {product.price.toFixed(2)}
                      </span>
                    )}
                    <span className="woocommerce-Price-amount amount">
                      <span className="price-symobl">$</span>
                      {product.discountedPrice.toFixed(2)}
                    </span>
                  </h4>
                </div>
              </div>
              <div className="product-content text-center mt-5">
                <h3 className="mb-4">
                  <a href={product.link}>{product.title}</a>
                </h3>
                <a href={product.link} className="secondary-button">
                  Add to Cart
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ProductSliderTwo;
