import { Category, Product } from "@/types/product";

export const CATEGORIES: Category[] = [
  "All",
  "Sunscreens",
  "Brightening",
  "Toners",
  "Cleansers",
];

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: "biore-uv-aqua-rich",
    brand: "Bioré UV",
    name: "Aqua Rich Watery Essence",
    subtitle: "Lightweight SPF 50+ PA++++, zero white cast",
    category: "Sunscreens",
    size: "70g",
    priceNgn: 16500,
    image: "/images/products/bioreUV.png",
    badge: "Bestseller",
  },
  {
    id: "melano-cc-essence",
    brand: "Rohto Melano CC",
    name: "Vitamin C Brightening Essence",
    subtitle: "Targets dark spots & post-acne marks",
    category: "Brightening",
    size: "20ml",
    priceNgn: 18500,
    image: "/images/products/vitc.png",
    badge: "Batch Favorite",
  },
  {
    id: "hada-labo-gokujyun",
    brand: "Hada Labo",
    name: "Gokujyun Hydrating Lotion",
    subtitle: "Multi-weight hyaluronic acid barrier toner",
    category: "Toners",
    size: "170ml",
    priceNgn: 15000,
    image: "/images/products/hadalabo.png",
  },
  {
    id: "dhc-cleansing-oil",
    brand: "DHC",
    name: "Deep Cleansing Oil",
    subtitle: "Melts sunscreen & makeup without stripping",
    category: "Cleansers",
    size: "70ml",
    priceNgn: 19000,
    image: "/images/products/DCO.png",
  },
  {
    id: "anessa-perfect-uv",
    brand: "Shiseido Anessa",
    name: "Perfect UV Skincare Milk",
    subtitle: "Sweat- & humidity-resistant SPF 50+ PA++++",
    category: "Sunscreens",
    size: "60ml",
    priceNgn: 36000,
    image: "/images/products/anessa.png",
    badge: "Humid Weather",
  },
  {
    id: "curel-foaming-wash",
    brand: "Curél",
    name: "Intensive Moisture Foaming Wash",
    subtitle: "Ceramide-safe cleanser for sensitive skin",
    category: "Cleansers",
    size: "150ml",
    priceNgn: 22500,
    image: "/images/products/curel.png",
  },
  {
    id: "kikumasamune-high-moist",
    brand: "Kikumasamune",
    name: "Sake Skin Lotion High Moist",
    subtitle: "Brightening rice ferment & ceramide toner",
    category: "Toners",
    size: "500ml",
    priceNgn: 17500,
    image: "/images/products/sake.png",
  },
  {
    id: "naturie-hatomugi-gel",
    brand: "Naturie",
    name: "Hatomugi Skin Conditioning Gel",
    subtitle: "Oil-free cooling gel moisturizer for heat",
    category: "Toners",
    size: "180g",
    priceNgn: 14500,
    image: "/images/products/naturie.png",
  },
];

export const PRODUCTS = FEATURED_PRODUCTS;

export const formatNgn = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
