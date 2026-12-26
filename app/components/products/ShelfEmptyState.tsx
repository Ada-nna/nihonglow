import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ShelfEmptyStateProps {
  onReset: () => void;
}

export const ShelfEmptyState = ({ onReset }: ShelfEmptyStateProps) => {
  return (
    <div className="rounded-2xl border border-[#E8E5DF] bg-[#EFECE6]/70 px-6 py-12 text-center">
      <h2 className="font-serif text-2xl font-semibold text-[#1C1C1C]">
        Nothing on this shelf matches
      </h2>
      <p className="mx-auto mt-2 max-w-md font-sans text-sm text-[#6B6A66]">
        Try clearing your search or request the exact Japanese bottle for
        custom sourcing in Batch #01.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={onReset}
          className="rounded-full border border-[#1C1C1C] px-5 py-2.5 font-sans text-xs font-medium text-[#1C1C1C] hover:bg-[#FAF9F6]"
        >
          Reset Filters
        </button>
        <Link
          href="/request"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1C1C] px-5 py-2.5 font-sans text-xs font-medium text-[#FAF9F6]"
        >
          Request a Product
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
};