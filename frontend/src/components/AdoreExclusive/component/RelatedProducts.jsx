import React from "react";
import { Link } from "react-router-dom";
import { products, categoryProducts } from "../data";
import { useCart } from "./CartContext";

// currentId = jis product page pe abhi ho, usse related list me na dikhaye
function RelatedProducts({ currentId }) {
  const { addToCart } = useCart();

  // saare products (Best Sellers + sab categories) ek list me combine karo
  const allProducts = [...products, ...Object.values(categoryProducts).flat()];

  // current product hata do, aur sirf 4 dikhao
  const related = allProducts
    .filter((p) => String(p.id) !== String(currentId))
    .slice(0, 4);

  const handleAddToCart = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(item);
  };

  if (related.length === 0) return null;

  return (
    <div className="related-products">
      <h2>You May Also Like</h2>
      <div className="product-grid">
        {related.map((item) => (
          <Link to={`/product/${item.id}`} className="product-card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h4>{item.name}</h4>
            <div className="product-price">
              <span className="price">₹{item.price}</span>
              <span className="old-price">₹{item.oldPrice}</span>
            </div>
            <button className="add-btn" onClick={(e) => handleAddToCart(e, item)}>
              Add to Cart
            </button>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default RelatedProducts;