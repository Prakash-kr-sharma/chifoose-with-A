import React from "react";
import CustomerDetailsComponent from "./CustomerReview";
import BestSellerComponent from "@components/bestseller/BestSeller";
import ProductItemDetails from "./ProductItemDetails";

const ProductDetailsPage: React.FC = () => {
  return (
    <>
     <ProductItemDetails />
      <BestSellerComponent />
      <CustomerDetailsComponent />
    </>
  );
};

export default ProductDetailsPage;
