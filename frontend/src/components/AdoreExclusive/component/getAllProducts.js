import { products, categoryProducts } from "../data";

// Best Sellers + saari categories ke products ek single list mein combine karta hai.
// Search, Shop page, Related Products — sab isi function ko reuse kar sakte hain.
export function getAllProducts() {
  const categoryItems = Object.values(categoryProducts).flat();
  return [...products, ...categoryItems];
}