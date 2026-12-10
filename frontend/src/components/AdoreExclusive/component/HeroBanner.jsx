import React, { useState, useEffect } from "react";
import { heroSlides } from "../data";

function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[activeIndex];

  const goToSlide = (index) => setActiveIndex(index);
  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % heroSlides.length);

  // "Shop Now" click hote hi products section tak smoothly scroll
  const handleShopNow = () => {
    const section = document.getElementById("products-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero">
      <button className="hero-arrow hero-arrow-left" onClick={goPrev}>‹</button>

      <div className="hero-left">
        <p className="hero-eyebrow">— {slide.eyebrow}</p>
        <h1>{slide.title}</h1>
        <p className="hero-subtitle">{slide.subtitle}</p>
        <button className="hero-btn" onClick={handleShopNow}>
          {slide.button} →
        </button>
      </div>
      <div className="hero-right">
        <img key={slide.id} src={slide.image} alt={slide.title} />
      </div>

      <button className="hero-arrow hero-arrow-right" onClick={goNext}>›</button>

      <div className="hero-dots">
        {heroSlides.map((s, index) => (
          <span
            key={s.id}
            className={`dot ${index === activeIndex ? "active" : ""}`}
            onClick={() => goToSlide(index)}
          ></span>
        ))}
      </div>
    </section>
  );
}

export default HeroBanner;