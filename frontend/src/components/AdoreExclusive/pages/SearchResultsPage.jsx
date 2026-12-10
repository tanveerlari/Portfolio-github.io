import React from "react";
import { useSearchParams, Link } from "react-router-dom";
import { getAllProducts } from "../component/getAllProducts";
import { useCart } from "../component/CartContext";

function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || ""; // URL se ?q=... nikalta hai
  const { addToCart } = useCart();

  const results = getAllProducts().filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleAddToCart = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(item);
  };

  return (
    <div className="shop-page">
      <h1>Search results for "{query}"</h1>
      <p className="shop-count">{results.length} products found</p>

      {results.length === 0 ? (
        <p className="no-reviews">
          No products matched your search. Try a different keyword.
        </p>
      ) : (
        <div className="category-product-grid">
          {results.map((item) => (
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

export default SearchResultsPage;