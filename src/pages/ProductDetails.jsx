// src/pages/ProductDetails.jsx
import React, { useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import ProductData from "../data/ProductData";
import { CartContext } from "../context/CartContext"; // ✅ make sure path is correct

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const product = ProductData.find((item) => item.id === parseInt(id));

  const handleBuyNow = () => {
    navigate("/billing", { state: { product } }); 
  };

  

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-red-600">Product Not Found</h2>
        <Link to="/shop" className="text-[#097AFA] underline mt-4 block">
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <section className="w-full bg-white py-10 px-6 md:px-20 font-['Roboto']">
      <div className="max-w-6xl mx-auto">
        {/* Product Header */}
        <h1 className="text-3xl font-bold text-[#097AFA] mb-8">
          Product Description
        </h1>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Side - Image */}
          <div className="bg-[#F2F6FF] p-6 rounded-xl shadow">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-80 object-contain"
            />
            <p className="mt-4 text-lg font-semibold">{product.name}</p>
            <p className="text-gray-700">₹ {product.price}</p>

          {product.bulkOption && (
  <p className="text-md text-gray-600 mb-6">
    Buy pack of {product.bulkOption.quantity} @ ₹ {product.bulkOption.price}
  </p>
)}

          </div>

          {/* Right Side - Description */}
          <div>
            <h2 className="text-2xl font-bold mb-4">{product.name}</h2>
            <p className="text-gray-700 mb-6">{product.description}</p>

            {/* Features */}
            {product.features && (
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-3">Key Features:</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  {product.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Buttons */}
            <div className="flex space-x-4 mt-6">
              <button
                onClick={() => addToCart(product)}
                className="bg-[#097AFA] hover:bg-[#7AABF5] text-white font-semibold py-3 px-6 rounded-md transition"
              >
                ADD TO CART
              </button>
              <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-md transition"
                onClick={handleBuyNow}>
                  BUY NOW
              </button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        {product.reviews && product.reviews.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-6">Comments & Review</h2>
            <div className="space-y-8">
              {product.reviews.map((review) => (
                <div
                  key={review.id}
                  className="border-b pb-6 last:border-b-0"
                >
                  <h3 className="font-semibold text-lg mb-2">
                    {review.title}
                  </h3>
                  <p className="text-yellow-500">
                    {"★".repeat(review.rating)}{" "}
                    <span className="text-gray-400">
                      {"☆".repeat(5 - review.rating)}
                    </span>
                  </p>
                  <p className="text-gray-700 mt-2">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Back Link */}
        <div className="mt-10">
          <Link
            to={`/shop/${product.category}`}
            className="text-[#097AFA] underline"
          >
            ← Back to {product.category}
          </Link>
        </div>
      </div>
    </section>
  );
}
