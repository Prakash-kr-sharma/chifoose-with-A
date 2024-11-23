import React from "react";
import CustomerDetailsComponent from "./CustomerReview";
import BestSellerComponent from "@components/bestseller/BestSeller";

const ProductDetailsPage: React.FC = () => {
  return (
    <>
      <BestSellerComponent />
      <CustomerDetailsComponent />
    </>
  );
};

export default ProductDetailsPage;
