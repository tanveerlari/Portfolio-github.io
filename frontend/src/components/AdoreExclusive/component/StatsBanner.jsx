import React, { useState, useEffect, useRef } from "react";

// Yahan stats define hain — number badalne ho ya naya stat add karna ho,
// bas is array me object add/edit karo
const stats = [
  { id: 1, target: 50000, suffix: "+", label: "Happy Customers" },
  { id: 2, target: 500, suffix: "+", label: "Products" },
  { id: 3, target: 4.8, suffix: "★", label: "Average Rating", decimal: true },
  { id: 4, target: 15, suffix: "+", label: "Cities Delivered" },
];

// ek chhota component jo apna number khud count-up karta hai
function StatItem({ target, suffix, label, decimal }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false); // taaki animation dubara-dubara na chale

  useEffect(() => {
    // IntersectionObserver batata hai jab element screen pe visible ho
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          animateCount();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const animateCount = () => {
    const duration = 1500; // total animation time (ms)
    const steps = 50;
    const stepTime = duration / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += target / steps;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, stepTime);
  };

  const displayValue = decimal ? count.toFixed(1) : Math.floor(count).toLocaleString();

  return (
    <div className="stat-item" ref={ref}>
      <h3>{displayValue}{suffix}</h3>
      <p>{label}</p>
    </div>
  );
}

function StatsBanner() {
  return (
    <section className="stats-banner">
      {stats.map((s) => (
        <StatItem
          key={s.id}
          target={s.target}
          suffix={s.suffix}
          label={s.label}
          decimal={s.decimal}
        />
      ))}
    </section>
  );
}

export default StatsBanner;