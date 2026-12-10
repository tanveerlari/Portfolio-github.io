import React from "react";
import logo from "../../image/logo.jpg";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-col">
        <img src={logo} alt="Adoré Exclusive" className="footer-logo" />
        <p>Premium bedding, curtains & home linen since day one.</p>
      </div>
      <div className="footer-col">
        <h4>Shop</h4>
        <p>Bed Sheets</p>
        <p>Curtains</p>
        <p>Cushions</p>
      </div>
      <div className="footer-col">
        <h4>Support</h4>
        <p>Track Order</p>
        <p>Help Center</p>
        <p>Returns</p>
      </div>
      <div className="footer-col">
        <h4>Contact</h4>
        <p>+91 98765 43210</p>
        <p>support@AdoreExclusive.com</p>
      </div>
      <p className="footer-bottom">© 2026 Adoré Exclusive. All rights reserved.</p>
    </footer>
  );
}

export default Footer;