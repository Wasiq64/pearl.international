import React from "react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — Pearl International",
  description: "Learn about Pearl International, your trusted source for electronics, disposables, stationery, and crockery.",
};

export default function AboutPage() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>About Us</h1>
          <p>Your trusted partner for quality products</p>
        </div>
      </div>
      <div className="container" style={{ padding: "40px 16px" }}>
        <div className="breadcrumb">
          <Link href="/">Home</Link>
          <span className="sep">/</span>
          <span>About Us</span>
        </div>
        <div style={{ maxWidth: "800px", margin: "0 auto", lineHeight: 1.8 }}>
          <h2 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "16px" }}>
            Welcome to Pearl International
          </h2>
          <p style={{ marginBottom: "16px", color: "var(--color-text)" }}>
            Pearl International is a leading eCommerce destination offering a comprehensive range of products
            across four key categories: <strong>Electronics</strong>, <strong>Disposable Items</strong>,
            <strong> Stationery</strong>, and <strong>Crockery</strong>. We pride ourselves on delivering
            top-quality products at competitive prices with exceptional customer service.
          </p>
          <p style={{ marginBottom: "16px", color: "var(--color-text)" }}>
            Founded with a vision to make quality products accessible to everyone, Pearl International has
            grown to become a trusted name in online retail. Our dedicated team works tirelessly to source
            the finest products from reputable brands and manufacturers.
          </p>
          <h3 style={{ fontSize: "20px", fontWeight: 600, marginTop: "32px", marginBottom: "12px" }}>
            Why Choose Us?
          </h3>
          <div className="trust-badges" style={{ paddingTop: "16px" }}>
            <div className="trust-badge">
              <span className="icon">🏆</span>
              <h4>Premium Quality</h4>
              <p>Only the finest products make it to our catalog</p>
            </div>
            <div className="trust-badge">
              <span className="icon">💰</span>
              <h4>Best Prices</h4>
              <p>Competitive pricing with regular deals and discounts</p>
            </div>
            <div className="trust-badge">
              <span className="icon">🚚</span>
              <h4>Fast Delivery</h4>
              <p>Quick and reliable nationwide shipping</p>
            </div>
            <div className="trust-badge">
              <span className="icon">🎧</span>
              <h4>24/7 Support</h4>
              <p>Our team is always here to help you</p>
            </div>
          </div>
          <h3 style={{ fontSize: "20px", fontWeight: 600, marginTop: "32px", marginBottom: "12px" }}>
            Our Mission
          </h3>
          <p style={{ color: "var(--color-text)" }}>
            To provide our customers with an unparalleled shopping experience by offering diverse,
            high-quality products, outstanding customer service, and the most competitive prices in the
            market. We are committed to building lasting relationships with our customers through trust,
            transparency, and excellence.
          </p>
        </div>
      </div>
    </>
  );
}
