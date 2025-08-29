// src/components/ShopBanner.jsx
import React from "react";
import bannerImg from "../assets/images/banner2.png";

export default function ShopBanner() {
  return (
    <section className="w-full bg-white py-10 px-6 md:px-12 flex justify-center items-center">
      <div className="max-w-6xl w-full">
        <img
          src={bannerImg}
          alt="Shop Banner"
          className="w-full h-auto object-contain rounded-xl shadow-md"
        />
      </div>
    </section>
  );
}
