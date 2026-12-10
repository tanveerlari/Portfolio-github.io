import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { categories, categoryProducts } from "../data";
import { useCart } from "../component/CartContext";

function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const { addToCart } = useCart();

  // sab categories ke products ek list me combine karo, saath me
  // pata rahe ki har item kaunsi category ka hai (filter ke liye)
  const allItems = useMemo(() => {
    let items = [];
    Object.entries(categoryProducts).forEach(([slug, products]) => {
      products.forEach((p) => items.push({ ...p, categorySlug: slug }));
    });
    return items;
  }, []);

  // filter + sort — dono ek saath apply hote hain
  const displayedItems = useMemo(() => {
    let result =
      activeCategory === "all"
        ? allItems
        : allItems.filter((item) => item.categorySlug === activeCategory);

    if (sortBy === "low-high") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "high-low") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [allItems, activeCategory, sortBy]);

  const handleAddToCart = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(item);
  };

  return (
    <div className="shop-page">
      <h1>All Products</h1>

      <div className="shop-filters">
        <div className="filter-pills">
          <button
            className={activeCategory === "all" ? "pill active" : "pill"}
            onClick={() => setActiveCategory("all")}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              className={activeCategory === cat.slug ? "pill active" : "pill"}
              onClick={() => setActiveCategory(cat.slug)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <select
          className="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Sort: Featured</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </div>

      <p className="shop-count">{displayedItems.length} products</p>

      <div className="category-product-grid">
        {displayedItems.map((item) => (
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
    </div>
  );
}

export default ShopPage;