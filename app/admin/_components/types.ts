export type OrderItem = {
  id: string;
  brand?: string;
  name: string;
  size?: string;
  quantity: number;
  priceNgn?: number;
};

export type OrderRow = {
  id: string;
  reference_code: string;
  batch_name: string;
  full_name: string;
  email: string;
  phone: string | null;
  state: string | null;
  city: string | null;
  address: string | null;
  items: OrderItem[];
  subtotal_ngn: number;
  payment_method: string | null;
  status: string;
  notes: string | null;
  created_at: string;
};

export type RequestRow = {
  id: string;
  reference_code: string;
  full_name?: string;
  customer_name?: string;
  email?: string;
  whatsapp?: string | null;
  product_name?: string;
  quantity?: number;
  image_url?: string | null;
  notes?: string | null;
  status: string;
  created_at: string;
};

export type ShoppingListItem = {
  key: string;
  brand: string;
  name: string;
  size: string;
  totalQty: number;
  orderRefs: string[];
};

export const ORDER_STATUSES = [
  "Awaiting Payment Confirmation",
  "Payment Confirmed",
  "Sourced in Japan",
  "Dispatched to Lagos",
  "Ready for Pickup",
];

export const REQUEST_STATUSES = [
  "Quote Review (Pending Stock Check)",
  "Quote Sent",
  "Approved / Paid",
  "Sourced in Japan",
  "Dispatched to Lagos",
  "Out of Stock / Closed",
];

export type ProductRow = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  size: string | null;
  price_ngn: number;
  batch_tag: string;
  in_stock: boolean;
  stock_qty: number;
  image_url: string | null;
  description: string | null;
  is_active: boolean;
  created_at?: string;
};

export const PRODUCT_CATEGORIES = [
  "Toners",
  "Sunscreens",
  "Brightening",
  "Cleansers",
  "Moisturizers",
  "Treatments",
  "Body Care",
];

export function cleanPhone(phone?: string | null): string {
  if (!phone) return "";
  return phone.replace(/[^\d]/g, "");
}
