"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  image: string;
  slug: string;
}

const WishlistContext = createContext<{
  items: WishlistItem[];
  addItem: (item: WishlistItem) => void;
  removeItem: (id: string) => void;
  toggleItem: (item: WishlistItem) => void;
  isInWishlist: (id: string) => boolean;
  totalItems: number;
} | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>([]);

  const addItem = (item: WishlistItem) =>
    setItems((prev) => (prev.find((i) => i.id === item.id) ? prev : [...prev, item]));
  const removeItem = (id: string) =>
    setItems((prev) => prev.filter((i) => i.id !== id));
  const toggleItem = (item: WishlistItem) =>
    items.find((i) => i.id === item.id) ? removeItem(item.id) : addItem(item);
  const isInWishlist = (id: string) => items.some((i) => i.id === id);

  return (
    <WishlistContext.Provider
      value={{ items, addItem, removeItem, toggleItem, isInWishlist, totalItems: items.length }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
