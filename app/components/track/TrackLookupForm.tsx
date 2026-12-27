"use client";

import React, { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Search, CheckCircle2, AlertCircle } from "lucide-react";

interface LookupResult {
  reference: string;
  batch: string;
  stage: string;
  note: string;
}

export const TrackLookupForm = () => {
  const [reference, setReference] = useState<string>("");
  const [result, setResult] = useState<LookupResult | null>(null);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [notFound, setNotFound] = useState(false);
  const [searchedRef, setSearchedRef] = useState<string>("");
  const [lookupError, setLookupError] = useState<string | null>(null);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    const ref = reference.trim().toUpperCase();
    if (!ref) return;

    setIsSearching(true);
    setNotFound(false);
    setResult(null);
    setSearchedRef(ref);
    setLookupError(null);

    const { data: orderData, error: orderError } = await supabase
      .from("orders")
      .select(
        "reference_code, batch_name, status, subtotal_ngn, items, created_at, payment_method",
      )
      .eq("reference_code", ref)
      .maybeSingle();

    if (orderError) {
      console.error("Order lookup error:", orderError);
      setLookupError("Could not check your order right now. Please try again.");
      setIsSearching(false);
      return;
    }

    if (orderData) {
      const itemCount = Array.isArray(orderData.items)
        ? orderData.items.reduce(
            (sum: number, item: { quantity?: number }) =>
              sum + (item.quantity ?? 1),
            0,
          )
        : 0;

      setResult({
        reference: orderData.reference_code,
        batch: orderData.batch_name,
        stage: orderData.status,
        note: `Pre-order of ${itemCount} item(s) totaling ₦${Number(
          orderData.subtotal_ngn,
        ).toLocaleString()} via ${
          orderData.payment_method === "transfer" ? "Bank Transfer" : "Paystack"
        }. Placed on ${new Date(orderData.created_at).toLocaleDateString()}.`,
      });
      setIsSearching(false);
      return;
    }

    const { data: reqData, error: reqError } = await supabase
      .from("custom_requests")
      .select("reference_code, product_name, quantity, status, created_at")
      .eq("reference_code", ref)
      .maybeSingle();

    if (reqError) {
      console.error("Custom request lookup error:", reqError);
      setLookupError(
        "Could not check your custom request right now. Please try again.",
      );
      setIsSearching(false);
      return;
    }

    if (reqData) {
      setResult({
        reference: reqData.reference_code,
        batch: "Custom Request",
        stage: reqData.status,
        note: `Request for "${reqData.product_name}" (Qty: ${
          reqData.quantity
        }). Submitted on ${new Date(reqData.created_at).toLocaleDateString()}.`,
      });
    } else {
      setNotFound(true);
    }

    setIsSearching(false);
  };

  return (
    <div className="mx-auto mt-8 max-w-xl">
      <form
        onSubmit={handleTrack}
        className="flex flex-col gap-2.5 sm:flex-row"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B6A66]" />
          <input
            type="text"
            required
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="e.g., NG-B01-482910 or NG-REQ-123456"
            className="w-full rounded-full border border-[#E8E5DF] bg-[#FFFFFF] py-3 pl-11 pr-4 font-sans text-sm text-[#1C1C1C] placeholder:text-[#8E8D88] focus:border-[#1C1C1C] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={isSearching}
          className="rounded-full bg-[#1C1C1C] px-6 py-3 font-sans text-sm font-medium text-[#FAF9F6] transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {isSearching ? "Checking..." : "Check Status"}
        </button>
      </form>

      {notFound && (
        <div className="mt-5 rounded-2xl border border-[#E8E5DF] bg-[#EFECE6] p-5 text-left">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#6B6A66]" />
            <div>
              <p className="font-serif text-lg font-semibold text-[#1C1C1C]">
                Reference not found
              </p>
              <p className="mt-1 font-sans text-xs leading-relaxed text-[#4A4A48]">
                We couldn&apos;t find an order or custom request matching{" "}
                <strong className="text-[#1C1C1C]">
                  {reference.trim().toUpperCase()}
                </strong>
                . Double-check the code and try again.
              </p>
            </div>
          </div>
        </div>
      )}

      {lookupError && (
        <div
          role="alert"
          className="mt-5 rounded-2xl border border-[#B44C3A]/30 bg-[#B44C3A]/10 p-5 text-left"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#8F3526]" />
            <p className="font-sans text-xs leading-relaxed text-[#8F3526]">
              {lookupError}
            </p>
          </div>
        </div>
      )}

      {notFound && (
        <div className="mt-5 rounded-2xl border border-[#E8E5DF] bg-[#EFECE6] p-5 text-left">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#6B6A66]" />
            <div>
              <p className="font-serif text-lg font-semibold text-[#1C1C1C]">
                Reference not found
              </p>
              <p className="mt-1 font-sans text-xs leading-relaxed text-[#4A4A48]">
                We couldn&apos;t find an order or custom request matching{" "}
                <strong className="text-[#1C1C1C]">{searchedRef}</strong>.
                Double-check the code and try again.
              </p>
            </div>
          </div>
        </div>
      )}

      {result && (
        <div className="mt-5 rounded-2xl border border-[#3D6B4F]/30 bg-[#EFECE6] p-5 text-left">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#3D6B4F]" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-sans text-xs font-semibold tracking-wider text-[#1C1C1C]">
                  {result.reference}
                </span>
                <span className="rounded-full bg-[#FAF9F6] px-2.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-wider text-[#3D6B4F]">
                  {result.batch}
                </span>
              </div>
              <p className="mt-1 font-serif text-lg font-semibold text-[#1C1C1C]">
                {result.stage}
              </p>
              <p className="mt-1 font-sans text-xs leading-relaxed text-[#4A4A48]">
                {result.note}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
