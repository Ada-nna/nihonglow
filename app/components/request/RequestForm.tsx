"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ImagePlus, ScanSearch, X } from "lucide-react";
import { RequestSuccess } from "./RequestSuccess";
import { supabase } from "@/lib/supabase";
import { toWhatsApp, checkEmail } from "@/lib/validation";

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

const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024;
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const RequestForm = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isIdentifying, setIsIdentifying] = useState(false);
  const [aiMessage, setAiMessage] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const latestRequest = useRef(0);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [form, setForm] = useState<RequestFormState>(INITIAL_STATE);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    referenceCode: string;
    productName: string;
  } | null>(null);

  useEffect(() => {
    return () => {
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
    };
  }, [imagePreviewUrl]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSubmitError(null);

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      setSubmitError("Please upload a JPG, PNG, or WebP image.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setSubmitError("Image must be smaller than 2 MB.");
      e.target.value = "";
      return;
    }

    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
    }

    setImageFile(file);
    setImagePreviewUrl(URL.createObjectURL(file));
    void handleIdentifyProduct(file);
  };

  const handleRemoveImage = () => {
    latestRequest.current += 1;
    setIsIdentifying(false);
    setAiMessage(null);
    setAiError(null);
    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
    }
    setImageFile(null);
    setImagePreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmitRequest = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const email = form.email.trim().toLowerCase();
    const emailError = checkEmail(email);
    if (emailError) {
      setSubmitError(emailError);
      return;
    }

    const whatsapp = toWhatsApp(form.whatsapp);
    if (!whatsapp) {
      setSubmitError("Enter a Nigerian WhatsApp number, e.g. 0803 123 4567.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    let uploadedImageUrl: string | null = null;
    let uploadedFilePath: string | null = null;

    try {
      if (imageFile) {
        const fileExt = imageFile.name.split(".").pop()?.toLowerCase() || "jpg";
        const filePath = `${Date.now()}-${crypto.randomUUID()}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from("request-images")
          .upload(filePath, imageFile, {
            contentType: imageFile.type,
            upsert: false,
          });

        if (uploadError) {
          console.error("Supabase image upload error:", uploadError);
          setSubmitError(
            "Could not upload your image. Please try again or submit without it.",
          );
          return;
        }

        uploadedFilePath = filePath;
        const { data: publicUrlData } = supabase.storage
          .from("request-images")
          .getPublicUrl(filePath);

        uploadedImageUrl = publicUrlData.publicUrl;
      }

      const shortCode = crypto
        .randomUUID()
        .replace(/-/g, "")
        .slice(0, 8)
        .toUpperCase();
      const referenceCode = `NG-REQ-${shortCode}`;
      const normalizedProductName = form.productName.trim();
      const parsedQty = Math.min(20, Math.max(1, Number(form.quantity) || 1));

      const { error } = await supabase.from("custom_requests").insert({
        reference_code: referenceCode,
        full_name: form.fullName.trim(),
        email,
        whatsapp,
        product_name: normalizedProductName,
        product_url: form.productUrl.trim() || null,
        image_url: uploadedImageUrl,
        quantity: parsedQty,
        notes: form.notes.trim() || null,
        status: "Quote Review (Pending Stock Check)",
      });

      if (error) {
        console.error("Supabase request insert error:", error);
        if (uploadedFilePath) {
          await supabase.storage
            .from("request-images")
            .remove([uploadedFilePath]);
        }
        setSubmitError(
          "Could not submit your request right now. Please try again.",
        );
        return;
      }

      setSubmitted({
        referenceCode,
        productName: normalizedProductName,
      });
      setAiMessage(null);
      setForm(INITIAL_STATE);
      handleRemoveImage();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleIdentifyProduct = async (file: File | null = imageFile) => {
    const link = form.productUrl.trim();
    if (!file && !link) return;

    const requestId = ++latestRequest.current;
    setIsIdentifying(true);
    setAiError(null);
    setAiMessage(null);

    try {
      const payload = new FormData();
      if (file) payload.append("image", file);
      if (link) payload.append("productUrl", link);

      const res = await fetch("/api/identify-product", {
        method: "POST",
        body: payload,
      });
      const data = await res.json();
      if (requestId !== latestRequest.current) return;

      if (!res.ok) {
        throw new Error(data.error || "Could not identify product.");
      }

      setForm((prev) => ({
        ...prev,
        productName: prev.productName.trim()
          ? prev.productName
          : data.productName || "",
        notes: prev.notes.trim() ? prev.notes : data.notes || "",
      }));
      setAiMessage(
        data.productName
          ? "Done. Please check the product name below."
          : "We couldn't read the product name. Please type it below.",
      );
    } catch (err) {
      if (requestId !== latestRequest.current) return;
      setAiError(
        err instanceof Error ? err.message : "Could not auto-fill right now.",
      );
    } finally {
      if (requestId === latestRequest.current) setIsIdentifying(false);
    }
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
            <div className="space-y-3 rounded-2xl border border-[#E8E5DF] bg-[#FAF9F6] p-4">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="req-image"
                  className="font-sans text-xs font-medium text-[#1C1C1C]"
                >
                  Start here: add a screenshot or photo
                </label>
                <span className="font-sans text-[11px] text-[#6B6A66]">
                  Optional · AI reads it for you
                </span>
              </div>

              <input
                ref={fileInputRef}
                id="req-image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="sr-only"
              />

              {imagePreviewUrl ? (
                <div className="mt-1.5 flex items-center justify-between gap-4 rounded-xl border border-[#E8E5DF] bg-[#FAF9F6] p-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={imagePreviewUrl}
                      alt="Selected product preview"
                      className="h-14 w-14 shrink-0 rounded-lg border border-[#E8E5DF] object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-sans text-xs font-medium text-[#1C1C1C]">
                        {imageFile?.name}
                      </p>
                      <p className="font-sans text-[11px] text-[#6B6A66]">
                        {imageFile
                          ? `${(imageFile.size / (1024 * 1024)).toFixed(2)} MB`
                          : ""}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E8E5DF] bg-[#FFFFFF] px-3 py-1.5 font-sans text-xs font-medium text-[#4A4A48] transition-colors hover:border-[#1C1C1C] hover:text-[#1C1C1C]"
                  >
                    <X className="h-3.5 w-3.5" />
                    Remove
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="req-image"
                  className="mt-1.5 flex cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-dashed border-[#D5D1C8] bg-[#FAF9F6] px-4 py-5 text-center transition-colors hover:border-[#1C1C1C]"
                >
                  <ImagePlus className="h-5 w-5 text-[#6B6A66]" />
                  <span className="font-sans text-xs text-[#4A4A48]">
                    <strong className="font-medium text-[#1C1C1C]">
                      Tap to upload a screenshot
                    </strong>{" "}
                    (JPG, PNG, or WebP · Max 2 MB)
                  </span>
                </label>
              )}

              <div className="pt-1">
                <label
                  htmlFor="req-url"
                  className="block font-sans text-xs font-medium text-[#1C1C1C]"
                >
                  Or paste a product link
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

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p
                  aria-live="polite"
                  className={`font-sans text-xs ${aiError ? "text-[#8F3526]" : "text-[#6B6A66]"}`}
                >
                  {isIdentifying
                    ? "Reading your product..."
                    : (aiError ??
                      aiMessage ??
                      "No screenshot? Just type the name below.")}
                </p>
                <button
                  type="button"
                  onClick={() => handleIdentifyProduct()}
                  disabled={
                    isIdentifying || (!imageFile && !form.productUrl.trim())
                  }
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#1C1C1C] bg-[#FFFFFF] px-3.5 py-1.5 font-sans text-xs font-medium text-[#1C1C1C] transition-colors hover:bg-[#EFECE6] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <ScanSearch className="h-3.5 w-3.5 text-[#3D6B4F]" />
                  {isIdentifying ? "Reading..." : "Auto-fill with AI"}
                </button>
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

            <p className="border-t border-[#E8E5DF] pt-5 font-sans text-xs font-semibold text-[#1C1C1C]">
              Where should we send your quote?
            </p>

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
                  placeholder="Amanda James"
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
                  placeholder="amanda@example.com"
                  className="mt-1.5 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F6] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] placeholder:text-[#8E8D88] focus:border-[#1C1C1C] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="req-whatsapp"
                  className="block font-sans text-xs font-medium text-[#1C1C1C]"
                >
                  WhatsApp Number *
                </label>
                <input
                  id="req-whatsapp"
                  type="tel"
                  required
                  value={form.whatsapp}
                  onChange={(e) =>
                    setForm({ ...form, whatsapp: e.target.value })
                  }
                  placeholder="0803 123 4567"
                  className="mt-1.5 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F6] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] placeholder:text-[#8E8D88] focus:border-[#1C1C1C] focus:outline-none"
                />
                <p className="mt-1 font-sans text-[11px] text-[#6B6A66]">
                  We&apos;ll only use this for your quote and order updates.
                </p>
              </div>
            </div>

            {submitError && (
              <div
                role="alert"
                className="rounded-2xl border border-[#B44C3A]/30 bg-[#B44C3A]/10 px-4 py-3 font-sans text-xs text-[#8F3526]"
              >
                {submitError}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1C1C] px-6 py-3.5 font-sans text-sm font-medium text-[#FAF9F6] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting
                ? "Submitting Request..."
                : "Request Batch #01 Quote"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
