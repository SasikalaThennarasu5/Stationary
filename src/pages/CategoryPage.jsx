import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProductData from "../data/ProductData";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";

export default function CategoryPage() {
  const { category } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  // ✅ Normalize category from URL (lowercase + replace spaces with dashes)
  const normalizedCategory = category.toLowerCase().replace(/\s+/g, "-");

  // ✅ Filter products by normalized category
  const filteredProducts = ProductData.filter(
    (product) =>
      product.category.toLowerCase().replace(/\s+/g, "-") === normalizedCategory
  );

  // ✅ Add to Cart + Redirect
  const handleAddToCart = (product) => {
    addToCart(product);
    navigate("/mycart"); // redirect after adding
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6 capitalize">
        {category} Products
      </h2>

      {filteredProducts.length === 0 ? (
        <p className="text-gray-500">No products found in this category.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={() => handleAddToCart(product)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
