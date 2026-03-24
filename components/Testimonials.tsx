import React from "react";

const testimonials = [
  { name: "Ahmed Khan", role: "Verified Buyer", rating: 5, text: "Excellent quality products and fast delivery. The electronics range is superb. Highly recommended!" },
  { name: "Sarah Ali", role: "Verified Buyer", rating: 5, text: "Beautiful crockery set arrived perfectly packed. The dinner set exceeded my expectations. Will order again." },
  { name: "Usman Malik", role: "Verified Buyer", rating: 4, text: "Great selection of stationery items. Perfect for our office supplies. Competitive prices too." },
  { name: "Fatima Noor", role: "Verified Buyer", rating: 5, text: "The disposable items are perfect for our catering business. Bulk pricing is very reasonable." },
  { name: "Hassan Raza", role: "Verified Buyer", rating: 5, text: "I highly recommend Pearl International for quality products and excellent customer service." },
  { name: "Ayesha Tariq", role: "Verified Buyer", rating: 4, text: "Ordered a tea set as a gift — it was beautifully packaged. The recipient loved it!" },
];

function Stars({ rating }: { rating: number }) {
  return <span>{"★".repeat(rating)}{"☆".repeat(5 - rating)}</span>;
}

export default function Testimonials() {
  return (
    <section className="section" style={{ background: "var(--color-bg-alt)" }}>
      <div className="container">
        <div className="section-header">
          <h2>What Our Customers Say</h2>
          <p>Real reviews from our valued customers</p>
          <div className="section-divider" />
        </div>
        <div className="testimonials-grid">
          {testimonials.slice(0, 3).map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="testimonial-stars"><Stars rating={t.rating} /></div>
              <p className="testimonial-text">&ldquo;{t.text}&rdquo;</p>
              <div className="testimonial-author">{t.name}</div>
              <div className="testimonial-role">{t.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
