"use client";
import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/products";

export default function CartPage() {
  const { items, removeItem, updateQty, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="empty-state">
          <div className="icon">🛒</div>
          <h3>Your Cart is Empty</h3>
          <p>Looks like you haven&apos;t added anything to your cart yet.</p>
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
        <span>Cart</span>
      </div>
      <h1 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "20px" }}>Shopping Cart</h1>
      <div className="cart-layout">
        <div>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="cart-item-info">
                      <div className="cart-item-img">📦</div>
                      <div>
                        <Link href={`/product/${item.slug}`} style={{ fontWeight: 600, fontSize: "14px" }}>
                          {item.name}
                        </Link>
                      </div>
                    </div>
                  </td>
                  <td>{formatPrice(item.price)}</td>
                  <td>
                    <div className="qty-selector">
                      <button onClick={() => updateQty(item.id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQty(item.id, item.quantity + 1)}>+</button>
                    </div>
                  </td>
                  <td style={{ fontWeight: 600 }}>{formatPrice(item.price * item.quantity)}</td>
                  <td>
                    <button
                      onClick={() => removeItem(item.id)}
                      style={{ background: "none", border: "none", color: "var(--color-danger)", fontSize: "18px" }}
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button
            onClick={clearCart}
            style={{
              marginTop: "16px",
              padding: "10px 20px",
              background: "none",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-md)",
              fontSize: "13px",
              color: "var(--color-text-light)",
            }}
          >
            Clear Cart
          </button>
        </div>
        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="cart-summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <div className="cart-summary-row">
            <span>Shipping</span>
            <span style={{ color: "var(--color-success)" }}>Free</span>
          </div>
          <div className="cart-summary-row total">
            <span>Total</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <button className="checkout-btn">Proceed to Checkout</button>
          <Link
            href="/"
            style={{
              display: "block",
              textAlign: "center",
              marginTop: "12px",
              fontSize: "13px",
              color: "var(--color-primary)",
            }}
          >
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
