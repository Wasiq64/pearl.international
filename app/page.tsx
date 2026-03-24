import React from "react";
import HeroSlider from "@/components/HeroSlider";
import CategoryGrid from "@/components/CategoryGrid";
import ProductCard from "@/components/ProductCard";
import PromoBanners from "@/components/PromoBanners";
import TrustBadges from "@/components/TrustBadges";
import Testimonials from "@/components/Testimonials";
import { getFeaturedProducts } from "@/data/products";

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      <HeroSlider />
      <CategoryGrid />

      {/* Featured Products */}
      <section className="section" style={{ background: "var(--color-bg-alt)" }}>
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <p>Hand-picked products just for you</p>
            <div className="section-divider" />
          </div>
          <div className="product-grid">
            {featured.slice(0, 8).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <PromoBanners />
      <TrustBadges />
      <Testimonials />
    </>
  );
}
