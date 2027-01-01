import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop Japanese Skincare",
  description: "Browse Japanese skincare you can pre-order from Japan to Nigeria.",
  alternates: { canonical: "/products" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
