"use client";
import React, { useState } from "react";
import { Product, formatPrice } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

function Stars({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = "";
  for (let i = 0; i < full; i++) stars += "★";
  if (half) stars += "★";
  for (let i = stars.length; i < 5; i++) stars += "☆";
  return <span style={{ color: "var(--color-star)", fontSize: "18px" }}>{stars}</span>;
}

export default function ProductDetailClient({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: qty,
      slug: product.slug,
    });
  };

  return (
    <div className="product-detail">
      <div className="product-detail-image">📦</div>
      <div className="product-detail-info">
        {product.badge && (
          <span
            style={{
              display: "inline-block",
              background: "var(--color-accent)",
              color: "white",
              padding: "4px 12px",
              borderRadius: "var(--radius-full)",
              fontSize: "12px",
              fontWeight: 600,
              marginBottom: "12px",
              textTransform: "uppercase",
            }}
          >
            {product.badge}
          </span>
        )}
        <h1>{product.name}</h1>
        <div className="brand">{product.brand}</div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
          <Stars rating={product.rating} />
          <span style={{ fontSize: "14px", color: "var(--color-text-light)" }}>
            ({product.reviewCount} reviews)
          </span>
        </div>
        <div className="price-row">
          <span className="current">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="original">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
        <p className="description">{product.description}</p>
        <ul className="product-detail-features">
          {product.features.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
        <div className="product-detail-actions">
          <div className="qty-selector">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
            <span>{qty}</span>
            <button onClick={() => setQty((q) => q + 1)}>+</button>
          </div>
          <button className="add-to-cart-btn" onClick={handleAddToCart}>
            Add to Cart
          </button>
          <button
            className={`product-card-wishlist ${isInWishlist(product.id) ? "active" : ""}`}
            onClick={() =>
              toggleItem({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                slug: product.slug,
              })
            }
            style={{ width: "44px", height: "44px", fontSize: "20px", flexShrink: 0 }}
          >
            {isInWishlist(product.id) ? "❤" : "♡"}
          </button>
        </div>
        <div
          style={{
            marginTop: "20px",
            padding: "12px 16px",
            background: "var(--color-bg-alt)",
            borderRadius: "var(--radius-md)",
            fontSize: "13px",
            color: "var(--color-text-light)",
          }}
        >
          {product.inStock ? (
            <span style={{ color: "var(--color-success)", fontWeight: 600 }}>✓ In Stock</span>
          ) : (
            <span style={{ color: "var(--color-danger)", fontWeight: 600 }}>✗ Out of Stock</span>
          )}
          &nbsp;&nbsp;|&nbsp;&nbsp;🚚 Free shipping on orders above Rs. 5,000
        </div>
      </div>
    </div>
  );
}
