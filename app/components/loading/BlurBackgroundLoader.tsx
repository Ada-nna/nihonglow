"use client";

import React from "react";

export function BlurBackgroundLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="relative flex min-h-[calc(100vh-4rem)] w-full items-center justify-center overflow-hidden bg-[#FAF9F6]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="nihonglow-blob-a absolute -top-24 -left-20 h-104 w-104 rounded-full bg-[#3D6B4F]/20 blur-[110px]" />
        <div className="nihonglow-blob-b absolute top-1/3 -right-24 h-112 w-md rounded-full bg-[#D8CBB8]/55 blur-[120px]" />
        <div className="nihonglow-blob-c absolute -bottom-28 left-1/3 h-96 w-96 rounded-full bg-[#8FA897]/25 blur-[105px]" />
      </div>
    </div>
  );
}
