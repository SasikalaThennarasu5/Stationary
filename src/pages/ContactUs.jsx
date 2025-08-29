// src/pages/ContactUs.jsx
import React from "react";
import contactbanner from "../assets/images/contactbanner.png";
import ContactDetails from "../components/ContactDetails";
import map from "../assets/images/map.png";
import ContactBox from "../components/ContactBox";

export default function ContactUs() {
  return (
    <div className="px-4 sm:px-6 md:px-12 lg:px-20 py-8 space-y-12">
      {/* Banner Section */}
      <section className="text-center">
        <img
  src={contactbanner}
  alt="Contact Banner"
  className="rounded-2xl shadow-lg mx-auto w-full max-w-6xl transition-transform duration-300 hover:scale-105"
/>
      </section>

      <section className="text-center mb-8">
  <p className="text-lg font-medium text-gray-700">
    "Your perfect Stationery Partner Is Just a Message Away"
  </p>
</section>

      {/* Contact Details Section */}
      <section className="max-w-6xl mx-auto">
        <ContactDetails />
      </section>

      <section className="text-center my-12">
  <img
    src={map}
    alt="map"
    className="rounded-2xl shadow-lg mx-auto w-full max-w-6xl transition-transform duration-300 hover:scale-105"
  />
</section>

      {/* Contact Form Section */}
      <section className="max-w-3xl mx-auto">
        <ContactBox />
      </section>
    </div>
  );
}
