"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, Pencil, Trash2, X, Check, Package } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface AdminProduct {
  id: string;
  name: string;
  brand?: string;
  price_ngn: number;
  image?: string;
}

interface BundleRow {
  id: string;
  slug: string;
  name: string;
  description: string;
  discount_amount: number;
  is_active: boolean;
  sort_order: number;
  bundle_items: { product_id: string; position: number }[];
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function formatNaira(amount: number) {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export const BundlesManager = () => {
  const [bundles, setBundles] = useState<BundleRow[]>([]);
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [discountAmount, setDiscountAmount] = useState<string>("0");
  const [sortOrder, setSortOrder] = useState<string>("0");
  const [isActive, setIsActive] = useState(true);
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    const [bundlesRes, productsRes] = await Promise.all([
      supabase
        .from("bundles")
        .select(
          "id, slug, name, description, discount_amount, is_active, sort_order, bundle_items(product_id, position)",
        )
        .order("sort_order", { ascending: true }),
      supabase
        .from("products")
        .select("id, name, brand, price_ngn, image")
        .order("name", { ascending: true }),
    ]);

    if (bundlesRes.error) {
      setError(bundlesRes.error.message);
    } else {
      setBundles((bundlesRes.data as BundleRow[]) ?? []);
    }

    if (productsRes.error) {
      setError((prev) => prev ?? productsRes.error.message);
    } else {
      setProducts((productsRes.data as AdminProduct[]) ?? []);
    }

    setIsLoading(false);
  }, [supabase]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const productMap = useMemo(
    () => new Map(products.map((p) => [p.id, p])),
    [products],
  );

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setSlug("");
    setDescription("");
    setDiscountAmount("0");
    setSortOrder("0");
    setIsActive(true);
    setSelectedProductIds([]);
    setError(null);
  };

  const openCreateModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const openEditModal = (bundle: BundleRow) => {
    setEditingId(bundle.id);
    setName(bundle.name);
    setSlug(bundle.slug);
    setDescription(bundle.description);
    setDiscountAmount(String(bundle.discount_amount ?? 0));
    setSortOrder(String(bundle.sort_order ?? 0));
    setIsActive(bundle.is_active);
    setSelectedProductIds(
      [...(bundle.bundle_items ?? [])]
        .sort((a, b) => a.position - b.position)
        .map((bi) => bi.product_id),
    );
    setError(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    resetForm();
  };

  const toggleProduct = (productId: string) => {
    setSelectedProductIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  const selectedOriginalTotal = useMemo(() => {
    return selectedProductIds.reduce(
      (sum, id) => sum + (productMap.get(id)?.price_ngn ?? 0),
      0,
    );
  }, [selectedProductIds, productMap]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Bundle name is required.");
      return;
    }
    if (selectedProductIds.length < 2) {
      setError(
        "Select at least 2 products so the bundle appears on the landing page.",
      );
      return;
    }

    setIsSaving(true);
    setError(null);

    const payload = {
      name: name.trim(),
      slug: slug.trim() ? slugify(slug) : slugify(name),
      description: description.trim(),
      discount_amount: Math.max(0, Number(discountAmount) || 0),
      sort_order: Number(sortOrder) || 0,
      is_active: isActive,
    };

    try {
      let bundleId = editingId;

      if (editingId) {
        const { error: updateErr } = await supabase
          .from("bundles")
          .update(payload)
          .eq("id", editingId);
        if (updateErr) throw updateErr;

        const { error: clearErr } = await supabase
          .from("bundle_items")
          .delete()
          .eq("bundle_id", editingId);
        if (clearErr) throw clearErr;
      } else {
        const { data: inserted, error: insertErr } = await supabase
          .from("bundles")
          .insert(payload)
          .select("id")
          .single();
        if (insertErr) throw insertErr;
        bundleId = inserted.id;
      }

      if (bundleId) {
        const itemsPayload = selectedProductIds.map((productId, index) => ({
          bundle_id: bundleId,
          product_id: productId,
          position: index,
        }));

        const { error: itemsErr } = await supabase
          .from("bundle_items")
          .insert(itemsPayload);
        if (itemsErr) throw itemsErr;
      }

      await loadData();
      closeModal();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to save bundle.";
      setError(message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleActive = async (bundle: BundleRow) => {
    const { error: toggleErr } = await supabase
      .from("bundles")
      .update({ is_active: !bundle.is_active })
      .eq("id", bundle.id);

    if (toggleErr) {
      setError(toggleErr.message);
      return;
    }
    await loadData();
  };

  const handleDelete = async (bundleId: string) => {
    const confirmed = window.confirm(
      "Delete this bundle? The individual products will remain in your catalog.",
    );
    if (!confirmed) return;

    const { error: delErr } = await supabase
      .from("bundles")
      .delete()
      .eq("id", bundleId);

    if (delErr) {
      setError(delErr.message);
      return;
    }
    await loadData();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#1C1C1C]">
            Bundles &amp; Kits
          </h2>
          <p className="mt-1 font-sans text-sm text-[#6B6A66]">
            Group 2+ products into routine kits. Active bundles appear on the
            landing page automatically.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 rounded-full bg-[#1C1C1C] px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6] transition-colors hover:bg-[#333333]"
        >
          <Plus className="h-4 w-4" />
          New Bundle
        </button>
      </div>

      {error && !isModalOpen && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-sans text-sm text-red-700">
          {error}
        </div>
      )}

      {isLoading ? (
        <p className="py-10 text-center font-sans text-sm text-[#6B6A66]">
          Loading bundles...
        </p>
      ) : bundles.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#DEDAD2] bg-[#FFFFFF] py-14 text-center">
          <Package className="h-8 w-8 text-[#8E8D88]" />
          <p className="mt-3 font-serif text-lg font-medium text-[#1C1C1C]">
            No bundles yet
          </p>
          <p className="mt-1 max-w-sm font-sans text-sm text-[#6B6A66]">
            Create your first routine kit to display it in the &ldquo;Save more
            with complete routines&rdquo; section on the landing page.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {bundles.map((bundle) => {
            const items = [...(bundle.bundle_items ?? [])]
              .sort((a, b) => a.position - b.position)
              .map((bi) => productMap.get(bi.product_id))
              .filter((p): p is AdminProduct => Boolean(p));

            const originalTotal = items.reduce((s, p) => s + p.price_ngn, 0);
            const finalPrice = Math.max(
              0,
              originalTotal - Number(bundle.discount_amount || 0),
            );

            return (
              <div
                key={bundle.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E8E5DF] bg-[#FFFFFF] p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#1C1C1C]">
                        {bundle.name}
                      </h3>
                      <p className="mt-0.5 font-sans text-xs text-[#8E8D88]">
                        /{bundle.slug} · Order #{bundle.sort_order}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleToggleActive(bundle)}
                      className={`rounded-full px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider ${
                        bundle.is_active
                          ? "bg-[#E6EFE9] text-[#3D6B4F]"
                          : "bg-[#EFECE6] text-[#6B6A66]"
                      }`}
                    >
                      {bundle.is_active ? "Active" : "Paused"}
                    </button>
                  </div>

                  <p className="mt-2 font-sans text-sm text-[#4A4A48]">
                    {bundle.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {items.map((item) => (
                      <span
                        key={item.id}
                        className="rounded-full border border-[#E8E5DF] bg-[#FAF9F6] px-2.5 py-1 font-sans text-xs text-[#1C1C1C]"
                      >
                        {item.name}
                      </span>
                    ))}
                    {items.length < 2 && (
                      <span className="rounded-full bg-amber-50 px-2.5 py-1 font-sans text-xs text-amber-700">
                        Needs 2+ products to show
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E8E5DF] pt-4">
                  <div className="font-sans text-sm">
                    <span className="font-semibold text-[#1C1C1C]">
                      {formatNaira(finalPrice)}
                    </span>{" "}
                    <span className="text-xs text-[#8E8D88] line-through">
                      {formatNaira(originalTotal)}
                    </span>{" "}
                    <span className="text-xs font-medium text-[#3D6B4F]">
                      (-{formatNaira(Number(bundle.discount_amount || 0))})
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEditModal(bundle)}
                      className="rounded-full border border-[#DEDAD2] p-2 text-[#4A4A48] hover:border-[#1C1C1C] hover:text-[#1C1C1C]"
                      aria-label="Edit bundle"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(bundle.id)}
                      className="rounded-full border border-[#DEDAD2] p-2 text-red-600 hover:border-red-300 hover:bg-red-50"
                      aria-label="Delete bundle"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[#FAF9F6] p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-semibold text-[#1C1C1C]">
                {editingId ? "Edit Bundle" : "Create Bundle"}
              </h3>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-full p-2 text-[#6B6A66] hover:bg-[#EFECE6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {error && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 font-sans text-sm text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSave} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-sans text-xs font-medium uppercase tracking-wider text-[#6B6A66]">
                    Bundle Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Barrier Reset Set"
                    className="mt-1.5 w-full rounded-xl border border-[#DEDAD2] bg-[#FFFFFF] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] focus:border-[#1C1C1C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium uppercase tracking-wider text-[#6B6A66]">
                    Slug (optional)
                  </label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="barrier-reset-set"
                    className="mt-1.5 w-full rounded-xl border border-[#DEDAD2] bg-[#FFFFFF] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] focus:border-[#1C1C1C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-sans text-xs font-medium uppercase tracking-wider text-[#6B6A66]">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={2}
                  placeholder="Gentle cleanser, hydrating toner, and calming moisturizer."
                  className="mt-1.5 w-full rounded-xl border border-[#DEDAD2] bg-[#FFFFFF] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] focus:border-[#1C1C1C] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block font-sans text-xs font-medium uppercase tracking-wider text-[#6B6A66]">
                    Discount (₦)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={discountAmount}
                    onChange={(e) => setDiscountAmount(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#DEDAD2] bg-[#FFFFFF] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] focus:border-[#1C1C1C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium uppercase tracking-wider text-[#6B6A66]">
                    Sort Order
                  </label>
                  <input
                    type="number"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#DEDAD2] bg-[#FFFFFF] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] focus:border-[#1C1C1C] focus:outline-none"
                  />
                </div>

                <div className="flex items-end pb-2">
                  <label className="inline-flex cursor-pointer items-center gap-2 font-sans text-sm text-[#1C1C1C]">
                    <input
                      type="checkbox"
                      checked={isActive}
                      onChange={(e) => setIsActive(e.target.checked)}
                      className="h-4 w-4 accent-[#3D6B4F]"
                    />
                    Active on storefront
                  </label>
                </div>
              </div>

              {/* Product Multi-select */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="block font-sans text-xs font-medium uppercase tracking-wider text-[#6B6A66]">
                    Select Products ({selectedProductIds.length} selected)
                  </label>
                  <span className="font-sans text-xs text-[#3D6B4F]">
                    Total: {formatNaira(selectedOriginalTotal)} →{" "}
                    {formatNaira(
                      Math.max(
                        0,
                        selectedOriginalTotal - (Number(discountAmount) || 0),
                      ),
                    )}
                  </span>
                </div>

                <div className="mt-2 max-h-56 space-y-1.5 overflow-y-auto rounded-2xl border border-[#DEDAD2] bg-[#FFFFFF] p-2.5">
                  {products.map((product) => {
                    const checked = selectedProductIds.includes(product.id);
                    return (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => toggleProduct(product.id)}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left font-sans text-sm transition-colors ${
                          checked
                            ? "bg-[#E6EFE9] text-[#1C1C1C]"
                            : "hover:bg-[#FAF9F6] text-[#4A4A48]"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded border ${
                              checked
                                ? "border-[#3D6B4F] bg-[#3D6B4F] text-white"
                                : "border-[#CFCBC2] bg-white"
                            }`}
                          >
                            {checked && <Check className="h-3 w-3" />}
                          </span>
                          <span>
                            {product.name}
                            {product.brand ? (
                              <span className="text-xs text-[#8E8D88]">
                                {" "}
                                · {product.brand}
                              </span>
                            ) : null}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-[#1C1C1C]">
                          {formatNaira(product.price_ngn)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-full border border-[#DEDAD2] px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-wider text-[#4A4A48] hover:bg-[#EFECE6]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="rounded-full bg-[#3D6B4F] px-6 py-2.5 font-sans text-xs font-semibold uppercase tracking-wider text-[#FAF9F6] transition-colors hover:bg-[#315740] disabled:opacity-60"
                >
                  {isSaving
                    ? "Saving..."
                    : editingId
                      ? "Save Changes"
                      : "Create Bundle"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
