"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useCatalog } from "../CatalogProvider";
import { useCart } from "@/context/CartContext";
import { Product } from "@/types/product";

interface DbBundle {
  id: string;
  slug: string;
  name: string;
  description: string;
  discount_amount: number;
  sort_order: number;
  bundle_items: { product_id: string; position: number }[];
}

function formatNaira(amount: number) {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export const RoutineBundles = () => {
  const { products } = useCatalog();
  const { addItem } = useCart();
  const [bundles, setBundles] = useState<DbBundle[]>([]);
  const [addedBundleId, setAddedBundleId] = useState<string | null>(null);

  useEffect(() => {
    const fetchBundles = async () => {
      const { data, error } = await supabase
        .from("bundles")
        .select(
          "id, slug, name, description, discount_amount, sort_order, bundle_items(product_id, position)",
        )
        .eq("is_active", true)
        .order("sort_order", { ascending: true });

      if (!error && data) {
        setBundles(data as DbBundle[]);
      }
    };

    fetchBundles();
  }, []);

  const resolvedBundles = useMemo(() => {
    const productMap = new Map<string, Product>(products.map((p) => [p.id, p]));

    return bundles
      .map((bundle) => {
        const items = [...(bundle.bundle_items ?? [])]
          .sort((a, b) => a.position - b.position)
          .map((bi) => productMap.get(bi.product_id))
          .filter((p): p is Product => Boolean(p));

        const originalTotal = items.reduce((sum, item) => sum + item.priceNgn, 0);
        const bundlePrice = Math.max(
          0,
          originalTotal - Number(bundle.discount_amount || 0),
        );

        return {
          ...bundle,
          items,
          originalTotal,
          bundlePrice,
          savings: originalTotal - bundlePrice,
        };
      })
      .filter((bundle) => bundle.items.length >= 2);
  }, [bundles, products]);

  if (resolvedBundles.length === 0) return null;

  const handleAddBundle = (bundleId: string, items: Product[]) => {
    for (const item of items) {
      addItem(item, 1);
    }
    setAddedBundleId(bundleId);
    window.setTimeout(() => {
      setAddedBundleId((prev) => (prev === bundleId ? null : prev));
    }, 1800);
  };

  return (
    <section className="w-full border-t border-[#E8E5DF] bg-[#FAF9F6] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#3D6B4F]">
            Bundles &amp; Kits
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1C1C1C] sm:text-4xl">
            Save more with complete routines
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-sans text-sm leading-relaxed text-[#6B6A66] sm:text-base">
            Curated kits with everything you need — cheaper than buying each
            product separately.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {resolvedBundles.map((bundle) => {
            const isAdded = addedBundleId === bundle.id;

            return (
              <div
                key={bundle.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E8E5DF] bg-[#FFFFFF] p-6 transition-shadow hover:shadow-sm"
              >
                <div>
                  <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#FAF9F6] p-3">
                    {bundle.items.slice(0, 3).map((item) => (
                      <div
                        key={item.id}
                        className="relative aspect-square overflow-hidden rounded-xl bg-[#FFFFFF]"
                      >
                        <Image
                          src={item.image || "/images/placeholder.png"}
                          alt={item.name}
                          fill
                          sizes="(max-width: 768px) 30vw, 12vw"
                          className="object-contain p-1.5"
                        />
                      </div>
                    ))}
                  </div>

                  <h3 className="mt-5 font-serif text-xl font-semibold text-[#1C1C1C]">
                    {bundle.name}
                  </h3>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#6B6A66]">
                    {bundle.description}
                  </p>
                </div>

                <div className="mt-6">
                  <p className="font-sans text-lg font-semibold text-[#1C1C1C]">
                    {formatNaira(bundle.bundlePrice)}
                  </p>
                  <p className="mt-0.5 font-sans text-xs font-medium text-[#3D6B4F]">
                    Save {formatNaira(bundle.savings)} vs. buying separately
                  </p>

                  <button
                    type="button"
                    onClick={() => handleAddBundle(bundle.id, bundle.items)}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#3D6B4F] px-5 py-3 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:bg-[#315740]"
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-4 w-4" />
                        Added to Bag
                      </>
                    ) : (
                      "Add Kit to Bag"
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default RoutineBundles;
