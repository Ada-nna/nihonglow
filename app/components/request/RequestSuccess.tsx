"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Copy, Check } from "lucide-react";
import { SuccessCheck } from "@/components/ui/honest-success-check";

interface RequestSuccessProps {
  referenceCode: string;
  productName: string;
  onReset: () => void;
}

export const RequestSuccess = ({
  referenceCode,
  productName,
  onReset,
}: RequestSuccessProps) => {
  const [copied, setCopied] = useState<boolean>(false);
  const copyTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const markCopied = () => {
    setCopied(true);
    if (copyTimeoutRef.current !== null) {
      window.clearTimeout(copyTimeoutRef.current);
    }
    copyTimeoutRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(referenceCode);
      markCopied();
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = referenceCode;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      markCopied();
    }
  };

  return (
    <div className="py-8 text-center">
      <div className="mx-auto flex items-center justify-center">
        <SuccessCheck
          key={referenceCode}
          playKey={referenceCode}
          size={56}
          color="#3D6B4F"
          background="#EFECE6"
          label="Quote request received"
        />
      </div>

      <h2 className="mt-4 font-serif text-3xl font-semibold text-[#1C1C1C]">
        Quote Request Received
      </h2>
      <p className="mx-auto mt-2 max-w-sm font-sans text-sm text-[#6B6A66]">
        We&apos;ve logged your request for{" "}
        <span className="font-medium text-[#1C1C1C]">{productName}</span>.
      </p>

      <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-[#E8E5DF] bg-[#FAF9F6] px-4 py-2 font-sans text-xs text-[#4A4A48]">
        Reference ID:
        <strong className="tracking-wider text-[#1C1C1C]">
          {referenceCode}
        </strong>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy reference ID"
          className="ml-1 inline-flex items-center gap-1 rounded-full border border-[#E8E5DF] bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-medium text-[#1C1C1C] transition-colors hover:bg-[#EFECE6]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#3D6B4F]" />
              <span className="text-[#3D6B4F]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <p className="mx-auto mt-4 max-w-md font-sans text-xs leading-relaxed text-[#6B6A66]">
        We&apos;ll verify availability in Japan and follow up via email or
        WhatsApp with your NGN quote before Batch #01 closes on Jan 10.
      </p>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/track"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1C1C] px-5 py-2.5 font-sans text-xs font-medium text-[#FAF9F6] transition-opacity hover:opacity-90"
        >
          Track Request
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <button
          type="button"
          onClick={onReset}
          className="rounded-full border border-[#1C1C1C] px-5 py-2.5 font-sans text-xs font-medium text-[#1C1C1C] transition-colors hover:bg-[#EFECE6]"
        >
          Request Another Item
        </button>
        <Link
          href="/products"
          className="rounded-full border border-[#E8E5DF] bg-[#FAF9F6] px-5 py-2.5 font-sans text-xs font-medium text-[#4A4A48] transition-colors hover:border-[#1C1C1C] hover:text-[#1C1C1C]"
        >
          Browse Batch #01
        </Link>
      </div>
    </div>
  );
};
