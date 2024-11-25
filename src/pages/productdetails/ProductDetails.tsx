import React from "react";
import CustomerDetailsComponent from "./CustomerReview";
import BestSellerComponent from "@components/bestseller/BestSeller";
import ProductItemDetails from "./ProductItemDetails";
import SideBySideMagnifier from "@components/image-magnifier/ImageMagnifier";
import offer1 from "@assets/images/offer/banner-1.jpg";
import ProductImageGallery from "./ProductImageGallery";

const ProductDetailsPage: React.FC = () => {
  const imageSrc =
    "https://nouthemes.net/html/bakery/images/cake/img-cake-12.jpg";
  const productImages = [
    "https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg",
    "	http://localhost:5173/src/assets/images/cake/decorated-chocolate-truffle-cake-half-kg-eggless_1.webp",
    "https://nouthemes.net/html/bakery/images/cake/img-cake-12.jpg",
    "	http://localhost:5173/src/assets/images/cake/decorated-chocolate-truffle-cake-half-kg-eggless_1.webp",
    "https://nouthemes.net/html/bakery/images/cake/img-cake-12.jpg",
    "http://localhost:5173/src/assets/images/cake/decorated-chocolate-truffle-cake-half-kg-eggless_1.webp",
    "https://nouthemes.net/html/bakery/images/cake/img-cake-12.jpg",
    "	http://localhost:5173/src/assets/images/cake/decorated-chocolate-truffle-cake-half-kg-eggless_1.webp",
    "https://nouthemes.net/html/bakery/images/cake/img-cake-12.jpg",
  ];
  return (
    <>
      <ProductImageGallery images={productImages} />
      {/* <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <SideBySideMagnifier imageSrc={imageSrc} zoomScale={5} />
        <SideBySideMagnifier imageSrc={offer1} zoomScale={5} />
      </div> */}
      {/* <ProductItemDetails /> */}
      <BestSellerComponent />
      <CustomerDetailsComponent />
    </>
  );
};

export default ProductDetailsPage;
