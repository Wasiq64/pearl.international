import React from "react";

const badges = [
  { icon: "🚚", title: "Free Shipping", description: "Free shipping on all orders" },
  { icon: "🔄", title: "Return Guarantee", description: "15 days return policy" },
  { icon: "🎧", title: "Online Support 24/7", description: "Technical support anytime" },
  { icon: "🏷️", title: "Member Discount", description: "Up to 20% off all products" },
];

export default function TrustBadges() {
  return (
    <section className="section">
      <div className="container">
        <div className="trust-badges">
          {badges.map((b, i) => (
            <div key={i} className="trust-badge">
              <span className="icon">{b.icon}</span>
              <h4>{b.title}</h4>
              <p>{b.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
