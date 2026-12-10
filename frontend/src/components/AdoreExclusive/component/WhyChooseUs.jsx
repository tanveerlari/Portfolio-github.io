import React from "react";

// Yahan array me items hain — naya point add karna ho toh
// bas ek naya { icon, title, desc } object add kar dena
const features = [
  {
    icon: "🚚",
    title: "Free Shipping",
    desc: "On all orders above ₹999, delivered to your doorstep.",
  },
  {
    icon: "↩️",
    title: "Easy Returns",
    desc: "7-day hassle-free return & exchange policy.",
  },
  {
    icon: "🔒",
    title: "Secure Payment",
    desc: "100% safe checkout with trusted payment options.",
  },
  {
    icon: "🎧",
    title: "24/7 Support",
    desc: "Our team is here to help, anytime you need us.",
  },
];

function WhyChooseUs() {
  return (
    <section className="why-us">
      <h2>Why Choose Adoré Exclusive</h2>
      <div className="why-us-grid">
        {features.map((f) => (
          <div className="why-us-card" key={f.title}>
            <div className="why-us-icon">{f.icon}</div>
            <h4>{f.title}</h4>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;