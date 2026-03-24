"use client";
import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";

const slides = [
  {
    badge: "New Arrivals",
    title: "Premium Electronics at Unbeatable Prices",
    description: "Discover the latest in smartphones, TVs, and home appliances. Free shipping on orders above Rs. 5,000.",
    cta: "Shop Electronics",
    link: "/category/electronics",
    gradient: "linear-gradient(135deg, #2d3748 0%, #4a5568 50%, #718096 100%)",
  },
  {
    badge: "Best Sellers",
    title: "Fine Crockery & Dinner Sets",
    description: "Elegant bone china, porcelain tea sets, and premium kitchenware for every occasion.",
    cta: "Shop Crockery",
    link: "/category/crockery",
    gradient: "linear-gradient(135deg, #4a5568 0%, #2d3748 50%, #1a202c 100%)",
  },
  {
    badge: "Bulk Deals",
    title: "Disposable Items for Every Event",
    description: "Paper plates, cups, napkins, and more — eco-friendly options available at wholesale prices.",
    cta: "Shop Disposables",
    link: "/category/disposable-items",
    gradient: "linear-gradient(135deg, #1a202c 0%, #4a5568 50%, #2d3748 100%)",
  },
  {
    badge: "Office Essentials",
    title: "Complete Stationery Collection",
    description: "From premium pens to desk organizers — everything you need for work and study.",
    cta: "Shop Stationery",
    link: "/category/stationery",
    gradient: "linear-gradient(135deg, #718096 0%, #4a5568 50%, #2d3748 100%)",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <div className="hero-slider">
      <div className="hero-slide" style={{ background: slide.gradient }}>
        <div className="hero-slide-content">
          <span className="badge">{slide.badge}</span>
          <h1>{slide.title}</h1>
          <p>{slide.description}</p>
          <Link href={slide.link} className="hero-btn">
            {slide.cta} →
          </Link>
        </div>
      </div>
      <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero-dot ${i === current ? "active" : ""}`}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
