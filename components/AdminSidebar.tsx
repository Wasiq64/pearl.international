"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminSidebar({ role }: { role: string }) {
  const isSuperAdmin = role === "super-admin";
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.push("/admin/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-logo">
        Pearl <span>Admin</span>
      </div>
      <nav className="admin-nav">
        <Link href="/admin" className="admin-nav-link">
          <span className="icon">📊</span> Dashboard
        </Link>
        <Link href="/admin/products" className="admin-nav-link">
          <span className="icon">📦</span> Products
        </Link>
        {isSuperAdmin && (
          <Link href="/admin/admins" className="admin-nav-link">
            <span className="icon">👥</span> Admins
          </Link>
        )}
      </nav>
      <button className="admin-logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </aside>
  );
}
