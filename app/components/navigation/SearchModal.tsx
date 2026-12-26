"use client";

import * as React from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const QUICK_TAGS = [
  "Sunscreen",
  "Dark Spots",
  "Hada Labo",
  "Melano CC",
  "Bioré UV",
  "Hydration",
];

const SAMPLE_PRODUCTS = [
  {
    id: "1",
    name: "Melano CC Intensive Anti-Spot Essence",
    brand: "Rohto Mentholatum",
    concern: "Dark Spots & Brightening",
    price: "₦18,500",
    href: "/products/melano-cc-essence",
  },
  {
    id: "2",
    name: "Bioré UV Aqua Rich Watery Essence SPF50+",
    brand: "Bioré",
    concern: "Sunscreen",
    price: "₦16,000",
    href: "/products/biore-uv-aqua-rich",
  },
  {
    id: "3",
    name: "Gokujyun Premium Hyaluronic Lotion",
    brand: "Hada Labo",
    concern: "Hydration & Barrier Repair",
    price: "₦19,500",
    href: "/products/hada-labo-gokujyun-premium",
  },
];

interface SearchModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialQuery?: string;
}

export function SearchModal({
  open,
  onOpenChange,
  initialQuery = "",
}: SearchModalProps) {
  const [query, setQuery] = React.useState(initialQuery);

  React.useEffect(() => {
    if (open) setQuery(initialQuery);
  }, [open, initialQuery]);

  const filtered = SAMPLE_PRODUCTS.filter((p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.concern.toLowerCase().includes(q)
    );
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-[#E8E5DF] bg-[#FAF9F6] p-0 sm:max-w-lg overflow-hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>Search Nihonglow products</DialogTitle>
        </DialogHeader>

        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-[#E8E5DF] bg-[#FFFFFF] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[#6B6A66]" />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by brand, concern, or product..."
            className="w-full bg-transparent font-sans text-sm text-[#1C1C1C] outline-none placeholder:text-[#9A9892]"
          />
        </div>

        <div className="flex flex-wrap gap-2 border-b border-[#E8E5DF] px-4 py-3">
          {QUICK_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setQuery(tag)}
              className="rounded-full border border-[#E8E5DF] bg-[#FFFFFF] px-3 py-1 font-sans text-xs text-[#4A4A48] transition-colors hover:border-[#1C1C1C] hover:text-[#1C1C1C]"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-72 overflow-y-auto p-2">
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => onOpenChange(false)}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors hover:bg-[#EFECE6]"
              >
                <div>
                  <p className="font-sans text-sm font-medium text-[#1C1C1C]">
                    {item.name}
                  </p>
                  <p className="font-sans text-xs text-[#6B6A66]">
                    {item.brand} · {item.concern}
                  </p>
                </div>
                <span className="font-sans text-sm font-medium text-[#1C1C1C] tabular-nums">
                  {item.price}
                </span>
              </Link>
            ))
          ) : (
            <div className="px-4 py-8 text-center">
              <p className="font-sans text-sm text-[#6B6A66]">
                No pre-order matches for &ldquo;{query}&rdquo;.
              </p>
              <Link
                href={`/request?item=${encodeURIComponent(query)}`}
                onClick={() => onOpenChange(false)}
                className="mt-3 inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#1C1C1C] underline underline-offset-4"
              >
                Request this product from Japan
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
