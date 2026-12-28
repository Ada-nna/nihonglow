import React, { Suspense } from "react";
import { ProductsShelfView } from "../components/products/ProductsShelfView";
import { BlurBackgroundLoader } from "../components/loading/BlurBackgroundLoader";
export default function ProductsPage() {
  return (
    <Suspense fallback={<BlurBackgroundLoader />}>
      <ProductsShelfView />
    </Suspense>
  );
}
