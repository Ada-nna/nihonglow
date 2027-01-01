import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Request a Product",
  description:
    "Cannot find it? Send a name, link or photo and we will check if we can source it from Japan.",
  alternates: { canonical: "/request" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
