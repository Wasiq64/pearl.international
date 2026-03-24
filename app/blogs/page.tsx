import React from "react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blogs — Pearl International",
  description: "Read the latest articles, tips, and guides from Pearl International.",
};

const blogPosts = [
  {
    id: 1,
    title: "Top 10 Must-Have Electronics for Your Home in 2026",
    excerpt: "Discover the essential electronics that every modern home needs, from smart TVs to energy-efficient appliances.",
    date: "March 15, 2026",
    category: "Electronics",
  },
  {
    id: 2,
    title: "How to Choose the Perfect Dinner Set for Your Family",
    excerpt: "A comprehensive guide to selecting crockery that matches your style, needs, and budget.",
    date: "March 10, 2026",
    category: "Crockery",
  },
  {
    id: 3,
    title: "Eco-Friendly Disposable Alternatives You Should Know About",
    excerpt: "Explore sustainable disposable options that are better for the environment without compromising quality.",
    date: "March 5, 2026",
    category: "Disposable Items",
  },
  {
    id: 4,
    title: "Organize Your Workspace: Essential Stationery Guide",
    excerpt: "Transform your desk into a productivity powerhouse with these must-have stationery items.",
    date: "February 28, 2026",
    category: "Stationery",
  },
  {
    id: 5,
    title: "Smart Shopping Tips: How to Get the Best Deals Online",
    excerpt: "Learn expert strategies to save money while shopping for quality products online.",
    date: "February 20, 2026",
    category: "Tips",
  },
  {
    id: 6,
    title: "The Art of Table Setting: Crockery Arrangement Guide",
    excerpt: "Master the art of setting a beautiful table for every occasion with our step-by-step guide.",
    date: "February 15, 2026",
    category: "Crockery",
  },
];

export default function BlogsPage() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Our Blog</h1>
          <p>Tips, guides, and stories from Pearl International</p>
        </div>
      </div>
      <div className="container" style={{ padding: "40px 16px" }}>
        <div className="breadcrumb">
          <Link href="/">Home</Link>
          <span className="sep">/</span>
          <span>Blogs</span>
        </div>
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <div key={post.id} className="blog-card">
              <div className="blog-card-img">📝</div>
              <div className="blog-card-body">
                <div className="blog-card-date">
                  {post.date} • {post.category}
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
