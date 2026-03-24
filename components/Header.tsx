"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { categories } from "@/data/categories";

export default function Header() {
  const { totalItems } = useCart();
  const { totalItems: wishlistCount } = useWishlist();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <>
      {/* Announcement Bar */}
      <div className="announcement-bar">
        🚚 Free Shipping In Selected Regions &nbsp;|&nbsp; 📞 Need Help? Call +92 311 000 0000
      </div>

      {/* Main Header */}
      <header className="header">
        <div className="header-main">
          {/* Hamburger for mobile */}
          <button className="hamburger" onClick={() => setMobileNavOpen(true)} aria-label="Open menu">
            ☰
          </button>

          {/* Logo */}
          <Link href="/" className="header-logo">
            Pearl<span>Int.</span>
          </Link>

          {/* Search */}
          <div className="header-search">
            <input type="text" placeholder="Search products..." />
            <button aria-label="Search">🔍</button>
          </div>

          {/* Actions */}
          <div className="header-actions">
            <Link href="/wishlist" className="header-action-btn">
              <span className="icon">♡</span>
              <span>Wishlist</span>
              {wishlistCount > 0 && <span className="header-badge">{wishlistCount}</span>}
            </Link>
            <Link href="/cart" className="header-action-btn">
              <span className="icon">🛒</span>
              <span>Cart</span>
              {totalItems > 0 && <span className="header-badge">{totalItems}</span>}
            </Link>
            <Link href="#" className="header-action-btn">
              <span className="icon">👤</span>
              <span>Account</span>
            </Link>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="main-nav">
          <div className="main-nav-inner">
            <Link href="/" className="nav-link active">Home</Link>
            <div className="nav-dropdown">
              <span className="nav-link" style={{ cursor: "pointer" }}>Shop ▾</span>
              <div className="mega-menu">
                {categories.map((cat) => (
                  <Link key={cat.slug} href={`/category/${cat.slug}`}>
                    <span className="cat-icon">
                      {cat.slug === "electronics" && "🔌"}
                      {cat.slug === "disposable-items" && "🍽️"}
                      {cat.slug === "stationery" && "✏️"}
                      {cat.slug === "crockery" && "🏺"}
                    </span>
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/about" className="nav-link">About Us</Link>
            <Link href="/blogs" className="nav-link">Blogs</Link>
            <Link href="/contact" className="nav-link">Contact</Link>
            <span className="nav-contact">📞 Need Help: +92 311 000 0000</span>
          </div>
        </nav>

        {/* Category Bar */}
        <div className="category-bar">
          <div className="category-bar-inner">
            {categories.map((cat) => (
              <Link key={cat.slug} href={`/category/${cat.slug}`} className="cat-bar-link">
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <div className={`mobile-nav-overlay ${mobileNavOpen ? "open" : ""}`} onClick={() => setMobileNavOpen(false)}>
        <div className="mobile-nav-drawer" onClick={(e) => e.stopPropagation()}>
          <button className="mobile-nav-close" onClick={() => setMobileNavOpen(false)}>✕</button>
          <Link href="/" className="mobile-nav-link" onClick={() => setMobileNavOpen(false)}>Home</Link>
          {categories.map((cat) => (
            <Link key={cat.slug} href={`/category/${cat.slug}`} className="mobile-nav-link" onClick={() => setMobileNavOpen(false)}>
              {cat.name}
            </Link>
          ))}
          <Link href="/about" className="mobile-nav-link" onClick={() => setMobileNavOpen(false)}>About Us</Link>
          <Link href="/blogs" className="mobile-nav-link" onClick={() => setMobileNavOpen(false)}>Blogs</Link>
          <Link href="/contact" className="mobile-nav-link" onClick={() => setMobileNavOpen(false)}>Contact</Link>
        </div>
      </div>
    </>
  );
}
