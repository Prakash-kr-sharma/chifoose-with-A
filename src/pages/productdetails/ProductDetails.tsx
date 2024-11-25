import React from "react";
import CustomerDetailsComponent from "./CustomerReview";
import BestSellerComponent from "@components/bestseller/BestSeller";
import ProductItemDetails from "./ProductItemDetails";
import SideBySideMagnifier from "@components/image-magnifier/ImageMagnifier";
import offer1 from '@assets/images/offer/banner-1.jpg';

const ProductDetailsPage: React.FC = () => {
  const imageSrc = 'https://nouthemes.net/html/bakery/images/cake/img-cake-12.jpg';
  return (
    <>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <SideBySideMagnifier imageSrc={imageSrc} zoomScale={5} />
        <SideBySideMagnifier imageSrc={offer1} zoomScale={5} />
      </div>
     {/* <ProductItemDetails /> */}
      <BestSellerComponent />
      <CustomerDetailsComponent />
    </>
  );
};

export default ProductDetailsPage;
