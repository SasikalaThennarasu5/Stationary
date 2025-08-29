import React from "react";
import { useCart } from "../context/CartContext";
import ProductData from "../data/ProductData"; // dynamic source

// Stars render
const renderStars = (rating) => {
  return [...Array(5)].map((_, i) => (
    <span key={i} className={i < rating ? "text-yellow-400" : "text-gray-300"}>
      ★
    </span>
  ));
};

// Shuffle array helper
const shuffleArray = (arr) => {
  return [...arr].sort(() => 0.5 - Math.random());
};

export default function Featured({ limit = 3 }) {
  const { addToCart } = useCart();

  // Shuffle and pick first `limit` products
  const featuredProducts = shuffleArray(ProductData).slice(0, limit);

  return (
    <section className="py-12 px-8 max-w-6xl mx-auto text-center">
      <h2 className="text-2xl font-bold mb-8">Featured Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {featuredProducts.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl overflow-hidden shadow-md 
                       transform hover:scale-105 hover:shadow-2xl 
                       transition duration-300"
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-48 object-cover rounded-t-xl"
            />

            <div className="p-4 bg-blue-300 rounded-b-xl">
              <h3 className="font-semibold text-lg">{item.title}</h3>

              <div className="flex justify-center my-2 text-lg">
                {renderStars(item.rating)}
              </div>

              <p className="font-bold">Rs. {item.price}</p>
              <p className="text-sm">{item.offer}</p>

              <button
                onClick={() => addToCart(item)}
                className="mt-4 px-4 py-2 bg-white text-black font-medium 
                           rounded shadow hover:bg-blue-500 hover:text-white
                           transition duration-300"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
