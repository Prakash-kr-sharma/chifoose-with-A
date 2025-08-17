import React from "react";
import CustomerDetailsComponent from "./CustomerReview";
import BestSellerComponent from "@components/bestseller/BestSeller";
import ProductItemDetails from "./ProductItemDetails";
import offer1 from "@assets/images/offer/banner-1.jpg";
import ProductImageGallery from "./ProductImageGallery";

const ProductDetailsPage: React.FC = () => {

  const productImages = [
    "https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg",
    "	http://localhost:5173/src/assets/images/cake/decorated-chocolate-truffle-cake-half-kg-eggless_1.webp",
    "https://nouthemes.net/html/bakery/images/cake/img-cake-12.jpg",
    offer1,
    "https://nouthemes.net/html/bakery/images/cake/img-cake-12.jpg",
    "http://localhost:5173/src/assets/images/cake/decorated-chocolate-truffle-cake-half-kg-eggless_1.webp",
    "https://nouthemes.net/html/bakery/images/cake/img-cake-12.jpg",
    "	http://localhost:5173/src/assets/images/cake/decorated-chocolate-truffle-cake-half-kg-eggless_1.webp",
    "https://nouthemes.net/html/bakery/images/cake/img-cake-12.jpg",
    "https://nouthemes.net/html/bakery/images/cake/img-cake-10.jpg"
  ];
  return (
    <>
      <div className="container-fluid">
        <div className="row ">
          <div className="col-lg-6 col-md-12 col-sm-12  sticky-gallery">
          <ProductImageGallery images={productImages} />
          </div>
          <div className="col-lg-6 col-md-12 col-sm-12 ">
          <ProductItemDetails />
          </div>
        </div>
      </div>
      <BestSellerComponent />
      <CustomerDetailsComponent />
    </>
  );
};

export default ProductDetailsPage;
