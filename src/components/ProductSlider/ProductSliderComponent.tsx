import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination } from 'swiper/modules';

interface SliderData {
  image: string;
  heading: string;
  text: string;
  buttonLink: string;
}

interface ProductSliderProps {
  imageData: SliderData[]; // Array of slide data objects
  slidesPerView?: number | number[]; // Number of slides to show per view
  spaceBetween?: number; // Space between slides
  autoplay?: boolean; // Enable autoplay
  loop?: boolean; // Enable loop
  navigation?: boolean; // Enable navigation arrows
  pagination?: boolean; // Enable pagination dots
  breakpoints?: { [key: number]: { slidesPerView?: number, spaceBetween?: number } }; // Breakpoints configuration
  effect?: string; // Transition effect ('slide', 'fade', etc.)
}

const ProductSlider: React.FC<ProductSliderProps> = ({
  imageData,
  slidesPerView = 2,
  spaceBetween = 20,
  autoplay = false,
  loop = true,
  navigation = true,
  pagination = false,
  breakpoints = {},
  effect = 'slide',
}) => {

  const handleSlideChange = () => {
    console.log('Slide changed');
  };

  const handleSwiperInit = (swiper: any) => {
    console.log('Swiper initialized:', swiper);
  };

  return (
    <div className="banner--section">
      <Swiper
        modules={[Navigation, Pagination]}
        className="mySwiper"
        spaceBetween={spaceBetween}
        slidesPerView={slidesPerView as number}
        autoplay={autoplay ? { delay: 3000, disableOnInteraction: false } : undefined}
        loop={loop}
        onSlideChange={handleSlideChange}
        onSwiper={handleSwiperInit}
        breakpoints={breakpoints}
        effect={effect}
        navigation={navigation}
        pagination={pagination ? { clickable: true } : false}
      >
        {imageData.map((slide, index) => (
          <SwiperSlide key={index}>
         <div className="row">
                <div className="col-lg-4 col-md-4">
                  <div className="forth-img forth-img-box">
                    <img src={slide.image} alt="" />
                  </div>
                </div>
                <div className="col-lg-8 col-md-8 mt-3">
                  <div className="forth-para forth-para-box">
                    <a href="#" className="menu-item-name">
                      Amazin’ Glazin’
                    </a>
                    <p>
                      Lollipop dessert donut marzipan cookie bonbon sesame snaps
                      chocolate.
                    </p>
                    <div className="forth-paragra">
                      <p>
                        <del>₹25.00</del>
                        <span> ₹15.00</span>
                      </p>
                    </div>
                    <div className="button-group">
                      <a href="#" className="primary-button">
                        ORDER NOW
                      </a>
                    </div>
                  </div>
                </div>
              </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ProductSlider;
