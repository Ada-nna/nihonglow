import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Track Your Order",
  description:
    "Enter your reference code to check the status of your order or request.",
  alternates: { canonical: "/track" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
