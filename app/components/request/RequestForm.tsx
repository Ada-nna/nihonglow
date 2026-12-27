"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { RequestSuccess } from "./RequestSuccess";
import { supabase } from "@/lib/supabase";

export interface RequestFormState {
  fullName: string;
  email: string;
  whatsapp: string;
  productName: string;
  productUrl: string;
  quantity: string;
  notes: string;
}

const INITIAL_STATE: RequestFormState = {
  fullName: "",
  email: "",
  whatsapp: "",
  productName: "",
  productUrl: "",
  quantity: "1",
  notes: "",
};

export const RequestForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [requestRef, setRequestRef] = useState<string | null>(null);
  const [form, setForm] = useState<RequestFormState>(INITIAL_STATE);
  const [submitted, setSubmitted] = useState<{
    referenceCode: string;
    productName: string;
  } | null>(null);

  const handleSubmitRequest = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    const form = new FormData(e.currentTarget);
    const referenceCode = `NG-REQ-${Math.floor(100000 + Math.random() * 900000)}`;

    const { error } = await supabase.from("custom_requests").insert({
      reference_code: referenceCode,
      full_name: String(form.get("fullName") || ""),
      email: String(form.get("email") || ""),
      whatsapp: form.get("whatsapp") ? String(form.get("whatsapp")) : null,
      product_name: String(form.get("productName") || ""),
      product_url: form.get("productUrl")
        ? String(form.get("productUrl"))
        : null,
      quantity: Number(form.get("quantity") || 1),
      notes: form.get("notes") ? String(form.get("notes")) : null,
      status: "Quote Review (Pending Stock Check)",
    });

    if (error) {
      console.error("Supabase request insert error:", error);
      setSubmitError(
        "Could not submit your request right now. Please try again.",
      );
      setIsSubmitting(false);
      return;
    }

    setRequestRef(referenceCode);
    setIsSubmitting(false);
  };

  return (
    <div className="lg:col-span-7">
      <div className="rounded-3xl border border-[#E8E5DF] bg-[#FFFFFF] p-6 sm:p-8">
        {submitted ? (
          <RequestSuccess
            referenceCode={submitted.referenceCode}
            productName={submitted.productName}
            onReset={() => setSubmitted(null)}
          />
        ) : (
          <form onSubmit={handleSubmitRequest} className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="req-name"
                  className="block font-sans text-xs font-medium text-[#1C1C1C]"
                >
                  Full Name *
                </label>
                <input
                  id="req-name"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) =>
                    setForm({ ...form, fullName: e.target.value })
                  }
                  placeholder="Amaka Obi"
                  className="mt-1.5 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F6] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] placeholder:text-[#8E8D88] focus:border-[#1C1C1C] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="req-email"
                  className="block font-sans text-xs font-medium text-[#1C1C1C]"
                >
                  Email Address *
                </label>
                <input
                  id="req-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="amaka@example.com"
                  className="mt-1.5 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F6] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] placeholder:text-[#8E8D88] focus:border-[#1C1C1C] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label
                  htmlFor="req-product"
                  className="block font-sans text-xs font-medium text-[#1C1C1C]"
                >
                  Product Name &amp; Size *
                </label>
                <input
                  id="req-product"
                  type="text"
                  required
                  value={form.productName}
                  onChange={(e) =>
                    setForm({ ...form, productName: e.target.value })
                  }
                  placeholder="e.g., Skin Aqua UV Super Moisture Gel 110g"
                  className="mt-1.5 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F6] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] placeholder:text-[#8E8D88] focus:border-[#1C1C1C] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="req-qty"
                  className="block font-sans text-xs font-medium text-[#1C1C1C]"
                >
                  Quantity
                </label>
                <input
                  id="req-qty"
                  type="number"
                  min={1}
                  max={20}
                  value={form.quantity}
                  onChange={(e) =>
                    setForm({ ...form, quantity: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F6] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] focus:border-[#1C1C1C] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="req-url"
                  className="block font-sans text-xs font-medium text-[#1C1C1C]"
                >
                  Product Link (optional)
                </label>
                <input
                  id="req-url"
                  type="url"
                  value={form.productUrl}
                  onChange={(e) =>
                    setForm({ ...form, productUrl: e.target.value })
                  }
                  placeholder="https://..."
                  className="mt-1.5 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F6] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] placeholder:text-[#8E8D88] focus:border-[#1C1C1C] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="req-whatsapp"
                  className="block font-sans text-xs font-medium text-[#1C1C1C]"
                >
                  WhatsApp (optional)
                </label>
                <input
                  id="req-whatsapp"
                  type="tel"
                  value={form.whatsapp}
                  onChange={(e) =>
                    setForm({ ...form, whatsapp: e.target.value })
                  }
                  placeholder="+234 800 000 0000"
                  className="mt-1.5 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F6] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] placeholder:text-[#8E8D88] focus:border-[#1C1C1C] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="req-notes"
                className="block font-sans text-xs font-medium text-[#1C1C1C]"
              >
                Notes (edition, refill, or delivery city)
              </label>
              <textarea
                id="req-notes"
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Refill pouch preferred, delivering to Abuja."
                className="mt-1.5 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F6] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] placeholder:text-[#8E8D88] focus:border-[#1C1C1C] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1C1C] px-6 py-3.5 font-sans text-sm font-medium text-[#FAF9F6] transition-opacity hover:opacity-90"
            >
              Request Batch #01 Quote
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
