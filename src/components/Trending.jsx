// src/components/Trending.js
import React from "react";

// Import your trending images
import img1 from "../assets/images/trending6.png";
import img2 from "../assets/images/trending8.jpg";
import img3 from "../assets/images/trending3.png";
import img4 from "../assets/images/trending2.png";
import img5 from "../assets/images/sketchbook3.jpeg";
import img6 from "../assets/images/trending9.jpg";

const trendingItems = [
  { id: 1, img: img1, title: "Notebook Set", price: "₹299" },
  { id: 2, img: img2, title: "Geometry Kit", price: "₹199" },
  { id: 3, img: img3, title: "Planner & Tools", price: "₹399" },
  { id: 4, img: img4, title: "Drawing Kit", price: "₹149" },
  { id: 5, img: img5, title: "Coloring Kit", price: "₹249" },
  { id: 6, img: img6, title: "Creative Scissors", price: "₹99" },
];

export default function Trending() {
  return (
    <section className="py-10 px-6 bg-white">
      <h2 className="text-2xl font-bold text-center mb-8">Trending</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {trendingItems.map((item) => (
          <div
            key={item.id}
            className="bg-white overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-56 object-cover hover:scale-105 transition-transform duration-300"
            />
            <div className="p-4 text-center">
              <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
              <p className="text-gray-600 mt-1">{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
