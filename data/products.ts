import { supabase } from "@/lib/supabase";

export interface Product {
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

  return data ?? [];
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

  return data;
}

export const formatNgn = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);