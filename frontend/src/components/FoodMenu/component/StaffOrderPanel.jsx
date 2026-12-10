import { useState, useEffect } from "react";
import {
  listenToAllOrders,
  updateOrderStatusInFirestore,
  deleteOrderFromFirestore,
} from "../orderService";

const READY_WAIT_SECONDS = 60;

function StaffOrderCard({ order, onStatusChange, onDelete }) {
  const [secondsLeft, setSecondsLeft] = useState(null);

  useEffect(() => {
    if (order.status !== "ready" || !order.readyAt) {
      setSecondsLeft(null);
      return;
    }

    function tick() {
      const elapsed = Math.floor((Date.now() - order.readyAt) / 1000);
      const remaining = READY_WAIT_SECONDS - elapsed;

      if (remaining <= 0) {
        setSecondsLeft(0);
        onStatusChange(order.id, "served");
      } else {
        setSecondsLeft(remaining);
      }
    }

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [order.status, order.readyAt, order.id, onStatusChange]);

  return (
    <div className="staff-order-card">
      <div className="tracking-items">
        {(order.items || []).map((item, i) => (
          <span key={i} className="tracking-item-text">
            {item.quantity} x {item.name}
          </span>
        ))}
      </div>

      {order.tableNumber && (
        <p className="staff-table-number">🪑 Table {order.tableNumber}</p>
      )}

      <p className="staff-current-status">
        Status: <strong>{order.status || "unknown"}</strong>
      </p>

      {order.status === "ready" && secondsLeft !== null && (
        <div className="staff-countdown">
          ⏳ Auto-serving in <strong>{secondsLeft}s</strong>
        </div>
      )}

      <div className="staff-buttons">
        <button
          className={`staff-status-btn ${order.status === "preparing" ? "active-status" : ""}`}
          onClick={() => onStatusChange(order.id, "preparing")}
        >
          👨‍🍳 Preparing
        </button>
        <button
          className={`staff-status-btn ${order.status === "ready" ? "active-status" : ""}`}
          onClick={() => onStatusChange(order.id, "ready")}
        >
          🔔 Ready
        </button>
        <button
          className={`staff-status-btn ${order.status === "served" ? "active-status" : ""}`}
          onClick={() => onStatusChange(order.id, "served")}
        >
          ✅ Served
        </button>
      </div>

      <div className="staff-delete-row">
        <button className="staff-delete-btn" onClick={() => onDelete(order.id)}>
          🗑️ Delete Order
        </button>
      </div>
    </div>
  );
}

function StaffOrderPanel({ onClose }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const unsubscribe = listenToAllOrders(setOrders);
    return () => unsubscribe();
  }, []);

  async function handleStatusChange(orderId, status) {
    await updateOrderStatusInFirestore(orderId, status);
  }

  async function handleDelete(orderId) {
    if (window.confirm("Is order ko delete karna hai?")) {
      await deleteOrderFromFirestore(orderId);
    }
  }

  return (
    <div className="staff-panel-overlay">
      <div className="staff-panel-box">
        <div className="tracking-topbar">
          <h2>🧑‍🍳 Staff Order Panel</h2>
          <button className="close-btn-feedback" onClick={onClose}>✕</button>
        </div>

        {orders.length === 0 ? (
          <p className="empty-text">No active orders right now.</p>
        ) : (
          orders.map((order) => (
            <StaffOrderCard
              key={order.id}
              order={order}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default StaffOrderPanel;