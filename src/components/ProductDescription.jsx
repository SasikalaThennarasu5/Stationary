// src/components/ProductDescription.jsx
import React from "react";

const ProductDescription = ({ product }) => {
  if (!product) {
    return <p className="text-red-500">Product not found!</p>;
  }

  return (
    <div className="p-6">
      <img
        src={product.image}
        alt={product.name}
        className="w-64 h-64 object-contain mx-auto mb-6"
      />
      <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
      <p className="text-gray-600 mb-2">{product.category}</p>
      <p className="text-lg font-semibold text-blue-600 mb-4">
        ₹{product.price}
      </p>
      <p className="text-gray-700">{product.description}</p>
    </div>
  );
};

export default ProductDescription;
