import React, { createContext, useContext, useState, useEffect } from "react";
import { products } from "../data";

const ReviewsContext = createContext();

// custom hook — components isse call karke reviews use karenge
export function useReviews() {
  return useContext(ReviewsContext);
}

export function ReviewsProvider({ children }) {
  // localStorage se pehle check karo — agar user pehle bhi review de chuka hai,
  // browser refresh hone pe bhi wo review gayab nahi hona chahiye
  const [reviewsData, setReviewsData] = useState(() => {
    const saved = localStorage.getItem("linencasa_reviews");
    if (saved) return JSON.parse(saved);

    // pehli baar — data.js ke defaultReviews se shuru karo
    const initial = {};
    products.forEach((p) => {
      initial[p.id] = p.defaultReviews || [];
    });
    return initial;
  });

  // jab bhi reviewsData badle, localStorage me save kar do
  useEffect(() => {
    localStorage.setItem("linencasa_reviews", JSON.stringify(reviewsData));
  }, [reviewsData]);

  // naya review add karne ka function — poore app se call ho sakta hai
  const addReview = (productId, review) => {
    setReviewsData((prev) => ({
      ...prev,
      [productId]: [...(prev[productId] || []), { id: Date.now(), ...review }],
    }));
  };

  // ek product ke reviews se average rating nikalna
  const getAverageRating = (productId) => {
    const reviews = reviewsData[productId] || [];
    if (reviews.length === 0) return 0;
    const total = reviews.reduce((sum, r) => sum + r.rating, 0);
    return (total / reviews.length).toFixed(1);
  };

  const value = {
    reviewsData,
    addReview,
    getAverageRating,
    getReviews: (productId) => reviewsData[productId] || [],
  };

  return <ReviewsContext.Provider value={value}>{children}</ReviewsContext.Provider>;
}