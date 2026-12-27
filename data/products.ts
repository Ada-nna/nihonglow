import { supabase } from "@/lib/supabase";
import type { Product } from "@/types/product";

interface ProductRow {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  price_ngn: number;
  batch_tag: string;
  in_stock: boolean;
  stock_qty: number | null;
  image_url: string | null;
  description: string | null;
  is_active: boolean;
  subtitle?: string | null;
  size?: string | null;
}

function mapRowToProduct(row: ProductRow): Product {
  const stockQty =
    typeof row.stock_qty === "number" ? Math.max(0, row.stock_qty) : undefined;
  const inStock =
    row.in_stock === false ? false : stockQty === undefined ? true : stockQty > 0;

  return {
    id: row.id,
    name: row.name,
    brand: row.brand,
    category: row.category as Product["category"],
    subtitle: row.subtitle ?? row.description ?? "",
    size: row.size ?? "",
    priceNgn: Number(row.price_ngn),
    image: row.image_url ?? "",
    stockQty,
    inStock,
    batchTag: row.batch_tag ?? undefined,
  };
}

export async function getActiveProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase products fetch error:", error);
    return [];
  }

  return (data ?? []).map(mapRowToProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    console.error("Supabase product detail error:", error);
    return null;
  }

  return data ? mapRowToProduct(data) : null;
}

export const formatNgn = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
