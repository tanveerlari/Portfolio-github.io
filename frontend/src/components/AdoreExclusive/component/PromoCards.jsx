import React from "react";
import { Link } from "react-router-dom";
import { promoCards } from "../data";

function PromoCards() {
  return (
    <section className="promo-grid">
      {promoCards.map((card) => (
        <div
          className="promo-card"
          key={card.id}
          style={{ backgroundImage: `url(${card.image})` }}
        >
          <div className="promo-overlay">
            <p className="promo-label">{card.label}</p>
            <h3>{card.title}</h3>
            {/* button ki jagah Link — dikhta button jaisa hi hai, but navigate karta hai */}
            <Link to={card.link} className="promo-btn">
              {card.button}
            </Link>
          </div>
        </div>
      ))}
    </section>
  );
}

export default PromoCards;