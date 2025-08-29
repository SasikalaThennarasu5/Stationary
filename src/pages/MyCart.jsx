import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import stickyNote from "../assets/images/stickynote.png"; // 👈 yellow note image

export default function MyCart() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  // ✅ Calculate subtotal & total quantity
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section className="max-w-5xl mx-auto p-8">
      <h2 className="text-2xl font-bold mb-6 text-center">My Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500 text-center">Your cart is empty.</p>
      ) : (
        <div className="space-y-6">
          {/* Cart Table */}
          <div className="border rounded-lg overflow-hidden shadow-sm">
            {/* Table Header */}
            <div className="grid grid-cols-5 bg-gray-50 font-semibold text-center p-3 border-b">
              <p>Product</p>
              <p>Quantity</p>
              <p>Unit Price</p>
              <p>Total Price</p>
              <p>Action</p>
            </div>

            {/* Table Rows */}
            {cart.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-5 items-center text-center p-4 border-b last:border-0"
              >
                {/* Product */}
                <div className="flex items-center space-x-3 text-left">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-contain border rounded"
                  />
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-gray-600">Rs.{item.price}</p>
                    {item.offer && (
                      <p className="text-sm text-green-600">{item.offer}</p>
                    )}
                  </div>
                </div>

                {/* Quantity */}
                <div className="flex items-center justify-center space-x-2">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, Math.max(item.quantity - 1, 1))
                    }
                    className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    -
                  </button>
                  <span className="px-3 py-1 border rounded bg-gray-50">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>

                {/* Unit Price */}
                <p>Rs.{item.price}</p>

                {/* Total Price */}
                <p>Rs.{item.price * item.quantity}</p>

                {/* Remove Button */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Summary + Sticky Note */}
          <div className="grid grid-cols-2 gap-6 items-start mt-6">
            {/* Left: Totals */}
            <div className="space-y-2">
              <p className="text-lg">
                <span className="font-semibold">Total Quantity:</span>{" "}
                {totalQuantity}
              </p>
              <p className="text-lg">
                <span className="font-semibold">Subtotal:</span> Rs.{subtotal}
              </p>
              <p className="text-lg font-bold">
                <span className="font-semibold">Total:</span> Rs.{subtotal}
              </p>

              {/* Checkout Button */}
              <button
                onClick={() => navigate("/billing")} // 👈 goes to AddAddress.jsx
                className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
              >
                Proceed to Checkout
              </button>

              {/* Clear Cart Button */}
              <button
                onClick={clearCart}
                className="mt-2 px-6 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
              >
                Clear Cart
              </button>
            </div>

            {/* Right: Sticky Note */}
            <div className="flex justify-end">
              <img
                src={stickyNote}
                alt="Sticky Note"
                className="w-40 h-40 object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
