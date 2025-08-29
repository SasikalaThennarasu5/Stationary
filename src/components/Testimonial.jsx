// src/components/Testimonial.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

// Import customer images
import customer1 from "../assets/images/customer1.jpeg";
import customer2 from "../assets/images/customer2.jpeg";
import customer3 from "../assets/images/customer3.jpeg";
import customer4 from "../assets/images/customer4.jpeg";
import customer5 from "../assets/images/customer5.png";
import customer6 from "../assets/images/customer6.png";
import customer7 from "../assets/images/customer7.png";

const testimonials = [
  {
    name: "Priya M",
    role: "Retail shop Owner",
    img: customer1,
    text: "Working with SupplyHive has been a game-changer for my store. Quality is consistently high, prices are competitive, and orders always arrive on time.",
  },
  {
    name: "Arjun R",
    role: "Stationery Distributor",
    img: customer2,
    text: "SupplyHive’s bulk pricing allows me to save more and offer better deals to my clients. Super reliable!",
  },
  {
    name: "Sneha K",
    role: "Office Manager",
    img: customer3,
    text: "We order all our office stationery from SupplyHive. Smooth experience and always timely deliveries.",
  },
  {
    name: "Rahul S",
    role: "College Student",
    img: customer4,
    text: "As a student, affordable stationery is a must. SupplyHive makes it easy to get everything I need without overspending.",
  },
  {
    name: "Divya P",
    role: "Art Teacher",
    img: customer5,
    text: "The variety of supplies available is fantastic. My students always get fresh, quality materials for projects.",
  },
  {
    name: "Manoj T",
    role: "Retailer",
    img: customer6,
    text: "I’ve been able to grow my shop’s stationery section thanks to SupplyHive’s prices and consistent supply.",
  },
  {
    name: "Anita L",
    role: "School Principal",
    img: customer7,
    text: "SupplyHive has simplified our school’s bulk purchasing. Stress-free process with great service!",
  },
];

export default function Testimonial() {
  return (
    <section className="bg-white py-12 px-6 text-center">
      {/* Section Title */}
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        Customer Testimonials
      </h2>
      <p className="text-gray-600 mb-8">
        Bulk Stationery. Better Prices. <br /> Smarter Supply.
      </p>

      {/* Swiper Carousel */}
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop={true}
        className="max-w-3xl mx-auto"
      >
        {testimonials.map((t, index) => (
          <SwiperSlide key={index}>
  <div className="flex flex-col items-center px-6 pb-12"> 
    {/* Added pb-12 so pagination dots have space */}
    <img
      src={t.img}
      alt={t.name}
      className="w-20 h-20 rounded-full object-cover shadow-md mb-4"
    />
    <p className="text-gray-700 italic mb-6">"{t.text}"</p>
    <h3 className="font-semibold text-gray-900">{t.name}</h3>
    <p className="text-gray-500 text-sm">{t.role}</p>
  </div>
</SwiperSlide>

        ))}
      </Swiper>
    </section>
  );
}
