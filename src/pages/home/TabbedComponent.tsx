import React, { useState } from "react";

interface Product {
  id: number;
  name: string;
  category: string;
  image: string;
  price: string;
  salePrice: string;
}

const TabbedComponent: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  // Sample product data
  const products: Product[] = [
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
    {
      id: 5,
      name: "Cupcake Builder",
      category: "cake",
      image: "https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg",
      price: "$20.00",
      salePrice: "$18.00",
    },
    {
      id: 6,
      name: "Cupcake Builder",
      category: "burger",
      image: "https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg",
      price: "$20.00",
      salePrice: "$18.00",
    },
    {
      id: 7,
      name: "Cupcake Builder",
      category: "cake",
      image: "https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg",
      price: "$20.00",
      salePrice: "$18.00",
    },
    // Add more products as needed
  ];

  const handleMenuClick = (category: string) => {
    setActiveCategory(category);
  };

  // Filter products based on the active category
  const filteredProducts = activeCategory === "all" ? products : products.filter(product => product.category === activeCategory);

  return (
    <>
    <section className="product-data-fillter section">
      <div className="container-fluid">
        <div className="heading text-center">
          <h2>Our Menu</h2>
        </div>
        <div className="row">
          <div className="col-12">
            <ul id="filterOptions" className="d-flex align-items-center main-div gap-4 flex-wrap">
              <li className={activeCategory === "all" ? "active" : ""}>
                <a onClick={() => handleMenuClick("all")} className="all primary-button cursor-pointer">
                  All
                </a>
              </li>
              <li className={activeCategory === "burger" ? "active" : ""}>
                <a onClick={() => handleMenuClick("burger")} className="burger primary-button cursor-pointer">
                  Burger
                </a>
              </li>
              <li className={activeCategory === "pizza" ? "active" : ""}>
                <a onClick={() => handleMenuClick("pizza")} className="pizza primary-button cursor-pointer">
                  Pizza
                </a>
              </li>
              <li className={activeCategory === "cake" ? "active" : ""}>
                <a onClick={() => handleMenuClick("cake")} className="cake primary-button cursor-pointer">
                  Cake
                </a>
              </li>
            </ul>

            <div id="ourHolder" className="Sweet-Cupcakes">
              <div className="row justify-content-center">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="col-4 width-20">
                    <div className={`item ${product.category}`}>
                      <div className="inner-box-items">
                        <div className="inner-img">
                          <img src={product.image} alt={product.name} title={product.name} loading="lazy" />
                          <span className="onsale">Sale!</span>
                          <div className="item-price">
                            <h4>
                              <span className="cross-price">
                                <del>{product.price}</del>
                              </span>
                              <span className="woocommerce-Price-amount amount">
                                <span className="price-symbol">{product.salePrice}</span>
                              </span>
                            </h4>
                          </div>
                        </div>
                        <div className="product-content text-center mt-5">
                          <h3 className="mb-4">
                            <a href="#">{product.name}</a>
                          </h3>
                          <a href="#" className="secondary-button">
                            Add to Cart
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default TabbedComponent;
