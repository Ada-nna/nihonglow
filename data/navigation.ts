export interface NavCategory {
  title: string;
  href: string;
  description: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export const SHOP_CATEGORIES: NavCategory[] = [
  {
    title: "All Pre-Orders",
    href: "/products",
    description: "Browse the full Batch #01 curated Japanese skincare lineup.",
  },
  {
    title: "Sunscreens",
    href: "/products?category=sunscreen",
    description: "Lightweight, zero white-cast SPF for hot & humid weather.",
  },
  {
    title: "Dark Spots & Brightening",
    href: "/products?category=brightening",
    description: "Vitamin C essences and serums for hyperpigmentation.",
  },
  {
    title: "Hydrating Lotions",
    href: "/products?category=toners",
    description: "Gentle Japanese toners and barrier-repair staples.",
  },
];

export const DIRECT_LINKS: NavLinkItem[] = [
  { label: "Request a Product", href: "/request" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Track Order", href: "/track" },
  { label: "About Us", href: "/about" },
];