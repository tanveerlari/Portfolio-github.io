import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../component/CartContext";

function CartPage() {
  const { cartItems, removeFromCart, updateQty, cartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <h1>Your Cart</h1>
        <p className="cart-empty">Your cart is empty.</p>
        <Link to="/" className="pd-back">← Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>

      <div className="cart-list">
        {cartItems.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="cart-item-info">
              <h4>{item.name}</h4>
              <p className="cart-item-price">₹{item.price}</p>
            </div>

            <div className="qty-control">
              <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
              <span>{item.qty}</span>
              <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
            </div>

            <p className="cart-item-subtotal">₹{item.price * item.qty}</p>

            <button className="cart-remove-btn" onClick={() => removeFromCart(item.id)}>
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <span>Total</span>
        <span className="cart-total-amount">₹{cartTotal}</span>
      </div>

      <button className="pd-add-btn">Proceed to Checkout</button>
    </div>
  );
}

export default CartPage;