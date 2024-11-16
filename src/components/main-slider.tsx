import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

interface SliderData {
  image: string;
  heading: string;
  text: string;
  buttonLink: string;
}

interface MainSliderProps {
  imageData: SliderData[]; // Array of slide data objects
}

const MainSlider: React.FC<MainSliderProps> = ({ imageData }) => {

  const handleSlideChange = () => {
    console.log('Slide changed');
  };

  const handleSwiperInit = (swiper: any) => {
    console.log('Swiper initialized:', swiper);
  };

  return (
    <div className="banner--section">
      <Swiper
        navigation={true}
        modules={[Navigation]}
        className="mySwiper"
        spaceBetween={50}
        slidesPerView={1}
        onSlideChange={handleSlideChange}
        onSwiper={handleSwiperInit}
        loop={true}
      >
        {imageData.map((slide, index) => (
          <SwiperSlide key={index} className="inner-slider-banner">
            <div className="banner-image-blog">
              <img src={slide.image} alt={`Banner ${index + 1}`} />
            </div>
            <div>
              <div className="inner-box text-center position-relative">
                <div className="main-title">
                  <h1 className="text-white">{slide.heading}</h1>
                  <p className="text-white mt-4 font-22 mb-4">{slide.text}</p>
                  <div className="button-group mt-5">
                    <a href={slide.buttonLink} className="primary-button">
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

export default MainSlider;