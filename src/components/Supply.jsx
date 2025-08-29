import React from "react";
import supply1 from "../assets/images/supply1.png";
import supply2 from "../assets/images/supply2.png";
import supply3 from "../assets/images/supply3.png";

export default function Supply() {
  return (
    <section className="py-12 px-8 max-w-6xl mx-auto text-center">
      <h2 className="text-2xl font-bold mb-4">
        Essential Stationery, Exceptional Supply
      </h2>
      <p className="text-gray-700 mb-10 max-w-3xl mx-auto">
        From pens to paper, we deliver quality tools that power classrooms, offices, and creativity.
        Bulk pricing, reliable service, and everything your workspace needs—right at your fingertips.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[supply1, supply2, supply3].map((img, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-xl shadow-md hover:shadow-2xl transition duration-300"
          >
            <img
              src={img}
              alt={`Supply ${i + 1}`}
              className="w-full h-full object-cover transform hover:scale-105 transition duration-500"
            />
          </div>
        ))}
      </div>
    </section>
  );
}




