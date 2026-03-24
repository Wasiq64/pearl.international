import React from "react";
import Link from "next/link";
import { categories } from "@/data/categories";

const icons: Record<string, string> = {
  electronics: "🔌",
  "disposable-items": "🍽️",
  stationery: "✏️",
  crockery: "🏺",
};

export default function CategoryGrid() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2>Shop By Category</h2>
          <p>Browse our wide range of products across all categories</p>
          <div className="section-divider" />
        </div>
        <div className="category-grid">
          {categories.map((cat) => (
            <Link key={cat.slug} href={`/category/${cat.slug}`} className="category-card">
              <div className="category-card-img">
                {icons[cat.slug] || "📦"}
              </div>
              <h3>{cat.name}</h3>
              <p>{cat.productCount}+ Products</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
