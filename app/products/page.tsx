import React, { Suspense } from "react";
import { ProductsShelfView } from "../components/products/ProductsShelfView";
export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 font-sans text-sm text-[#6B6A66]">
          Loading Batch #01 shelf...
        </div>
      }
    >
      <ProductsShelfView />
    </Suspense>
  );
}
