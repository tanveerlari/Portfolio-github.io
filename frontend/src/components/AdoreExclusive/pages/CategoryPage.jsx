import React from "react";
import { useParams, Link } from "react-router-dom";
import { categories, categoryProducts } from "../data";
import { useCart } from "../component/CartContext";

function CategoryPage() {
  const { slug } = useParams();
  const category = categories.find((c) => c.slug === slug);
  const items = categoryProducts[slug] || [];
  const { addToCart } = useCart();

  // box click hote hi product page khule, but Add to Cart button
  // us click ko "andar" hi rok de, upar Link tak na jaane de
  const handleAddToCart = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(item);
  };

  return (
    <div className="category-page">
      <h1>{category ? category.name : "Category"}</h1>
      <p className="category-page-sub">{category?.sub}</p>

      {items.length === 0 ? (
        <p className="no-reviews">Items jaldi add honge — abhi khaali hai.</p>
      ) : (
        <div className="category-product-grid">
          {items.map((item) => (
            <Link to={`/product/${item.id}`} className="simple-box" key={item.id}>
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
      )}
    </div>
  );
}

export default CategoryPage;