import React from "react";
import Navbar from "../Components/Navbar";
import ProductGrid from "../Components/ProductGrid";
import { useParams } from "react-router-dom";

const Category = () => {
  const { slug } = useParams();
  return (
    <div>
      <Navbar />
      <ProductGrid slug={slug} />
    </div>
  );
};

export default Category;