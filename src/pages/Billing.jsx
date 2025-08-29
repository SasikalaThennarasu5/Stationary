// src/pages/Billing.jsx
import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Billing() {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    payment: "",
  });

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = 50;
  const total = subtotal + shipping;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!formData.payment) {
      alert("Please select a payment method");
      return;
    }

     const orderId = "ORD" + Math.floor(Math.random() * 1000000);

     const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 5);

    navigate("/myorders", { 
      state: { 
        cart,
        orderId,
        
      ...formData, // name, email, phone, address, payment
      orderDate: new Date().toDateString(),
      deliveryDate: deliveryDate.toDateString(),
      status: "Confirmed",
      },
     });
  };

  return (
    <section className="bg-gray-50 min-h-screen py-10 px-6 md:px-20 font-['Roboto']">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        
        {/* Left - Billing Form */}
        <div className="bg-white shadow-lg rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-[#097AFA] mb-6">
            Billing Information
          </h2>
          <form onSubmit={handlePlaceOrder} className="space-y-5">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#097AFA] outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#097AFA] outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="Enter your phone"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#097AFA] outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                placeholder="Enter full address"
                rows="3"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#097AFA] outline-none"
              ></textarea>
            </div>

            {/* Payment Method - Card Style */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">Payment Method</label>
              <div className="grid grid-cols-2 gap-3">
                {["Credit/Debit Card", "UPI", "Net Banking", "Cash on Delivery"].map((method) => (
                  <label
                    key={method}
                    className="border border-gray-300 rounded-lg p-3 flex items-center justify-center cursor-pointer hover:border-blue-500 transition"
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method}
                      className="hidden peer"
                      checked={formData.payment === method}
                      onChange={handleChange}
                      required
                    />
                    <span className="peer-checked:bg-blue-100 peer-checked:border-blue-500 w-full text-center rounded-lg py-2">
                      {method}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </form>
        </div>

        {/* Right - Order Summary */}
        <div className="bg-white shadow-lg rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-[#097AFA] mb-6">Order Summary</h2>

          {cart.length > 0 ? (
            <div className="space-y-4 max-h-72 overflow-y-auto pr-2">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-4 border-b pb-3">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-contain rounded-md" />
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-gray-600">₹ {item.price} x {item.quantity}</p>
                    <p className="font-medium">₹ {item.price * item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No products in cart</p>
          )}

          {/* Summary Totals */}
          <div className="space-y-2 text-gray-700 mt-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹ {subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>₹ {shipping}</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t pt-3">
              <span>Total</span>
              <span>₹ {total}</span>
            </div>
          </div>

          {/* Place Order */}
          <button
            onClick={handlePlaceOrder}
            className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition"
          >
            Place Order
          </button>
        </div>
      </div>
    </section>
  );
}
