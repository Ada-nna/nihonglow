"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { Product } from "@/types/product";
import { getActiveProducts } from "@/data/products";

interface CatalogContextValue {
  products: Product[];
  isLoading: boolean;
  hasFetched: boolean;
  refreshProducts: () => Promise<void>;
}

const CatalogContext = createContext<CatalogContextValue>({
  products: [],
  isLoading: true,
  hasFetched: false,
  refreshProducts: async () => {},
});

let inflightPromise: Promise<Product[]> | null = null;

export const CatalogProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [hasFetched, setHasFetched] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const loadProducts = useCallback(async (force = false) => {
    if (!force && inflightPromise) {
      const data = await inflightPromise;
      setProducts(data);
      setHasFetched(true);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    inflightPromise = getActiveProducts().finally(() => {
      inflightPromise = null;
    });

    const data = await inflightPromise;
    setProducts(data);
    setHasFetched(true);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    void loadProducts(false);
  }, [loadProducts]);

  return (
    <CatalogContext.Provider
      value={{
        products,
        isLoading,
        hasFetched,
        refreshProducts: () => loadProducts(true),
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
};

export const useCatalog = () => useContext(CatalogContext);
