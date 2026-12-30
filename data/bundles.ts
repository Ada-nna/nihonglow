export interface BundleConfig {
  id: string;
  name: string;
  description: string;
  productIds: string[];
  discountAmount: number;
}

export const BUNDLES: BundleConfig[] = [
  {
    id: "barrier-reset-kit",
    name: "Barrier Reset Set",
    description: "Gentle cleanser, hydrating toner, and calming moisturizer.",
    productIds: ["prod-id-1", "prod-id-2", "prod-id-3"],
    discountAmount: 5000,
  },
  {
    id: "glow-protection-kit",
    name: "Brightening & SPF Duo",
    description: "Vitamin C serum paired with lightweight Japanese sunscreen.",
    productIds: ["prod-id-4", "prod-id-5"],
    discountAmount: 3500,
  },
  {
    id: "everyday-essentials-kit",
    name: "Everyday Essentials",
    description: "Three daily staples for clean, hydrated, protected skin.",
    productIds: ["prod-id-6", "prod-id-7", "prod-id-8"],
    discountAmount: 6000,
  },
];