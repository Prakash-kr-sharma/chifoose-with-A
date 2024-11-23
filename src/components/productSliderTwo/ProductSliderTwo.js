import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay'; // Import Autoplay CSS
import 'swiper/css/effect-fade'; // Import Fade effect CSS
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
const ProductSliderTwo = ({ productData }) => {
    return (_jsx("div", { className: "best-seller-slider", children: _jsx(Swiper, { modules: [Navigation, Pagination, Autoplay], spaceBetween: 20, slidesPerView: 1, loop: true, autoplay: {
                delay: 5000, // Auto-slide every 5 seconds
                disableOnInteraction: false, // Continue autoplay even after user interaction
            }, navigation: true, pagination: { clickable: true }, breakpoints: {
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
            }, children: productData.map((product, index) => (_jsx(SwiperSlide, { children: _jsxs("div", { className: "inner-box-items", children: [_jsxs("div", { className: "inner-img", children: [_jsx("img", { src: product.image, alt: product.title, title: product.title, loading: "lazy" }), product.sale && _jsx("span", { className: "onsale", children: "Sale!" }), _jsx("div", { className: "item-price", children: _jsxs("h4", { children: [product.sale && (_jsxs("span", { className: "cross-price", children: [_jsx("span", { className: "woocommerce-Price-currencySymbol", children: "$" }), product.price.toFixed(2)] })), _jsxs("span", { className: "woocommerce-Price-amount amount", children: [_jsx("span", { className: "price-symobl", children: "$" }), product.discountedPrice.toFixed(2)] })] }) })] }), _jsxs("div", { className: "product-content text-center mt-5", children: [_jsx("h3", { className: "mb-4", children: _jsx("a", { href: product.link, children: product.title }) }), _jsx("a", { href: product.link, className: "secondary-button", children: "Add to Cart" })] })] }) }, index))) }) }));
};
export default ProductSliderTwo;
