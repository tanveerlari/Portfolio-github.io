import React from "react";
import { Link } from "react-router-dom";
import { categories } from "../data";

function CategoryIcons() {
  return (
    <section className="categories">
      {categories.map((cat) => (
        <Link to={`/category/${cat.slug}`} className="category-item" key={cat.id}>
          <div className="category-icon">{cat.icon}</div>
          <p className="category-name">{cat.name}</p>
          <p className="category-sub">{cat.sub}</p>
        </Link>
      ))}
    </section>
  );
}

export default CategoryIcons;