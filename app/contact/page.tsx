"use client";
import React from "react";
import Link from "next/link";

export default function ContactPage() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We&apos;d love to hear from you</p>
        </div>
      </div>
      <div className="container">
        <div className="breadcrumb">
          <Link href="/">Home</Link>
          <span className="sep">/</span>
          <span>Contact</span>
        </div>
        <div className="contact-grid">
          <div>
            <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "20px" }}>Send us a Message</h2>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="Enter your name" />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="Enter your email" />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" placeholder="Enter your phone number" />
              </div>
              <div className="form-group">
                <label>Subject</label>
                <input type="text" placeholder="Subject of your message" />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea placeholder="Write your message here..." />
              </div>
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>
          <div>
            <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "20px" }}>Contact Information</h2>
            <div style={{ marginBottom: "24px" }}>
              <h4 style={{ fontSize: "15px", fontWeight: 600, marginBottom: "8px" }}>📍 Address</h4>
              <p style={{ color: "var(--color-text-light)", fontSize: "14px", lineHeight: 1.6 }}>
                Pearl International<br />
                Main Market, Lahore<br />
                Pakistan
              </p>
            </div>
            <div style={{ marginBottom: "24px" }}>
              <h4 style={{ fontSize: "15px", fontWeight: 600, marginBottom: "8px" }}>📞 Phone</h4>
              <p style={{ color: "var(--color-text-light)", fontSize: "14px" }}>+92 311 000 0000</p>
            </div>
            <div style={{ marginBottom: "24px" }}>
              <h4 style={{ fontSize: "15px", fontWeight: 600, marginBottom: "8px" }}>✉️ Email</h4>
              <p style={{ color: "var(--color-text-light)", fontSize: "14px" }}>info@pearlinternational.com</p>
            </div>
            <div style={{ marginBottom: "24px" }}>
              <h4 style={{ fontSize: "15px", fontWeight: 600, marginBottom: "8px" }}>🕐 Business Hours</h4>
              <p style={{ color: "var(--color-text-light)", fontSize: "14px", lineHeight: 1.6 }}>
                Monday – Saturday: 9:00 AM – 9:00 PM<br />
                Sunday: 10:00 AM – 6:00 PM
              </p>
            </div>
            <div
              style={{
                background: "var(--color-bg-alt)",
                padding: "24px",
                borderRadius: "var(--radius-lg)",
                border: "1px solid var(--color-border)",
              }}
            >
              <h4 style={{ fontSize: "15px", fontWeight: 600, marginBottom: "8px" }}>Follow Us</h4>
              <div style={{ display: "flex", gap: "12px", fontSize: "24px" }}>
                <a href="#">📘</a>
                <a href="#">📸</a>
                <a href="#">🎬</a>
                <a href="#">🎵</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
