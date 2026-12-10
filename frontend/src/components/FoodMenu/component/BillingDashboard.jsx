import { useState, useEffect } from "react";
import { TABLE_NUMBERS } from "../data";
import { listenToTables, markTablePaid, listenToBillingHistory } from "../tableService";

const STATUS_CONFIG = {
  available: { label: "Available", dot: "🟢", className: "available" },
  occupied: { label: "Occupied", dot: "🟡", className: "occupied" },
  pending: { label: "Payment Pending", dot: "🔴", className: "pending" },
};

function BillingDashboard({ onClose }) {
  const [tables, setTables] = useState([]);
  const [history, setHistory] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);
  const [view, setView] = useState("tables"); // "tables" | "history"

  useEffect(() => {
    const unsubTables = listenToTables(TABLE_NUMBERS, setTables);
    const unsubHistory = listenToBillingHistory(setHistory);
    return () => {
      unsubTables();
      unsubHistory();
    };
  }, []);

  const availableCount = tables.filter((t) => t.status === "available").length;
  const occupiedCount = tables.filter((t) => t.status === "occupied").length;
  const pendingCount = tables.filter((t) => t.status === "pending").length;

  const todayStr = new Date().toDateString();
  const todaysRevenue = history
    .filter((h) => new Date(h.paidAt).toDateString() === todayStr)
    .reduce((sum, h) => sum + h.totalPrice, 0);

  async function handleMarkPaid(tableNumber) {
    await markTablePaid(tableNumber);
    setSelectedTable(null);
  }

  return (
    <div className="billing-dashboard-overlay">
      <div className="billing-dashboard-topbar">
        <h2>💳 Billing Dashboard</h2>
        <button className="close-btn-feedback" onClick={onClose}>✕</button>
      </div>

      <div className="billing-dashboard-content">
        {/* Summary cards */}
        <div className="billing-summary-grid">
          <div className="billing-summary-card">
            <span className="billing-summary-value">{availableCount}</span>
            <span className="billing-summary-label">🟢 Available Tables</span>
          </div>
          <div className="billing-summary-card">
            <span className="billing-summary-value">{occupiedCount}</span>
            <span className="billing-summary-label">🟡 Occupied Tables</span>
          </div>
          <div className="billing-summary-card">
            <span className="billing-summary-value">{pendingCount}</span>
            <span className="billing-summary-label">🔴 Pending Payments</span>
          </div>
          <div className="billing-summary-card">
            <span className="billing-summary-value">₹{todaysRevenue.toFixed(0)}</span>
            <span className="billing-summary-label">💰 Today's Revenue</span>
          </div>
        </div>

        {/* Tab switch */}
        <div className="billing-view-tabs">
          <button
            className={`billing-view-tab ${view === "tables" ? "active" : ""}`}
            onClick={() => setView("tables")}
          >
            Tables
          </button>
          <button
            className={`billing-view-tab ${view === "history" ? "active" : ""}`}
            onClick={() => setView("history")}
          >
            Billing History
          </button>
        </div>

        {view === "tables" ? (
          <div className="tables-grid">
            {tables.map((table) => {
              const config = STATUS_CONFIG[table.status] || STATUS_CONFIG.available;
              return (
                <button
                  key={table.tableNumber}
                  className={`table-card ${config.className}`}
                  onClick={() =>
                    table.status !== "available" && setSelectedTable(table)
                  }
                >
                  <span className="table-card-number">Table {table.tableNumber}</span>
                  <span className="table-card-status">
                    {config.dot} {config.label}
                  </span>
                  {table.status !== "available" && (
                    <span className="table-card-total">
                      ₹{table.totalPrice.toFixed(2)}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="billing-history-list">
            {history.length === 0 ? (
              <p className="empty-text">No paid bills yet.</p>
            ) : (
              history.map((h) => (
                <div key={h.id} className="history-bill-card">
                  <div className="history-bill-top">
                    <span className="history-bill-table">Table {h.tableNumber}</span>
                    <span className="history-bill-total">₹{h.totalPrice.toFixed(2)}</span>
                  </div>
                  <span className="history-bill-date">
                    {new Date(h.paidAt).toLocaleString("en-GB", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Bill detail modal */}
      {selectedTable && (
        <div className="bill-modal-overlay" onClick={() => setSelectedTable(null)}>
          <div className="bill-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="bill-modal-header">
              <h3>Table {selectedTable.tableNumber}</h3>
              <span className={`table-status-pill ${STATUS_CONFIG[selectedTable.status]?.className}`}>
                {STATUS_CONFIG[selectedTable.status]?.label}
              </span>
            </div>

            <div className="bill-modal-items">
              {(selectedTable.items || []).map((item, i) => (
                <div key={i} className="bill-modal-item-row">
                  <span>{item.quantity} x {item.name}</span>
                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="bill-modal-total">
              <span>Total</span>
              <span>₹{selectedTable.totalPrice.toFixed(2)}</span>
            </div>

            <button
              className="mark-paid-btn"
              onClick={() => handleMarkPaid(selectedTable.tableNumber)}
            >
              ✅ Mark as Paid
            </button>
            <button className="bill-modal-cancel" onClick={() => setSelectedTable(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default BillingDashboard;