import React from "react";

// Simple flex row: left me ek text, right me 3 links.
// justify-content: space-between se dono taraf spread ho jaate hain.
function TopBar() {
  return (
    <div className="topbar">
      <span>🚚 Free Shipping on Orders Above ₹999</span>
      <div className="topbar-right">
        <span>Track Order</span>
        <span>Help Center</span>
        <span>📞 +91 98765 43210</span>
      </div>
    </div>
  );
}

export default TopBar;
