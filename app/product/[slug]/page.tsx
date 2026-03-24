"use client";
import React from "react";
import Link from "next/link";
import { use } from "react";
import { getProductBySlug, getProductsByCategory, formatPrice } from "@/data/products";
import { getCategoryBySlug } from "@/data/categories";
import ProductDetailClient from "@/components/ProductDetailClient";
import ProductCard from "@/components/ProductCard";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <div className="container">
        <div className="empty-state">
          <div className="icon">🔍</div>
          <h3>Product Not Found</h3>
          <p>The product you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/" className="continue-shopping-btn">Go Home</Link>
        </div>
      </div>
    );
  }

  const category = getCategoryBySlug(product.category);
  const related = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container">
      <div className="breadcrumb">
        <Link href="/">Home</Link>
        <span className="sep">/</span>
        <Link href={`/category/${product.category}`}>{category?.name || product.category}</Link>
        <span className="sep">/</span>
        <span>{product.name}</span>
      </div>

      <ProductDetailClient product={product} />

      {related.length > 0 && (
        <section className="section">
          <div className="section-header">
            <h2>Related Products</h2>
            <p>You may also like</p>
            <div className="section-divider" />
          </div>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
