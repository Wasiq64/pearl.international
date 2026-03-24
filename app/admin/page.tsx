import React from "react";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import Order from "@/models/Order";
import Admin from "@/models/Admin";

export default async function AdminDashboard() {
  await connectDB();
  
  const productCount = await Product.countDocuments();
  const orderCount = await Order.countDocuments();
  const adminCount = await Admin.countDocuments();

  const recentOrders = await Order.find().sort({ createdAt: -1 }).limit(5);

  return (
    <div>
      <div className="admin-page-header">
        <h2>Dashboard Overview</h2>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginBottom: "40px" }}>
        <div style={{ background: "white", padding: "20px", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-sm)" }}>
          <h4 style={{ margin: "0 0 10px", color: "var(--color-text-light)", fontSize: "14px" }}>Total Products</h4>
          <p style={{ fontSize: "28px", fontWeight: "800", margin: 0 }}>{productCount}</p>
        </div>
        <div style={{ background: "white", padding: "20px", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-sm)" }}>
          <h4 style={{ margin: "0 0 10px", color: "var(--color-text-light)", fontSize: "14px" }}>Total Orders</h4>
          <p style={{ fontSize: "28px", fontWeight: "800", margin: 0 }}>{orderCount}</p>
        </div>
        <div style={{ background: "white", padding: "20px", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-sm)" }}>
          <h4 style={{ margin: "0 0 10px", color: "var(--color-text-light)", fontSize: "14px" }}>Total Admins</h4>
          <p style={{ fontSize: "28px", fontWeight: "800", margin: 0 }}>{adminCount}</p>
        </div>
      </div>

      <div className="admin-page-header">
        <h3>Recent Orders</h3>
      </div>
      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order) => (
              <tr key={order._id}>
                <td>{order.orderId}</td>
                <td>{order.customerName}</td>
                <td>
                  <span className={`admin-status-badge status-${order.status === "delivered" ? "active" : "inactive"}`}>
                    {order.status}
                  </span>
                </td>
                <td>Rs. {order.totalAmount.toLocaleString()}</td>
                <td>{new Date(order.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
            {recentOrders.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: "center", padding: "40px" }}>No orders found yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
