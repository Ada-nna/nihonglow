"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Check } from "lucide-react";
import { Product } from "@/types/product";
import { formatNgn } from "@/data/products";

interface ProductCardProps {
  product: Product;
  isAdded: boolean;
  onAdd: (product: Product) => void;
}

export const ProductCard = ({ product, isAdded, onAdd }: ProductCardProps) => {
  return (
    <article className="group flex flex-col justify-between">
      <div>
        {/* Image Well */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#E8E5DF] bg-[#EFECE6]">
          {product.badge && (
            <span className="absolute left-3 top-3 z-10 rounded-full border border-[#E8E5DF] bg-[#FAF9F6]/90 px-2.5 py-1 font-sans text-[10px] font-medium uppercase tracking-wider text-[#1C1C1C] backdrop-blur-sm">
              {product.badge}
            </span>
          )}

          <Image
            src={product.image}
            alt={`${product.brand} ${product.name}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-6 transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>

        {/* Details */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="font-sans text-[11px] font-medium uppercase tracking-wider text-[#6B6A66]">
            {product.brand}
          </span>
          <span className="font-sans text-[11px] text-[#8E8D88]">
            {product.size}
          </span>
        </div>

        <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-[#1C1C1C]">
          <Link
            href={`/products/${product.id}`}
            className="underline-offset-4 hover:underline"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-1 font-sans text-xs leading-relaxed text-[#6B6A66]">
          {product.subtitle}
        </p>
      </div>

      {/* Price + Add to Bag */}
      <div className="mt-4 flex items-center justify-between border-t border-[#E8E5DF] pt-3.5">
        <span className="font-sans text-sm font-semibold text-[#1C1C1C]">
          {formatNgn(product.priceNgn)}
        </span>

        <button
          type="button"
          onClick={() => onAdd(product)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-xs font-medium transition-colors ${
            isAdded
              ? "bg-[#3D6B4F] text-[#FAF9F6]"
              : "border border-[#1C1C1C] bg-transparent text-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-[#FAF9F6]"
          }`}
        >
          {isAdded ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Added
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" />
              Pre-Order
            </>
          )}
        </button>
      </div>
    </article>
  );
};
