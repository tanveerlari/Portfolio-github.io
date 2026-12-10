import React from "react";
import { Link } from "react-router-dom";
import { products } from "../data";
import { useReviews } from "./ReviewsContext";
import { useCart } from "./CartContext";

function BestSellers() {
  const { getAverageRating, getReviews } = useReviews();
  const { addToCart } = useCart();

  const handleAddToCart = (e, product) => {
    e.preventDefault();  // card ka Link trigger hone se rokta hai
    e.stopPropagation(); // event upar card tak bubble nahi hoga
    addToCart(product);
  };

  return (
    <section className="bestsellers" id="products-section">
      <div className="section-heading">
        <span className="line"></span>
        <p>BEST SELLERS</p>
        <span className="line"></span>
      </div>
      <h2>Most Loved by Our Customers</h2>

      <div className="product-grid">
        {products.map((p) => {
          const avg = getAverageRating(p.id);
          const count = getReviews(p.id).length;

          return (
            <Link to={`/product/${p.id}`} className="product-card" key={p.id}>
              <img src={p.image} alt={p.name} />
              <h4>{p.name}</h4>

              <div className="card-rating">
                <span className="star filled">★</span>
                <span>{avg} ({count})</span>
              </div>

              <div className="product-price">
                <span className="price">₹{p.price}</span>
                <span className="old-price">₹{p.oldPrice}</span>
              </div>

              <button className="add-btn" onClick={(e) => handleAddToCart(e, p)}>
                Add to Cart
              </button>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default BestSellers;