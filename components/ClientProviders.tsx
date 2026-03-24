"use client";
import React, { ReactNode } from "react";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";

export default function ClientProviders({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <WishlistProvider>
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileBottomNav />
      </WishlistProvider>
    </CartProvider>
  );
}
