import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import ProductSliderTwo from "@components/productSliderTwo/ProductSliderTwo";
const SectionFirstComponent = () => {
    const productData = [
        {
            image: 'https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg',
            sale: true,
            price: 20.00,
            discountedPrice: 18.00,
            title: 'Cake Builder',
            link: '#',
        },
        {
            image: 'https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg',
            sale: false,
            price: 25.00,
            discountedPrice: 25.00,
            title: 'Cupcake Master',
            link: '#',
        },
        {
            image: 'https://via.placeholder.com/300',
            sale: true,
            price: 15.00,
            discountedPrice: 12.00,
            title: 'Chocolate Delight',
            link: '#',
        },
        {
            image: 'https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg',
            sale: true,
            price: 20.00,
            discountedPrice: 18.00,
            title: 'Cake Builder',
            link: '#',
        },
        {
            image: 'https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg',
            sale: false,
            price: 25.00,
            discountedPrice: 25.00,
            title: 'Cupcake Master',
            link: '#',
        },
        {
            image: 'https://via.placeholder.com/300',
            sale: true,
            price: 15.00,
            discountedPrice: 12.00,
            title: 'Chocolate Delight',
            link: '#',
        },
        {
            image: 'https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg',
            sale: true,
            price: 20.00,
            discountedPrice: 18.00,
            title: 'Cake Builder',
            link: '#',
        },
        {
            image: 'https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg',
            sale: false,
            price: 25.00,
            discountedPrice: 25.00,
            title: 'Cupcake Master',
            link: '#',
        },
        {
            image: 'https://via.placeholder.com/300',
            sale: true,
            price: 15.00,
            discountedPrice: 12.00,
            title: 'Chocolate Delight',
            link: '#',
        },
        // Add more products here if needed
    ];
    return (_jsx(_Fragment, { children: _jsx("section", { className: "mt-4 Sweet-Cupcakes", children: _jsx("div", { className: "container-fluid", children: _jsxs("div", { className: "row", children: [_jsxs("div", { className: "col-md-12 col-lg-12 mb-3 text-center", children: [_jsx("h4", { children: "Sweet Cupcakes" }), _jsx("h2", { className: "ps-section__title ps-section__title--full", children: "BEST SELLER" })] }), _jsx(ProductSliderTwo, { productData: productData })] }) }) }) }));
};
export default SectionFirstComponent;
