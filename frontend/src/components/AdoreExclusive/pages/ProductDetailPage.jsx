import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products, categoryProducts } from "../data"; // categoryProducts bhi import karo
import { useReviews } from "../component/ReviewsContext";
import { useCart } from "../component/CartContext";
import RelatedProducts from "../component/RelatedProducts";

function StarDisplay({ rating }) {
  return (
    <span className="stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= Math.round(rating) ? "star filled" : "star"}>★</span>
      ))}
    </span>
  );
}

function ProductDetailPage() {
  const { id } = useParams();

  // pehle Best Sellers wale products me dhundo (numeric id)
  let product = products.find((p) => p.id === Number(id));

  // nahi mila toh category boxes me dhundo (string id jaise "bs-1")
  if (!product) {
    const allCategoryItems = Object.values(categoryProducts).flat();
    const found = allCategoryItems.find((item) => item.id === id);
    if (found) {
      // description/id shape products jaisa hi bana do taaki niche ka code same chale
      product = { ...found, description: found.description || "Premium quality product, crafted with care by Adoré Exclusive." };
    }
  }

  const { getReviews, getAverageRating, addReview } = useReviews();
  const { addToCart } = useCart();

  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!product) return <div className="category-page"><h2>Product not found</h2></div>;

  const reviews = getReviews(product.id);
  const avgRating = getAverageRating(product.id);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    addReview(product.id, { name, rating: Number(rating), comment });

    // form reset + thank-you message
    setName("");
    setComment("");
    setRating(5);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="product-detail">
      <div className="pd-top">
        <div className="pd-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="pd-info">
          <h1>{product.name}</h1>

          <div className="pd-rating-row">
            <StarDisplay rating={avgRating} />
            <span className="pd-rating-text">
              {avgRating} out of 5 ({reviews.length} review{reviews.length !== 1 ? "s" : ""})
            </span>
          </div>

          <div className="pd-price-row">
            <span className="pd-price">₹{product.price}</span>
            <span className="pd-oldprice">₹{product.oldPrice}</span>
            <span className="pd-discount">
              {Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}% off
            </span>
          </div>

          <p className="pd-description">{product.description}</p>

            <button className="pd-add-btn" onClick={() => addToCart(product)}>
             Add to Cart
            </button>
        </div>
      </div>

      <div className="pd-reviews">
        <h2>Customer Reviews</h2>

        {reviews.length === 0 && <p className="no-reviews">No reviews yet — be the first!</p>}

        <div className="review-list">
          {reviews.map((r) => (
            <div className="review-item" key={r.id}>
              <div className="review-header">
                <strong>{r.name}</strong>
                <StarDisplay rating={r.rating} />
              </div>
              <p>{r.comment}</p>
            </div>
          ))}
        </div>

        <div className="review-form-box">
          <h3>Write a Review</h3>

          {submitted && <p className="review-success">✅ Thanks! Your review has been added.</p>}

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <div className="rating-select">
              <label>Your rating: </label>
              {[1, 2, 3, 4, 5].map((n) => (
                <span
                  key={n}
                  className={n <= rating ? "star filled clickable" : "star clickable"}
                  onClick={() => setRating(n)}
                >
                  ★
                </span>
              ))}
            </div>

            <textarea
              placeholder="Share your experience with this product..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              required
            />

            <button type="submit" className="review-submit-btn">Submit Review</button>
          </form>
        </div>
      </div>
      <RelatedProducts currentId={product.id} />
      <Link to="/" className="pd-back">← Back to Home</Link>
    </div>
  );
}

export default ProductDetailPage;