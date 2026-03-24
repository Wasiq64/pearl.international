"use client";
import React, { useState, useEffect } from "react";

interface AdminUser {
  _id: string;
  email: string;
  role: string;
  createdAt: string;
}

export default function AdminManagementPage() {
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "admin",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    try {
      // We need an API to GET admins (Super admin only)
      const res = await fetch("/api/admin/list");
      if (res.ok) {
        const data = await res.json();
        setAdmins(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("/api/admin/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create admin");
      
      setShowModal(false);
      setFormData({ email: "", password: "", role: "admin" });
      fetchAdmins();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this admin?")) return;
    try {
      const res = await fetch(`/api/admin/${id}`, { method: "DELETE" });
      if (res.ok) fetchAdmins();
      else {
        const data = await res.json();
        alert(data.error || "Failed to delete admin");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <h2>Admin Management</h2>
        <button className="admin-main-btn" style={{ width: "auto" }} onClick={() => setShowModal(true)}>
          + Add New Admin
        </button>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Role</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {admins.map((admin) => (
              <tr key={admin._id}>
                <td>{admin.email}</td>
                <td>
                  <span className={`admin-status-badge ${admin.role === "super-admin" ? "status-active" : "status-active"}`} style={{ background: admin.role === "super-admin" ? "#e0e7ff" : "#def7ec", color: admin.role === "super-admin" ? "#4338ca" : "#03543f" }}>
                    {admin.role}
                  </span>
                </td>
                <td>{new Date(admin.createdAt).toLocaleDateString()}</td>
                <td>
                  <button 
                    className="admin-delete-btn" 
                    disabled={admin.role === "super-admin"}
                    onClick={() => handleDelete(admin._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <h3>Add New Administrator</h3>
            {error && <div className="admin-error-msg">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  value={formData.email} 
                  onChange={(e) => setFormData({...formData, email: e.target.value})} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input 
                   type="password" 
                   value={formData.password} 
                   onChange={(e) => setFormData({...formData, password: e.target.value})} 
                   required 
                />
              </div>
              <div className="form-group">
                <label>Role</label>
                <select 
                  value={formData.role} 
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid var(--color-border)" }}
                >
                  <option value="admin">Regular Admin</option>
                  <option value="super-admin">Super Admin</option>
                </select>
              </div>
              <div className="admin-modal-footer">
                <button type="button" onClick={() => setShowModal(false)} className="admin-edit-btn">Cancel</button>
                <button type="submit" className="admin-main-btn" style={{ width: "auto" }}>Add Admin</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
