"use client";
import React from "react";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/products";

export default function WishlistPage() {
  const { items, removeItem } = useWishlist();
  const { addItem } = useCart();

  const moveToCart = (item: typeof items[0]) => {
    addItem({ ...item, quantity: 1 });
    removeItem(item.id);
  };

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="empty-state">
          <div className="icon">♡</div>
          <h3>Your Wishlist is Empty</h3>
          <p>Save your favorite items here to buy them later.</p>
          <Link href="/" className="continue-shopping-btn">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="breadcrumb">
        <Link href="/">Home</Link>
        <span className="sep">/</span>
        <span>Wishlist</span>
      </div>
      <h1 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "20px" }}>
        My Wishlist ({items.length} items)
      </h1>
      <div className="product-grid">
        {items.map((item) => (
          <div key={item.id} className="product-card">
            <Link href={`/product/${item.slug}`}>
              <div className="product-card-img">📦</div>
            </Link>
            <div className="product-card-body">
              <h3 className="product-card-title">
                <Link href={`/product/${item.slug}`}>{item.name}</Link>
              </h3>
              <div className="product-card-price">
                <span className="current">{formatPrice(item.price)}</span>
              </div>
              <button className="product-card-btn" onClick={() => moveToCart(item)}>
                Move to Cart
              </button>
              <button
                onClick={() => removeItem(item.id)}
                style={{
                  width: "100%",
                  marginTop: "6px",
                  padding: "8px",
                  background: "none",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-sm)",
                  fontSize: "12px",
                  color: "var(--color-text-light)",
                }}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
