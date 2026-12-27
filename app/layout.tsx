import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { ScrollToTop } from "./components/ScrollToTop";
import { CatalogProvider } from "./components/CatalogProvider";
import { CartDrawer } from "./components/cart/CartDrawer";
import Footer from "./components/footer/Footer";
import SiteHeader from "./components/navigation/SiteHeader";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nihonglow | Authentic Japanese Skincare",
  description:
    "Pre-order curated Japanese skincare or request custom sourcing directly from Japan to Nigeria.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-full flex-col bg-[#FAF9F6] font-sans text-[#1C1C1C]"
      >
        <CatalogProvider>
          <CartProvider>
            <ScrollToTop />
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartDrawer />
          </CartProvider>
        </CatalogProvider>
      </body>
    </html>
  );
}
