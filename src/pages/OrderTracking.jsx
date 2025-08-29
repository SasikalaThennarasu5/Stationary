// src/pages/OrderTracking.jsx
import React from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import bannerImg from "../assets/images/signinbanner.png";

export default function OrderTracking() {
  const { orderId } = useParams();
  const location = useLocation();

  const {
    cart = [],
    orderDate,
    deliveryDate,
    payment,
    status,
    stepTimestamps = {}, // 👈 added timestamps
  } = location.state || {};

  const steps = [
    { id: 1, label: "Order Placed" },
    { id: 2, label: "Processing" },
    { id: 3, label: "Shipped" },
    { id: 4, label: "Out for Delivery" },
    { id: 5, label: "Delivered" },
  ];

  const currentStepIndex = steps.findIndex((s) => s.label === status);

  return (
    <section className="bg-gray-50 min-h-screen py-10 px-6 md:px-20 font-['Roboto']">
      {/* Banner */}
      <div className="w-full mb-8">
        <img
          src={bannerImg}
          alt="Order Tracking Banner"
          className="w-full h-64 md:h-96 object-cover rounded-xl shadow-md"
        />
      </div>

      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-[#097AFA] mb-6">
          Tracking Order #{orderId}
        </h2>

        {/* Order Info */}
        <div className="space-y-2 mb-8 text-gray-700">
          <p><span className="font-semibold">Order Date:</span> {orderDate}</p>
          <p><span className="font-semibold">Estimated Delivery:</span> {deliveryDate}</p>
          <p><span className="font-semibold">Payment Method:</span> {payment}</p>
          <p>
            <span className="font-semibold">Current Status:</span>{" "}
            <span className="text-[#097AFA] font-medium">{status}</span>
          </p>
        </div>

        {/* ✅ Vertical Progress Tracker with timestamps */}
        <div className="relative">
          {steps.map((step, index) => {
            const isCompleted = index <= currentStepIndex;
            const isGreen = step.label === "Order Placed" || step.label === "Processing";
            const timestamp = stepTimestamps[step.label];

            return (
              <div key={step.id} className="flex items-start mb-8 relative">
                {/* Line */}
                {index < steps.length - 1 && (
                  <div
                    className={`absolute left-5 top-10 h-full w-1 ${
                      isCompleted ? (isGreen ? "bg-green-500" : "bg-[#097AFA]") : "bg-gray-300"
                    }`}
                  ></div>
                )}

                {/* Circle */}
                <div
                  className={`w-10 h-10 flex items-center justify-center rounded-full border-2 z-10
                    ${
                      isCompleted
                        ? isGreen
                          ? "bg-green-500 border-green-500 text-white"
                          : "bg-[#097AFA] border-[#097AFA] text-white"
                        : "bg-white border-gray-300 text-gray-400"
                    }`}
                >
                  {step.id}
                </div>

                {/* Label + Timestamp */}
                <div className="ml-6">
                  <p
                    className={`mt-1 text-base font-medium ${
                      isCompleted
                        ? isGreen
                          ? "text-green-600"
                          : "text-[#097AFA]"
                        : "text-gray-400"
                    }`}
                  >
                    {step.label}
                  </p>
                  {timestamp && (
                    <p className="text-sm text-gray-500">
                      {timestamp === "Pending" ? "—" : timestamp}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Ordered Items */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold mb-4">Items in this Order</h3>
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center gap-4 border-b pb-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-contain rounded"
                />
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-gray-600 text-sm">
                    ₹ {item.price} × {item.quantity}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-6">
          <Link
            to="/myorders"
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition"
          >
            Back to My Orders
          </Link>
        </div>
      </div>
    </section>
  );
}
