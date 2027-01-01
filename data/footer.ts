export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Shop Batch #01",
    links: [
      { label: "All Products", href: "/products" },
      { label: "Sunscreens", href: "/products?category=sunscreens" },
      { label: "Brightening", href: "/products?category=brightening" },
      { label: "Hydrating Toners", href: "/products?category=toners" },
      { label: "Cleansers", href: "/products?category=cleansers" },
    ],
  },
  {
    title: "Support & Logistics",
    links: [
      { label: "How It Works", href: "/#how-it-works" },
      { label: "Request a Product", href: "/request" },
      { label: "Track Order", href: "/track" },
      { label: "FAQs", href: "/#faq" },
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Instagram", href: "https://instagram.com/shopdewferry" },
      { label: "TikTok", href: "https://tiktok.com/dewferry" },
      { label: "WhatsApp", href: "https://wa.me/2348104041508" },
      { label: "cynnieokafor@gmail.com", href: "mailto:cynnieokafor@gmail.com" },
    ],
  },
];

export const LEGAL_LINKS: FooterLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Refund Policy", href: "/refunds" },
];
