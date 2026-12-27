"use client";

import React from "react";

interface ApothecaryLoaderProps {
  label?: string;
  fullscreen?: boolean;
  className?: string;
}

export const ApothecaryLoader = ({
  label = "Curating Batch #01...",
  fullscreen = false,
  className = "",
}: ApothecaryLoaderProps) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-4 ${
        fullscreen
          ? "fixed inset-0 z-50 bg-[#FAF9F6]/95 backdrop-blur-xs"
          : "py-16"
      } ${className}`}
    >
      {/* Minimal botanical ring + breathing core */}
      <div className="relative flex h-14 w-14 items-center justify-center">
        <span className="absolute inset-0 rounded-full border border-[#DEDAD2]" />
        <span className="absolute inset-0 animate-spin rounded-full border-t border-[#3D6B4F] [animation-duration:1.4s]" />
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#3D6B4F]" />
      </div>

      <p className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#6B6A66]">
        {label}
      </p>
    </div>
  );
};
