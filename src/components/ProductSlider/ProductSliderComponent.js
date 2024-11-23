import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination } from 'swiper/modules';
const ProductSlider = ({ imageData, slidesPerView = 2, spaceBetween = 20, autoplay = false, loop = true, navigation = true, pagination = false, breakpoints = {}, effect = 'slide', }) => {
    const handleSlideChange = () => {
        console.log('Slide changed');
    };
    const handleSwiperInit = (swiper) => {
        console.log('Swiper initialized:', swiper);
    };
    return (_jsx("div", { className: "banner--section", children: _jsx(Swiper, { modules: [Navigation, Pagination], className: "mySwiper", spaceBetween: spaceBetween, slidesPerView: slidesPerView, autoplay: autoplay ? { delay: 3000, disableOnInteraction: false } : undefined, loop: loop, onSlideChange: handleSlideChange, onSwiper: handleSwiperInit, breakpoints: breakpoints, effect: effect, navigation: navigation, pagination: pagination ? { clickable: true } : false, children: imageData.map((slide, index) => (_jsx(SwiperSlide, { children: _jsxs("div", { className: "row", children: [_jsx("div", { className: "col-lg-4 col-md-4", children: _jsx("div", { className: "forth-img forth-img-box", children: _jsx("img", { src: slide.image, alt: "" }) }) }), _jsx("div", { className: "col-lg-8 col-md-8 mt-3", children: _jsxs("div", { className: "forth-para forth-para-box", children: [_jsx("a", { href: "#", className: "menu-item-name", children: "Amazin\u2019 Glazin\u2019" }), _jsx("p", { children: "Lollipop dessert donut marzipan cookie bonbon sesame snaps chocolate." }), _jsx("div", { className: "forth-paragra", children: _jsxs("p", { children: [_jsx("del", { children: "\u20B925.00" }), _jsx("span", { children: " \u20B915.00" })] }) }), _jsx("div", { className: "button-group", children: _jsx("a", { href: "#", className: "primary-button", children: "ORDER NOW" }) })] }) })] }) }, index))) }) }));
};
export default ProductSlider;
