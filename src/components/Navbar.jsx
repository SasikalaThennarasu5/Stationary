// src/components/Navbar.jsx
import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext"; // ✅ Import Cart Context
import logo from "../assets/images/logo.png";

// Local icons
import searchIcon from "../assets/images/search.png";
import cartIcon from "../assets/images/cart.png";
import userIcon from "../assets/images/user.png";

export default function Navbar() {
  const [search, setSearch] = useState("");
  const { cart } = useContext(CartContext); // ✅ Get cart state

  return (
    <nav className="w-full bg-white shadow-sm flex items-center justify-between px-6 py-3">
      {/* Left: Logo */}
      <div className="flex items-center space-x-2">
        <img src={logo} alt="Supplyhive Logo" className="h-20 w-200 rounded-full" />
      </div>

      {/* Middle: Links */}
      <div className="font-normal text-xl hidden md:flex space-x-6">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        <Link to="/shop" className="hover:text-blue-600">Shop</Link>
        <Link to="/about" className="hover:text-blue-600">About us</Link>
        <Link to="/contact" className="hover:text-blue-600">Contact</Link>
        <Link to="/signin" className="hover:text-blue-600">Login/Register</Link>
      </div>

      {/* Right: Search + Icons */}
      <div className="flex items-center space-x-4">
        {/* Search Box */}
        <div className="relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for Stationery"
            className="px-4 py-2 pl-10 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <img
            src={searchIcon}
            alt="Search"
            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 opacity-70"
          />
        </div>

        {/* Cart with count */}
        <Link to="/mycart" className="relative">
          <img src={cartIcon} alt="Cart" className="h-6 w-6 cursor-pointer" />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {cart.length}
            </span>
          )}
        </Link>

        {/* User */}
        <Link to="/signin">
        <img src={userIcon} alt="User" className="h-6 w-6 cursor-pointer" />
        </Link>
      </div>
    </nav>
  );
}
