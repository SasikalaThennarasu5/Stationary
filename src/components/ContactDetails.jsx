// src/components/ContactDetails.jsx
import React from "react";
import locationImg from "../assets/images/location.png";
import emailImg from "../assets/images/email.png";
import phoneImg from "../assets/images/phone.png";

const ContactDetails = () => {
  return (
    <div className="bg-blue-50 p-6 rounded-xl shadow-md text-center">
      <h2 className="text-2xl font-semibold mb-8">Contact Details</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Location */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <img src={locationImg} alt="Location" className="mx-auto mb-3 w-10 h-10" />
          <p className="font-semibold mb-1">Location</p>
          <p>78 Beechwood Ave.</p>
          <p>Sarasota, FL 34231</p>
        </div>

        {/* Email */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <img src={emailImg} alt="Email" className="mx-auto mb-3 w-10 h-10" />
          <p className="font-semibold mb-1">E-mail</p>
          <p>example@gmail.com</p>
          <p>debra.holt@example.com</p>
        </div>

        {/* Contact */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <img src={phoneImg} alt="Phone" className="mx-auto mb-3 w-10 h-10" />
          <p className="font-semibold mb-1">Contact</p>
          <p>019457896332</p>
          <p>016457896333</p>
        </div>
      </div>
    </div>
  );
};

export default ContactDetails;
