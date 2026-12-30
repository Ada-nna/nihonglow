"use client";

import React, { useState } from "react";
import { Sparkles, Upload, Loader2 } from "lucide-react";

export interface IdentifiedProduct {
  brand: string;
  name: string;
  size: string;
  category: string;
  notes: string;
  confidence: "high" | "medium" | "low";
}

interface AiProductAutofillProps {
  onDetected: (product: IdentifiedProduct) => void;
}

export function AiProductAutofill({ onDetected }: AiProductAutofillProps) {
  const [linkOrText, setLinkOrText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleAnalyze = async () => {
    if (!file && !linkOrText.trim()) {
      setError("Upload a screenshot or paste a link first.");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const formData = new FormData();
      if (file) formData.append("image", file);
      if (linkOrText.trim()) formData.append("linkOrText", linkOrText.trim());

      const res = await fetch("/api/identify-product", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to identify product.");
      }

      onDetected(data as IdentifiedProduct);
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-6 rounded-2xl border border-[#DEDAD2] bg-[#FFFFFF] p-4 sm:p-5">
      <div className="flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-[#3D6B4F]" />
        <h3 className="font-serif text-base font-semibold text-[#1C1C1C]">
          Auto-fill from a screenshot or link
        </h3>
      </div>
      <p className="mt-1 font-sans text-xs text-[#6B6A66]">
        Have a TikTok screenshot or Japanese product photo? Upload it and we’ll
        fill in the details for you.
      </p>

      <div className="mt-4 space-y-3">
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#CFCBC2] bg-[#FAF9F6] px-4 py-3 font-sans text-xs font-medium text-[#4A4A48] transition-colors hover:border-[#1C1C1C]">
          <Upload className="h-4 w-4" />
          <span className="truncate">
            {file ? file.name : "Upload product screenshot (PNG, JPG, WebP)"}
          </span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              setFile(e.target.files?.[0] ?? null);
              setError(null);
              setSuccess(false);
            }}
          />
        </label>

        <input
          type="text"
          value={linkOrText}
          onChange={(e) => {
            setLinkOrText(e.target.value);
            setError(null);
          }}
          placeholder="Or paste a product link / Japanese name..."
          className="w-full rounded-xl border border-[#DEDAD2] bg-[#FAF9F6] px-3.5 py-2.5 font-sans text-xs text-[#1C1C1C] focus:border-[#1C1C1C] focus:outline-none"
        />

        <button
          type="button"
          onClick={handleAnalyze}
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#3D6B4F] px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6] transition-colors hover:bg-[#315740] disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Identifying...
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5" />
              Identify &amp; Auto-fill
            </>
          )}
        </button>

        {error && (
          <p className="font-sans text-xs text-red-600">{error}</p>
        )}
        {success && (
          <p className="font-sans text-xs text-[#3D6B4F]">
            Done! Review the pre-filled details below before submitting.
          </p>
        )}
      </div>
    </div>
  );
}