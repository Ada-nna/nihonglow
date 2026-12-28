"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Check } from "lucide-react";
import { Product } from "@/types/product";
import { formatNgn } from "@/data/products";

interface ProductCardProps {
  product: Product;
  isAdded: boolean;
  onAdd: (product: Product) => void;
}

export const ProductCard = ({ product, isAdded, onAdd }: ProductCardProps) => {
  const isSoldOut =
    product.inStock === false ||
    (typeof product.stockQty === "number" && product.stockQty <= 0);

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-4/5 w-full overflow-hidden rounded-3xl border border-[#E8E5DF] bg-[#EFECE6]">
        <div className="absolute left-3.5 top-3.5 z-10 rounded-full border border-[#E8E5DF]/70 bg-[#1C1C1C]/85 px-3 py-1 font-sans text-xs font-semibold text-[#FAF9F6] backdrop-blur-sm">
          {formatNgn(product.priceNgn)}
        </div>

        {product.badge && (
          <span className="absolute right-3.5 top-3.5 z-10 rounded-full border border-[#E8E5DF] bg-[#FAF9F6]/90 px-2.5 py-1 font-sans text-[10px] font-medium uppercase tracking-wider text-[#1C1C1C] backdrop-blur-sm">
            {product.badge}
          </span>
        )}

        <Link
          href={`/products/${product.id}`}
          className="block h-full w-full"
          aria-label={`View ${product.brand} ${product.name}`}
        >
          <Image
            src={product.image}
            alt={`${product.brand} ${product.name}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-7 transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        <button
          type="button"
          onClick={() => onAdd(product)}
          aria-label={
            isAdded
              ? `${product.name} added to pre-order bag`
              : `Pre-order ${product.name}`
          }
          className={`absolute bottom-3.5 right-3.5 z-10 flex h-11 w-11 items-center justify-center rounded-full border shadow-sm transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-45 ${
            isAdded
              ? "border-[#3D6B4F] bg-[#3D6B4F] text-[#FAF9F6]"
              : "border-[#E8E5DF] bg-[#FFFFFF] text-[#1C1C1C] hover:scale-105 hover:border-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-[#FAF9F6]"
          }`}
          disabled={isSoldOut}
        >
          {isAdded ? (
            <Check className="h-4 w-4 stroke-2" />
          ) : (
            <ShoppingBag className="h-4 w-4 stroke-[1.75]" />
          )}
        </button>
      </div>

      <div className="mt-4">
        <p className="font-sans text-[11px] font-medium uppercase tracking-wider text-[#6B6A66]">
          {product.brand}
        </p>
        <h3 className="mt-0.5 font-serif text-xl font-semibold leading-snug text-[#1C1C1C]">
          <Link
            href={`/products/${product.id}`}
            className="underline-offset-4 hover:underline"
          >
            {product.name}
          </Link>
        </h3>
        <p
          title={product.subtitle}
          className="mt-1 truncate cursor-default font-sans text-xs leading-relaxed text-[#6B6A66]"
        >
          {product.subtitle}
        </p>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[#EFECE6] px-2.5 py-1 font-sans text-[11px] font-medium text-[#1C1C1C]">
          {product.category}
        </span>
        <span className="rounded-full border border-[#E8E5DF] bg-[#FFFFFF] px-2.5 py-1 font-sans text-[11px] font-medium text-[#4A4A48]">
          {product.size}
        </span>
      </div>
    </article>
  );
};
