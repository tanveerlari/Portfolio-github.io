import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "./CartContext";

function CategoryCarousel({ title, icon, items, reverse }) {
  const { addToCart } = useCart();

  if (!items || items.length === 0) return null;

  const handleAddToCart = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(item);
  };

  const loopItems = [...items, ...items];

  return (
    <section className="carousel-section">
      <h2 className="carousel-title">
        <span className="carousel-icon">{icon}</span>
        {title}
      </h2>
      <div className="carousel-track-wrapper">
             <div
                className={`carousel-track ${reverse ? "scroll-right" : "scroll-left"}`}
            >
          {loopItems.map((item, index) => (
            <Link
              to={`/product/${item.id}`}
              className="carousel-card"
              key={`${item.id}-${index}`}
            >
            <img
                src={item.image}
                alt={item.name}
                loading="eager"
            />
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
    </section>
  );
}

export default CategoryCarousel;