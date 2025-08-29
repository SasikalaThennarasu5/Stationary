import { Outlet, useLocation } from "react-router-dom";
import { useContext, useState } from "react";
import ShopBanner from "../components/ShopBanner";
import Sidebar from "../components/Sidebar";
import ProductData from "../data/ProductData";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";

const Shop = () => {
  const location = useLocation();
  const { addToCart } = useContext(CartContext);

  const [showToast, setShowToast] = useState(false);

  const isMainShop = location.pathname === "/shop";

  const mixedProducts = [...ProductData]
    .sort(() => 0.5 - Math.random())
    .slice(0, 12);

  const handleAddToCart = (product) => {
    addToCart(product);

    // Show toast
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000); // hide after 2s
  };

  return (
    <div className="w-full relative">
      {/* Banner */}
      <ShopBanner />

      {/* Tagline */}
      <h2 className="text-center text-xl mt-4 font-medium text-gray-800">
        "Where Ideas Begin – Shop Smart, Stay Sharp!"
      </h2>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow-lg z-50">
          Product added to cart!
        </div>
      )}

      {/* Sidebar + Products */}
      <div className="flex w-full mt-6 px-4 md:px-10">
        <div className="w-1/4 md:w-1/5">
          <Sidebar />
        </div>

        <div className="flex-1 pl-6">
          {isMainShop ? (
            <>
              <h2 className="text-2xl font-semibold mb-4">All Products</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {mixedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={() => handleAddToCart(product)}
                  />
                ))}
              </div>
            </>
          ) : (
            <Outlet />
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
