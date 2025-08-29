// src/components/ProductCard.jsx
import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="border rounded-lg shadow-sm p-4 flex flex-col hover:shadow-lg transition duration-300">
      {/* Product Image */}
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-contain mb-4"
        />
      </Link>

      {/* Product Info */}
      <Link to={`/product/${product.id}`}>
        <h3 className="text-lg font-semibold mb-1 hover:text-blue-600 transition">
          {product.name}
        </h3>
      </Link>
      <p className="text-gray-600 mb-2">{product.category}</p>
      <p className="text-lg font-bold text-blue-600">₹{product.price}</p>

      {/* Add to Cart */}
      <button
        onClick={() => onAddToCart(product)} // 👈 pass product correctly
        className="mt-3 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
