import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay'; // Import Autoplay CSS
import 'swiper/css/effect-fade'; // Import Fade effect CSS
import { Navigation, Autoplay, EffectFade } from 'swiper/modules';
const MainSlider = ({ imageData }) => {
    const handleSlideChange = () => {
        console.log('Slide changed');
    };
    const handleSwiperInit = (swiper) => {
        console.log('Swiper initialized:', swiper);
    };
    return (_jsx("div", { className: "banner--section", children: _jsx(Swiper, { navigation: true, modules: [Navigation, Autoplay, EffectFade], className: "mySwiper", spaceBetween: 50, slidesPerView: 1, onSlideChange: handleSlideChange, onSwiper: handleSwiperInit, loop: true, autoplay: {
                delay: 5000, // Delay of 5 seconds (5000ms)
                disableOnInteraction: true, // Allows autoplay even after user interaction
            }, effect: "fade" // Apply the fade effect
            , fadeEffect: {
                crossFade: true, // Ensures the fade effect happens between two slides without a hard cut
            }, speed: 1000, children: imageData.map((slide, index) => (_jsxs(SwiperSlide, { className: "inner-slider-banner", children: [_jsx("div", { className: "banner-image-blog", children: _jsx("img", { src: slide.image, alt: `Banner ${index + 1}` }) }), _jsx("div", { children: _jsx("div", { className: "inner-box text-center position-relative", children: _jsxs("div", { className: "main-title", children: [_jsx("h1", { className: "text-white", children: slide.heading }), _jsx("p", { className: "text-white mt-4 font-22 mb-4", children: slide.text }), _jsx("div", { className: "button-group mt-5", children: _jsx("a", { href: slide.buttonLink, className: "primary-button", children: "ORDER NOW" }) })] }) }) })] }, index))) }) }));
};
export default MainSlider;
