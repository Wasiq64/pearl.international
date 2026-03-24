"use client";
import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export default function MobileBottomNav() {
  const { totalItems } = useCart();
  const { totalItems: wishlistCount } = useWishlist();

  return (
    <div className="mobile-bottom-nav">
      <div className="mobile-bottom-nav-inner">
        <Link href="/" className="mobile-nav-item active">
          <span className="icon">🏠</span>
          Home
        </Link>
        <Link href="/category/electronics" className="mobile-nav-item">
          <span className="icon">🛍️</span>
          Shop
        </Link>
        <Link href="/cart" className="mobile-nav-item" style={{ position: "relative" }}>
          <span className="icon">🛒</span>
          Cart
          {totalItems > 0 && <span className="header-badge">{totalItems}</span>}
        </Link>
        <Link href="/wishlist" className="mobile-nav-item" style={{ position: "relative" }}>
          <span className="icon">♡</span>
          Wishlist
          {wishlistCount > 0 && <span className="header-badge">{wishlistCount}</span>}
        </Link>
        <Link href="#" className="mobile-nav-item">
          <span className="icon">👤</span>
          Account
        </Link>
      </div>
    </div>
  );
}
