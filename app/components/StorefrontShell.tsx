"use client";

import React from "react";
import { usePathname } from "next/navigation";
import SiteHeader from "./navigation/SiteHeader";
import Footer from "./footer/Footer";
import { CartDrawer } from "./cart/CartDrawer";

export function StorefrontShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <main className="flex-1">{children}</main>;
  }

  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
    </>
  );
}