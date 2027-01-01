import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { ScrollToTop } from "./components/ScrollToTop";
import { CatalogProvider } from "./components/CatalogProvider";
import { StorefrontShell } from "./components/StorefrontShell";

const SITE_URL = "https://dewferry.com";
const DESCRIPTION =
  "Japanese and Korean skincare, sourced in Japan for Nigeria. Take the 5-question skin quiz and join the waitlist.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dewferry | J-Beauty & K-Beauty for Nigeria",
    template: "%s | Dewferry",
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "Dewferry",
    title: "Dewferry | J-Beauty & K-Beauty for Nigeria",
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Dewferry skincare",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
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
            <StorefrontShell>
              {children}
              <Analytics />
            </StorefrontShell>
          </CartProvider>
        </CatalogProvider>
      </body>
    </html>
  );
}
