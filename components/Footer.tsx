import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <>
      {/* Newsletter Section */}
      <section className="newsletter">
        <div className="container">
          <h2>Subscribe To Our Newsletter</h2>
          <p>Get the latest updates on new products and upcoming sales</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email address" />
            <button type="submit">Subscribe</button>
          </form>
          <div className="newsletter-social">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Instagram">📸</a>
            <a href="#" aria-label="YouTube">🎬</a>
            <a href="#" aria-label="TikTok">🎵</a>
            <a href="#" aria-label="Pinterest">📌</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="#">Free Shipping</Link></li>
              <li><Link href="#">Return &amp; Refunds</Link></li>
              <li><Link href="#">Privacy Policy</Link></li>
              <li><Link href="#">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Categories</h3>
            <ul>
              <li><Link href="/category/electronics">Electronics</Link></li>
              <li><Link href="/category/disposable-items">Disposable Items</Link></li>
              <li><Link href="/category/stationery">Stationery</Link></li>
              <li><Link href="/category/crockery">Crockery</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Information</h3>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/blogs">Blogs</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="#">Reviews</Link></li>
              <li><Link href="#">Store Locations</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Contact Us</h3>
            <ul>
              <li>📞 +92 311 000 0000</li>
              <li>✉️ info@pearlinternational.com</li>
              <li>📍 Main Market, Lahore, Pakistan</li>
              <li style={{ marginTop: "12px", fontSize: "13px", opacity: 0.7 }}>
                Mon – Sat: 9:00 AM – 9:00 PM
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} Pearl International. All Rights Reserved.
        </div>
      </footer>
    </>
  );
}
