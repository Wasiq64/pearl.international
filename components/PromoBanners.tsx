import React from "react";
import Link from "next/link";

export default function PromoBanners() {
  return (
    <section className="section">
      <div className="container">
        <div className="promo-grid">
          <div className="promo-banner" style={{ background: "linear-gradient(135deg, #2d3748 0%, #4a5568 100%)" }}>
            <h3>🔥 Seasonal Sale</h3>
            <p>Up to 30% off on selected electronics. Limited time offer!</p>
            <Link href="/category/electronics" className="promo-btn">Shop Now</Link>
          </div>
          <div className="promo-banner" style={{ background: "linear-gradient(135deg, #4a5568 0%, #1a202c 100%)" }}>
            <h3>🆕 New Arrivals</h3>
            <p>Check out the latest additions to our crockery collection.</p>
            <Link href="/category/crockery" className="promo-btn">Explore</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
