"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/admin/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      setMessage(data.message || data.error);
    } catch (err) {
      setMessage("Failed to send reset link.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-card">
        <h1>Forgot <span>Password?</span></h1>
        <p>Enter your email to receive a reset link.</p>
        
        {message && <div className="admin-error-msg" style={{ background: "#f0fff4", color: "#2f855a", borderColor: "#9ae6b4" }}>{message}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="admin@example.com"
              required 
            />
          </div>
          <button type="submit" disabled={loading} className="admin-main-btn">
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>
        
        <div className="admin-login-footer">
          <Link href="/admin/login">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}
