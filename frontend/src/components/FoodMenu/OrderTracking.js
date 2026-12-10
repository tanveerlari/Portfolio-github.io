import { useEffect, useState } from "react";
import { listenToOrder, updateOrderStatusInFirestore } from "../orderService";

const STEPS = [
  { key: "preparing", label: "Preparing", icon: "👨‍🍳" },
  { key: "ready", label: "Ready", icon: "🔔" },
  { key: "served", label: "Served", icon: "✅" },
];

const READY_WAIT_SECONDS = 10;

function OrderTracking({ order, onClose }) {
  const [currentOrder, setCurrentOrder] = useState(order);
  const [secondsLeft, setSecondsLeft] = useState(null);

  useEffect(() => {
    const unsubscribe = listenToOrder(order.id, setCurrentOrder);
    return () => unsubscribe();
  }, [order.id]);

  // 👇 naya: jab status "ready" ho jaye, 60 second countdown chalao
  useEffect(() => {
    if (currentOrder.status !== "ready" || !currentOrder.readyAt) {
      setSecondsLeft(null);
      return;
    }

    function tick() {
      const elapsed = Math.floor((Date.now() - currentOrder.readyAt) / 1000);
      const remaining = READY_WAIT_SECONDS - elapsed;

      if (remaining <= 0) {
        setSecondsLeft(0);
        updateOrderStatusInFirestore(currentOrder.id, "served");
      } else {
        setSecondsLeft(remaining);
      }
    }

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [currentOrder.status, currentOrder.readyAt, currentOrder.id]);

  const currentStepIndex = STEPS.findIndex((s) => s.key === currentOrder.status);

  return (
    <div className="tracking-overlay">
      <div className="tracking-box">
        <div className="tracking-topbar">
          <h2>Order Status</h2>
          {currentOrder.status === "served" && (
            <button className="close-btn-feedback" onClick={onClose}>✕</button>
          )}
        </div>

        <div className="tracking-items">
          {currentOrder.items.map((item, i) => (
            <span key={i} className="tracking-item-text">
              {item.quantity} x {item.name}
            </span>
          ))}
        </div>

        <div className="tracking-steps">
          {STEPS.map((step, index) => {
            const isDone = index < currentStepIndex;
            const isActive = index === currentStepIndex;
            return (
              <div key={step.key} className="tracking-step-wrap">
                <div className={`tracking-step-circle ${isDone ? "done" : isActive ? "active" : ""}`}>
                  {isDone ? "✓" : step.icon}
                </div>
                <span className={`tracking-step-label ${isActive ? "active-label" : ""}`}>
                  {step.label}
                </span>
                {index < STEPS.length - 1 && (
                  <div className={`tracking-connector ${isDone ? "done" : ""}`} />
                )}
              </div>
            );
          })}
        </div>

        {currentOrder.status === "served" ? (
          <p className="tracking-done-text">🎉 Your order has been served. Enjoy your meal!</p>
        ) : currentOrder.status === "ready" && secondsLeft !== null ? (
          <div className="tracking-countdown">
            <span className="tracking-countdown-number">{secondsLeft}s</span>
            <p className="tracking-waiting-text">
              🔔 Your order is ready! Being served shortly...
            </p>
          </div>
        ) : (
          <p className="tracking-waiting-text">Waiting for restaurant to update status...</p>
        )}
      </div>
    </div>
  );
}

export default OrderTracking;