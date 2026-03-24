"use client";
import React, { useState, useEffect } from "react";

interface Product {
  _id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  inStock: boolean;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    category: "electronics",
    price: 0,
    brand: "",
    description: "",
    image: "",
    inStock: true,
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (res.ok) fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setShowModal(false);
        fetchProducts();
        setFormData({
          name: "",
          slug: "",
          category: "electronics",
          price: 0,
          brand: "",
          description: "",
          image: "",
          inStock: true,
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <h2>Manage Products</h2>
        <button className="admin-main-btn" style={{ width: "auto" }} onClick={() => setShowModal(true)}>
          + Add New Product
        </button>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>Rs. {p.price.toLocaleString()}</td>
                <td>
                  <span className={`admin-status-badge ${p.inStock ? "status-active" : "status-inactive"}`}>
                    {p.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </td>
                <td className="admin-action-btns">
                  <button className="admin-edit-btn">Edit</button>
                  <button className="admin-delete-btn" onClick={() => handleDelete(p._id)}>Delete</button>
                </td>
              </tr>
            ))}
            {products.length === 0 && !loading && (
              <tr>
                <td colSpan={5} style={{ textAlign: "center", padding: "40px" }}>No products found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <h3>Add New Product</h3>
            <form onSubmit={handleSubmit}>
              <div className="admin-form-grid">
                <div className="form-group form-group-full">
                  <label>Product Name</label>
                  <input 
                    type="text" 
                    value={formData.name} 
                    onChange={(e) => setFormData({...formData, name: e.target.value})} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Slug</label>
                  <input 
                    type="text" 
                    value={formData.slug} 
                    onChange={(e) => setFormData({...formData, slug: e.target.value})} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select 
                    value={formData.category} 
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid var(--color-border)" }}
                  >
                    <option value="electronics">Electronics</option>
                    <option value="disposable-items">Disposable Items</option>
                    <option value="stationery">Stationery</option>
                    <option value="crockery">Crockery</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Price</label>
                  <input 
                    type="number" 
                    value={formData.price} 
                    onChange={(e) => setFormData({...formData, price: Number(e.target.value)})} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Brand</label>
                  <input 
                    type="text" 
                    value={formData.brand} 
                    onChange={(e) => setFormData({...formData, brand: e.target.value})} 
                  />
                </div>
                <div className="form-group form-group-full">
                  <label>Description</label>
                  <textarea 
                    value={formData.description} 
                    onChange={(e) => setFormData({...formData, description: e.target.value})} 
                  />
                </div>
              </div>
              <div className="admin-modal-footer">
                <button type="button" onClick={() => setShowModal(false)} className="admin-edit-btn">Cancel</button>
                <button type="submit" className="admin-main-btn" style={{ width: "auto" }}>Create Product</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
