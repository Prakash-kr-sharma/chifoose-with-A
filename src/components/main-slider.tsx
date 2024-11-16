import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import mainbanner from '@assets/images/banner/main-banner.jpg';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

const MainSlider: React.FC = () => {
  const handleSlideChange = () => {
    console.log('Slide changed');
  };

  const handleSwiperInit = (swiper: any) => {
    console.log(swiper);
  };

  return (
    <>
      <Swiper navigation={true} modules={[Navigation]} className="mySwiper"
       spaceBetween={50}   // Space between slides
       slidesPerView={1}   // Number of slides to show at once
       onSlideChange={handleSlideChange}  // Callback for slide change event
       onSwiper={handleSwiperInit}        // Callback for Swiper initialization event
       loop={true}
        >
      <SwiperSlide>
        <img src={mainbanner} alt="Slide 1" />
      </SwiperSlide>
      <SwiperSlide>
      <img src={mainbanner} alt="Slide 3" />
      </SwiperSlide>
      <SwiperSlide>
        <img src={mainbanner} alt="Slide 3" />
      </SwiperSlide>
      </Swiper>
    </>
  );
};

export default MainSlider;
