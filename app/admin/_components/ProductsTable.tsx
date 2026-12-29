"use client";

import React, { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Pencil, Eye, EyeOff, Upload } from "lucide-react";
import { PRODUCT_CATEGORIES, type ProductRow } from "./types";
import { formatNgn } from "@/data/products";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type ProductsTableProps = {
  products: ProductRow[];
  onRefresh: () => Promise<void>;
};

const EMPTY_FORM: Omit<ProductRow, "id"> = {
  slug: "",
  name: "",
  brand: "",
  category: "Toners",
  size: "",
  price_ngn: 0,
  batch_tag: "Batch #01",
  in_stock: true,
  stock_qty: 10,
  image_url: "",
  description: "",
  is_active: true,
};

function toSlug(brand: string, name: string) {
  return `${brand} ${name}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function ProductsTable({ products, onRefresh }: ProductsTableProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<ProductRow, "id">>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError(null);
    setDialogOpen(true);
  };

  const openEdit = (product: ProductRow) => {
    setEditingId(product.id);
    setForm({
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      category: product.category,
      size: product.size || "",
      price_ngn: product.price_ngn,
      batch_tag: product.batch_tag,
      in_stock: product.in_stock,
      stock_qty: product.stock_qty,
      image_url: product.image_url || "",
      description: product.description || "",
      is_active: product.is_active,
    });
    setError(null);
    setDialogOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    const ext = file.name.split(".").pop() || "png";
    const baseName = form.slug || toSlug(form.brand, form.name) || "product";
    const filePath = `${baseName}-${Date.now()}.${ext}`;

    const { error: uploadErr } = await supabase.storage
      .from("product-images")
      .upload(filePath, file, { upsert: true });

    if (uploadErr) {
      setError(`Image upload failed: ${uploadErr.message}`);
      setUploading(false);
      return;
    }

    const { data } = supabase.storage
      .from("product-images")
      .getPublicUrl(filePath);

    setForm((prev) => ({ ...prev, image_url: data.publicUrl }));
    setUploading(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      ...form,
      slug: form.slug.trim() || toSlug(form.brand, form.name),
      size: form.size?.trim() || null,
      image_url: form.image_url?.trim() || null,
      description: form.description?.trim() || null,
      price_ngn: Number(form.price_ngn) || 0,
      stock_qty: Number(form.stock_qty) || 0,
    };

    const query = editingId
      ? supabase.from("products").update(payload).eq("id", editingId)
      : supabase.from("products").insert(payload);

    const { data, error: dbErr } = await query.select();

    if (dbErr || !data?.length) {
      setError(
        dbErr?.message ??
          "Nothing was saved. Check the RLS policies on products.",
      );
      setSaving(false);
      return;
    }

    await onRefresh();
    setSaving(false);
    setDialogOpen(false);
  };

  const handleDialogChange = (open: boolean) => {
    setDialogOpen(open);
    if (!open) {
      setEditingId(null);
      setForm(EMPTY_FORM);
      setError(null);
    }
  };

  const toggleActive = async (product: ProductRow) => {
    await supabase
      .from("products")
      .update({ is_active: !product.is_active })
      .eq("id", product.id);
    await onRefresh();
  };

  const toggleStock = async (product: ProductRow) => {
    await supabase
      .from("products")
      .update({ in_stock: !product.in_stock })
      .eq("id", product.id);
    await onRefresh();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl font-semibold">Products</h2>
          <p className="font-sans text-xs text-[#6B6A66]">
            Manage Batch #01 catalog, pricing, stock, and visibility.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1C1C] px-4 py-2 font-sans text-xs font-medium text-[#FAF9F6] hover:opacity-90"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Product
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#E8E5DF] bg-white">
        {products.length === 0 ? (
          <div className="p-10 text-center font-sans text-sm text-[#6B6A66]">
            No products yet. Click <strong>Add Product</strong> to create your
            first listing.
          </div>
        ) : (
          <table className="w-full min-w-195 text-left font-sans text-xs">
            <thead className="border-b border-[#E8E5DF] bg-[#FAF9F6] text-[11px] uppercase tracking-wider text-[#6B6A66]">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Size</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Edit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E5DF]">
              {products.map((p) => (
                <tr key={p.id} className="align-middle hover:bg-[#FAF9F6]/60">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {p.image_url ? (
                        <img
                          src={p.image_url}
                          alt={p.name}
                          className="h-10 w-10 rounded-lg border border-[#E8E5DF] object-cover"
                        />
                      ) : (
                        <div className="h-10 w-10 rounded-lg border border-[#E8E5DF] bg-[#EFECE6]" />
                      )}
                      <div>
                        <p className="font-semibold text-[#1C1C1C]">{p.name}</p>
                        <p className="text-[11px] text-[#6B6A66]">
                          {p.brand} · {p.batch_tag}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[#4A4A48]">{p.category}</td>
                  <td className="px-4 py-3 text-[#4A4A48]">{p.size || "—"}</td>
                  <td className="px-4 py-3 font-semibold text-[#1C1C1C]">
                    {formatNgn(p.price_ngn)}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleStock(p)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        p.in_stock
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {p.in_stock
                        ? `In stock (${p.stock_qty})`
                        : "Out of stock"}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleActive(p)}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        p.is_active
                          ? "bg-[#1C1C1C] text-[#FAF9F6]"
                          : "bg-[#EFECE6] text-[#6B6A66]"
                      }`}
                    >
                      {p.is_active ? (
                        <>
                          <Eye className="h-3 w-3" /> Active
                        </>
                      ) : (
                        <>
                          <EyeOff className="h-3 w-3" /> Hidden
                        </>
                      )}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => openEdit(p)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#E8E5DF] px-3 py-1 text-[11px] font-medium hover:bg-[#EFECE6]"
                    >
                      <Pencil className="h-3 w-3" /> Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={handleDialogChange}>
        <DialogContent className="max-h-[90vh] overflow-y-auto border-[#E8E5DF] bg-[#FAF9F6] sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl">
              {editingId ? "Edit Product" : "Add New Product"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4 font-sans text-xs">
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-red-700">
                {error}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block font-medium text-[#4A4A48]">
                  Brand *
                </label>
                <input
                  required
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  placeholder="Bioré UV"
                  className="w-full rounded-lg border border-[#E8E5DF] bg-white px-3 py-2 outline-none focus:border-[#1C1C1C]"
                />
              </div>
              <div>
                <label className="mb-1 block font-medium text-[#4A4A48]">
                  Product Name *
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Aqua Rich Watery Essence"
                  className="w-full rounded-lg border border-[#E8E5DF] bg-white px-3 py-2 outline-none focus:border-[#1C1C1C]"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="mb-1 block font-medium text-[#4A4A48]">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  className="w-full rounded-lg border border-[#E8E5DF] bg-white px-2.5 py-2 outline-none focus:border-[#1C1C1C]"
                >
                  {PRODUCT_CATEGORIES.map((c: string) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block font-medium text-[#4A4A48]">
                  Size
                </label>
                <input
                  value={form.size || ""}
                  onChange={(e) => setForm({ ...form, size: e.target.value })}
                  placeholder="70g"
                  className="w-full rounded-lg border border-[#E8E5DF] bg-white px-3 py-2 outline-none focus:border-[#1C1C1C]"
                />
              </div>
              <div>
                <label className="mb-1 block font-medium text-[#4A4A48]">
                  Batch Tag
                </label>
                <input
                  value={form.batch_tag}
                  onChange={(e) =>
                    setForm({ ...form, batch_tag: e.target.value })
                  }
                  placeholder="Batch #01"
                  className="w-full rounded-lg border border-[#E8E5DF] bg-white px-3 py-2 outline-none focus:border-[#1C1C1C]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block font-medium text-[#4A4A48]">
                  Price (NGN) *
                </label>
                <input
                  type="number"
                  required
                  min={0}
                  value={form.price_ngn}
                  onChange={(e) =>
                    setForm({ ...form, price_ngn: Number(e.target.value) })
                  }
                  className="w-full rounded-lg border border-[#E8E5DF] bg-white px-3 py-2 outline-none focus:border-[#1C1C1C]"
                />
              </div>
              <div>
                <label className="mb-1 block font-medium text-[#4A4A48]">
                  Stock Qty
                </label>
                <input
                  type="number"
                  min={0}
                  value={form.stock_qty}
                  onChange={(e) =>
                    setForm({ ...form, stock_qty: Number(e.target.value) })
                  }
                  className="w-full rounded-lg border border-[#E8E5DF] bg-white px-3 py-2 outline-none focus:border-[#1C1C1C]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block font-medium text-[#4A4A48]">
                Slug (auto-generated if blank)
              </label>
              <input
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="biore-uv-aqua-rich"
                className="w-full rounded-lg border border-[#E8E5DF] bg-white px-3 py-2 outline-none focus:border-[#1C1C1C]"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium text-[#4A4A48]">
                Product Image
              </label>
              <div className="flex items-center gap-2">
                <input
                  value={form.image_url || ""}
                  onChange={(e) =>
                    setForm({ ...form, image_url: e.target.value })
                  }
                  placeholder="Paste URL or upload"
                  className="flex-1 rounded-lg border border-[#E8E5DF] bg-white px-3 py-2 outline-none focus:border-[#1C1C1C]"
                />
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E8E5DF] bg-white px-3 py-2 font-medium hover:bg-[#EFECE6]">
                  <Upload className="h-3.5 w-3.5" />
                  {uploading ? "..." : "Upload"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <div>
              <label className="mb-1 block font-medium text-[#4A4A48]">
                Description
              </label>
              <textarea
                rows={3}
                value={form.description || ""}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Short description shown on storefront"
                className="w-full rounded-lg border border-[#E8E5DF] bg-white px-3 py-2 outline-none focus:border-[#1C1C1C]"
              />
            </div>

            <div className="flex items-center gap-5 pt-1">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.in_stock}
                  onChange={(e) =>
                    setForm({ ...form, in_stock: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-[#E8E5DF] accent-[#1C1C1C] cursor-pointer"
                />
                In stock
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(e) =>
                    setForm({ ...form, is_active: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-[#E8E5DF] accent-[#1C1C1C] cursor-pointer"
                />
                Visible on storefront
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDialogOpen(false)}
                className="rounded-full border border-[#E8E5DF] bg-white px-4 py-2 font-medium hover:bg-[#EFECE6]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-full bg-[#1C1C1C] px-5 py-2 font-medium text-[#FAF9F6] hover:opacity-90 disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Save Changes"
                    : "Create Product"}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
