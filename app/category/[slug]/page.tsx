"use client";
import React from "react";
import Link from "next/link";
import { use } from "react";
import { categories, getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const category = getCategoryBySlug(slug);

  if (!category) {
    return (
      <div className="container">
        <div className="empty-state">
          <div className="icon">🔍</div>
          <h3>Category Not Found</h3>
          <p>The category you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/" className="continue-shopping-btn">Go Home</Link>
        </div>
      </div>
    );
  }

  const products = getProductsByCategory(slug);
  const brands = [...new Set(products.map((p) => p.brand))];

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>{category.name}</h1>
          <p>{category.description}</p>
        </div>
      </div>

      <div className="container">
        <div className="breadcrumb">
          <Link href="/">Home</Link>
          <span className="sep">/</span>
          <span>{category.name}</span>
        </div>

        <div className="category-page">
          <aside className="category-sidebar">
            <div className="sidebar-section">
              <h3>Categories</h3>
              {categories.map((cat) => (
                <label key={cat.slug}>
                  <input type="checkbox" checked={cat.slug === slug} readOnly />
                  <Link href={`/category/${cat.slug}`}>{cat.name}</Link>
                </label>
              ))}
            </div>
            <div className="sidebar-section">
              <h3>Brands</h3>
              {brands.map((brand) => (
                <label key={brand}>
                  <input type="checkbox" defaultChecked />
                  {brand}
                </label>
              ))}
            </div>
            <div className="sidebar-section">
              <h3>Price Range</h3>
              <div className="price-inputs">
                <input type="number" placeholder="Min" />
                <span>–</span>
                <input type="number" placeholder="Max" />
              </div>
            </div>
          </aside>

          <div>
            <p style={{ marginBottom: "16px", color: "var(--color-text-light)", fontSize: "14px" }}>
              Showing {products.length} products
            </p>
            <div className="product-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
