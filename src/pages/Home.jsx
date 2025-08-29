// src/pages/Home.jsx
import React from "react";
import ProductSection from "../components/ProductSection";
import ProductData from "../data/ProductData";

import homeBanner from "../assets/images/homebanner.png"; // adjust path
import Supply from "../components/Supply";
import Essentials from "../components/Essentials";
import Trending from "../components/Trending"; 
import Testimonial from "../components/Testimonial"; 
import MyTeam from "../components/MyTeam";

export default function Home() {
  // Featured Products: all products or filter as needed
  const featuredProducts = ProductData;

  // Back to School products: filter by category
  const schoolProducts = ProductData.filter(
    (p) => p.category === "School Supplies"
  );

  return (
    <div className="px-6 md:px-12 lg:px-20"> 

      {/* Banner Section */}
      <section className="my-8 text-center">
        <img
          src={homeBanner}
          alt="Home Banner"
          className="rounded-2xl shadow-lg mx-auto w-full max-w-6xl"
        />
      </section>

      {/* Supply & Essentials Sections */}
      <Supply />
      <Essentials />

      {/* Featured Products */}
      <ProductSection
        title="Featured Products"
        products={featuredProducts}
        limit={3} // show 3 products
      />

      {/* Testimonials */}
      <Testimonial />

      {/* Back to School Products */}
      <ProductSection
        title="Back to School Essentials"
        products={schoolProducts}
        limit={3} // show 3 products
      />

      {/* Team Section */}
      <MyTeam />

      {/* Trending Section */}
      <Trending />
    </div>
  );
}
