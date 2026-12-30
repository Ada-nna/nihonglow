"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useCatalog } from "../CatalogProvider";
import { ApothecaryLoader } from "../loading/ApothecaryLoader";
import { Category, Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { ShelfHeader } from "./ShelfHeader";
import { ShelfRow } from "./ShelfRow";
import { ShelfEmptyState } from "./ShelfEmptyState";

const CATEGORIES: Category[] = [
  "All",
  "Sunscreens",
  "Brightening",
  "Toners",
  "Cleansers",
];

const CATEGORY_QUERY_MAP: Record<string, Category> = {
  all: "All",
  sunscreen: "Sunscreens",
  sunscreens: "Sunscreens",
  brightening: "Brightening",
  toners: "Toners",
  cleansers: "Cleansers",
};

function chunkIntoRows<T>(items: readonly T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
}

export const ProductsShelfView = () => {
  const searchParams = useSearchParams();
  const { addItem } = useCart();
  const { products, isLoading } = useCatalog();

  const urlCategory = useMemo<Category>(() => {
    const raw = (searchParams.get("category") ?? "all").toLowerCase();
    return CATEGORY_QUERY_MAP[raw] ?? "All";
  }, [searchParams]);

  const urlBrand = useMemo(() => {
    return searchParams.get("brand")?.trim() ?? "";
  }, [searchParams]);

  const [activeCategory, setActiveCategory] = useState<Category>(urlCategory);
  const [query, setQuery] = useState(urlBrand || "");
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    setActiveCategory(urlCategory);
  }, [urlCategory]);

  useEffect(() => {
    setQuery(urlBrand);
  }, [urlBrand]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [products, activeCategory, query]);

  const shelfRows = useMemo<Product[][]>(
    () => chunkIntoRows<Product>(filteredProducts, 4),
    [filteredProducts],
  );

  const handleAdd = (product: Product) => {
    addItem(product, 1);
    setAddedId(product.id);
    window.setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 1500);
  };

  const handleReset = () => {
    setActiveCategory("All");
    setQuery("");
  };

  return (
    <section className="w-full bg-[#FAF9F6] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ShelfHeader
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          query={query}
          onQueryChange={setQuery}
          shownCount={filteredProducts.length}
          totalCount={products.length}
        />

        {isLoading && products.length === 0 ? (
          <ApothecaryLoader label="Loading Batch #01..." />
        ) : shelfRows.length === 0 ? (
          <ShelfEmptyState onReset={handleReset} />
        ) : (
          <div className="space-y-14 sm:space-y-16">
            {shelfRows.map((rowProducts, index) => (
              <ShelfRow
                key={`shelf-row-${index}`}
                products={rowProducts}
                addedId={addedId}
                onAdd={handleAdd}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
