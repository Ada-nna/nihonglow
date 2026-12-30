"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { ArrowLeft, Check, ShoppingBag } from "lucide-react";
import { useCatalog } from "@/app/components/CatalogProvider";
import { useCart } from "@/context/CartContext";
import { ApothecaryLoader } from "@/app/components/loading/ApothecaryLoader";
import { formatNgn } from "@/data/products";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { products, isLoading } = useCatalog();
  const { addItem } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const product = products.find((p) => p.id === id);

  if (isLoading && products.length === 0) {
    return (
      <section className="w-full bg-[#FAF9F6] py-20">
        <ApothecaryLoader label="Loading product..." />
      </section>
    );
  }

  if (!product) {
    return (
      <section className="w-full bg-[#FAF9F6] py-20">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <h1 className="font-serif text-3xl font-semibold text-[#1C1C1C]">
            Product not found
          </h1>
          <p className="mt-2 font-sans text-sm text-[#6B6A66]">
            This item may have been removed or isn&apos;t in the current batch.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1C1C1C] px-5 py-2.5 font-sans text-sm font-medium text-[#FAF9F6] transition-opacity hover:opacity-90"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all products
          </Link>
        </div>
      </section>
    );
  }

  const isSoldOut =
    product.inStock === false ||
    (typeof product.stockQty === "number" && product.stockQty <= 0);

  const handleAdd = () => {
    addItem(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <section className="w-full bg-[#FAF9F6] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 font-sans text-sm text-[#4A4A48] transition-colors hover:text-[#1C1C1C]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to products
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-[#E8E5DF] bg-[#EFECE6] lg:col-span-6">
            {product.badge && (
              <span className="absolute left-4 top-4 z-10 rounded-full border border-[#E8E5DF] bg-[#FAF9F6]/90 px-3 py-1 font-sans text-[11px] font-medium uppercase tracking-wider text-[#1C1C1C] backdrop-blur-sm">
                {product.badge}
              </span>
            )}
            <Image
              src={product.image}
              alt={`${product.brand} ${product.name}`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-10"
              priority
            />
          </div>

          <div className="lg:col-span-6">
            <p className="font-sans text-xs font-medium uppercase tracking-wider text-[#6B6A66]">
              {product.brand}
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1C1C] sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 font-sans text-sm leading-relaxed text-[#6B6A66] sm:text-base">
              {product.subtitle}
            </p>

            <p className="mt-6 font-sans text-2xl font-semibold text-[#1C1C1C]">
              {formatNgn(product.priceNgn)}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#EFECE6] px-3 py-1 font-sans text-xs font-medium text-[#1C1C1C]">
                {product.category}
              </span>
              <span className="rounded-full border border-[#E8E5DF] bg-[#FFFFFF] px-3 py-1 font-sans text-xs font-medium text-[#4A4A48]">
                {product.size}
              </span>
              {product.batchTag && (
                <span className="rounded-full border border-[#E8E5DF] bg-[#FFFFFF] px-3 py-1 font-sans text-xs font-medium text-[#3D6B4F]">
                  {product.batchTag}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleAdd}
              disabled={isSoldOut}
              className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-sans text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto sm:min-w-[240px] ${
                isAdded
                  ? "bg-[#3D6B4F] text-[#FAF9F6]"
                  : "bg-[#1C1C1C] text-[#FAF9F6] hover:opacity-90"
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="h-4 w-4" />
                  Added to Pre-Order Bag
                </>
              ) : isSoldOut ? (
                "Sold Out"
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  Add to Pre-Order Bag
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
