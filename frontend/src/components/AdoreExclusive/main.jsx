import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { ReviewsProvider } from "./component/ReviewsContext.jsx";
import { CartProvider } from "./component/CartContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ReviewsProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </ReviewsProvider>
  </React.StrictMode>
);