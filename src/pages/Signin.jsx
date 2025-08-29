// src/components/Signin.jsx
import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // ✅ for navigation
import bannerImg from "../assets/images/signinbanner.png";

export default function Signin() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    otp: "",
  });

  const navigate = useNavigate(); // hook to navigate
  const otpRef = useRef();

  // Auto-focus OTP when phone is entered
  useEffect(() => {
    if (formData.phone) {
      otpRef.current.focus();
    }
  }, [formData.phone]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignin = (e) => {
    e.preventDefault();
    // ✅ Here you could add real authentication logic

    // Navigate to home page after signin
    navigate("/");
  };

  return (
    <div className="flex flex-col items-center p-6 space-y-6">
      {/* Banner */}
      <div className="w-full">
        <img
          src={bannerImg}
          alt="Stationery Banner"
          className="w-full h-64 md:h-96 object-cover rounded-lg shadow-md"
        />
         <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mt-4 text-center">
          "Your Perfect Stationery Partner Is Just a Message Away."
        </h2>
      </div>

      {/* Signin Form */}
      <form
        onSubmit={handleSignin}
        className="bg-white shadow-lg text-2xl rounded-2xl p-6 w-full max-w-md space-y-4"
      >
        <h3 className="text-2xl font-bold text-gray-700 mb-4">Signin</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="email"
            name="email"
            placeholder="Email ID"
            value={formData.email}
            onChange={handleChange}
            required
            className="p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
            className="p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400"
          />
          <input
            ref={otpRef}
            type="text"
            name="otp"
            placeholder="OTP"
            value={formData.otp}
            onChange={handleChange}
            disabled={!formData.phone}
            className={`p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 ${
              !formData.phone ? "bg-gray-100 cursor-not-allowed" : ""
            }`}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Signin
        </button>
      </form>
    </div>
  );
}
