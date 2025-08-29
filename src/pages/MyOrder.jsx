// src/pages/MyOrder.jsx
import React from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import bannerImg from "../assets/images/signinbanner.png";

export default function MyOrder() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    cart = [],
    orderId,
    orderDate,
    deliveryDate,
    payment,
    name,
    address,
    status,
  } = location.state || {};

  // calculate total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="bg-gray-50 min-h-screen py-10 px-6 md:px-20 font-['Roboto']">
      {/* Banner Image */}
      <div className="w-full mb-8">
        <img
          src={bannerImg}
          alt="My Orders Banner"
          className="w-full h-64 md:h-96 object-cover rounded-xl shadow-md"
        />
      </div>

      {/* Main Order Content */}
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-[#097AFA] mb-6">My Order</h2>

        {cart.length > 0 ? (
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col md:flex-row items-center md:items-start gap-6 border-b pb-6"
              >
                {/* Product Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-28 object-contain rounded-md"
                />

                {/* Product Info */}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">{item.name}</h3>
                  <p className="text-gray-600">
                    ₹ {item.price} x {item.quantity}
                  </p>
                  <p className="font-medium">
                    Total: ₹ {item.price * item.quantity}
                  </p>
                </div>

                {/* Order Status */}
                <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-medium">
                  {status || "Order Placed"}
                </span>
              </div>
            ))}

            {/* Order Summary */}
            <div className="mt-4 text-lg font-semibold text-gray-700 border-t pt-4">
              Total Amount: ₹ {total}
            </div>
          </div>
        ) : (
          <p className="text-gray-500">No orders found</p>
        )}

        {/* Order Details */}
        <div className="space-y-3 text-gray-700 mb-6 mt-4">
          <p>
            <span className="font-semibold">Order ID:</span> #{orderId}
          </p>
          <p>
            <span className="font-semibold">Order Date:</span> {orderDate}
          </p>
          <p>
            <span className="font-semibold">Payment:</span> {payment}
          </p>
          <p>
            <span className="font-semibold">Estimated Delivery:</span>{" "}
            {deliveryDate}
          </p>
          <p>
            <span className="font-semibold">Shipping Address:</span> {address}
          </p>
          <p>
            <span className="font-semibold">Customer:</span> {name}
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button
            onClick={() =>
              navigate(`/tracking/${orderId}`, {
                state: { cart, orderId, orderDate, deliveryDate, payment, status },
              })
            }
            className="bg-[#097AFA] hover:bg-[#7AABF5] text-white font-semibold py-3 px-6 rounded-lg transition"
          >
            Track Order
          </button>
          <Link
            to="/shop"
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </section>
  );
}
