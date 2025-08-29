// src/components/ContactBox.jsx
import React, { useState } from "react";

const ContactBox = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent!\n" + JSON.stringify(formData, null, 2));
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="bg-white border border-blue-400 rounded-lg p-6 text-center shadow-md">
      {/* Heading */}
      <h2 className="text-lg font-bold mb-2">
        Have a List? We’ve Got the Stationery—Contact Us Now!
      </h2>
      <h3 className="text-md font-semibold mb-1">Write Us</h3>
      <p className="text-gray-600 mb-4">
        We are always happy to be of service to you. Be sure to listen to the
        prompt to help direct you to the right person.
      </p>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="border border-blue-400 rounded-lg p-4 max-w-lg mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Name */}
          <div>
            <label className="block text-left mb-1">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg bg-blue-400 placeholder-white text-white outline-none"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-left mb-1">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter Email ID"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg bg-blue-400 placeholder-white text-white outline-none"
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-left mb-1">Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your number"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg bg-blue-400 placeholder-white text-white outline-none"
              required
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-left mb-1">Message</label>
            <input
              type="text"
              name="message"
              placeholder="Enter Message"
              value={formData.message}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg bg-blue-400 placeholder-white text-white outline-none"
              required
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactBox;
