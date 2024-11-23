import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
const TabbedComponent = () => {
    const [activeCategory, setActiveCategory] = useState("all");
    // Sample product data
    const products = [
        {
            id: 1,
            name: "Cake Builder",
            category: "cake",
            image: "https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg",
            price: "$20.00",
            salePrice: "$18.00",
        },
        {
            id: 2,
            name: "Pizza Builder",
            category: "pizza",
            image: "https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg",
            price: "$20.00",
            salePrice: "$18.00",
        },
        {
            id: 3,
            name: "Burger Builder",
            category: "burger",
            image: "https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg",
            price: "$20.00",
            salePrice: "$18.00",
        },
        {
            id: 4,
            name: "Cupcake Builder",
            category: "cake",
            image: "https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg",
            price: "$20.00",
            salePrice: "$18.00",
        },
        // Add more products as needed
    ];
    const handleMenuClick = (category) => {
        setActiveCategory(category);
    };
    // Filter products based on the active category
    const filteredProducts = activeCategory === "all" ? products : products.filter(product => product.category === activeCategory);
    return (_jsxs(_Fragment, { children: [_jsx("h2", { children: "Our Menu" }), _jsx("section", { className: "product-data-fillter section", children: _jsxs("div", { className: "container-fluid", children: [_jsx("div", { className: "heading text-center", children: _jsx("h2", { children: "Our Menu" }) }), _jsx("div", { className: "row", children: _jsxs("div", { className: "col-12", children: [_jsxs("ul", { id: "filterOptions", className: "d-flex align-items-center main-div gap-4 flex-wrap", children: [_jsx("li", { className: activeCategory === "all" ? "active" : "", children: _jsx("a", { href: "#", onClick: () => handleMenuClick("all"), className: "all primary-button", children: "All" }) }), _jsx("li", { className: activeCategory === "burger" ? "active" : "", children: _jsx("a", { href: "#", onClick: () => handleMenuClick("burger"), className: "burger primary-button", children: "Burger" }) }), _jsx("li", { className: activeCategory === "pizza" ? "active" : "", children: _jsx("a", { href: "#", onClick: () => handleMenuClick("pizza"), className: "pizza primary-button", children: "Pizza" }) }), _jsx("li", { className: activeCategory === "cake" ? "active" : "", children: _jsx("a", { href: "#", onClick: () => handleMenuClick("cake"), className: "cake primary-button", children: "Cake" }) })] }), _jsx("div", { id: "ourHolder", className: "Sweet-Cupcakes", children: _jsx("div", { className: "row justify-content-center", children: filteredProducts.map((product) => (_jsx("div", { className: "col-4 width-20", children: _jsx("div", { className: `item ${product.category}`, children: _jsxs("div", { className: "inner-box-items", children: [_jsxs("div", { className: "inner-img", children: [_jsx("img", { src: product.image, alt: product.name, title: product.name, loading: "lazy" }), _jsx("span", { className: "onsale", children: "Sale!" }), _jsx("div", { className: "item-price", children: _jsxs("h4", { children: [_jsx("span", { className: "cross-price", children: _jsx("del", { children: product.price }) }), _jsx("span", { className: "woocommerce-Price-amount amount", children: _jsx("span", { className: "price-symbol", children: product.salePrice }) })] }) })] }), _jsxs("div", { className: "product-content text-center mt-5", children: [_jsx("h3", { className: "mb-4", children: _jsx("a", { href: "#", children: product.name }) }), _jsx("a", { href: "#", className: "secondary-button", children: "Add to Cart" })] })] }) }) }, product.id))) }) })] }) })] }) })] }));
};
export default TabbedComponent;
