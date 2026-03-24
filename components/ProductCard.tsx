"use client";
import React from "react";
import Link from "next/link";
import { Product, formatPrice } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = "";
  for (let i = 0; i < full; i++) stars += "★";
  if (half) stars += "★";
  for (let i = stars.length; i < 5; i++) stars += "☆";
  return <span className="stars">{stars}</span>;
}

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
      slug: product.slug,
    });
  };

  const handleToggleWishlist = () => {
    toggleItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      slug: product.slug,
    });
  };

  const badgeClass = product.badge
    ? `product-card-badge ${product.badge.toLowerCase()}`
    : "";

  return (
    <div className="product-card">
      {product.badge && <span className={badgeClass}>{product.badge}</span>}
      <button
        className={`product-card-wishlist ${isInWishlist(product.id) ? "active" : ""}`}
        onClick={handleToggleWishlist}
        aria-label="Toggle wishlist"
      >
        {isInWishlist(product.id) ? "❤" : "♡"}
      </button>
      <Link href={`/product/${product.slug}`}>
        <div className="product-card-img">📦</div>
      </Link>
      <div className="product-card-body">
        <div className="product-card-brand">{product.brand}</div>
        <h3 className="product-card-title">
          <Link href={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <div className="product-card-rating">
          <StarRating rating={product.rating} />
          <span className="count">({product.reviewCount})</span>
        </div>
        <div className="product-card-price">
          <span className="current">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="original">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
        <button className="product-card-btn" onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
