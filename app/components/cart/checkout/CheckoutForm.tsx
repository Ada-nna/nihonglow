"use client";

import React, { useState } from "react";
import { NIGERIAN_STATES } from "@/data/states";
import { ArrowRight, Landmark, CreditCard } from "lucide-react";
import { checkEmail, toWhatsApp } from "@/lib/validation";

export interface CheckoutFormData {
  fullName: string;
  email: string;
  phone: string;
  state: string;
  city: string;
  address: string;
  notes: string;
  paymentMethod: "transfer" | "paystack";
}

interface CheckoutFormProps {
  onSubmitOrder: (data: CheckoutFormData) => void | Promise<void>;
  isSubmitting?: boolean;
  error?: string | null;
}

export const CheckoutForm = ({
  onSubmitOrder,
  isSubmitting = false,
  error = null,
}: CheckoutFormProps) => {
  const [form, setForm] = useState<CheckoutFormData>({
    fullName: "",
    email: "",
    phone: "",
    state: "Lagos",
    city: "",
    address: "",
    notes: "",
    paymentMethod: "transfer",
  });

  const [emailError, setEmailError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);

  const validateContact = (nextEmail: string, nextPhone: string) => {
    const normalizedEmail = nextEmail.trim().toLowerCase();
    const emailIssue = checkEmail(normalizedEmail);

    const normalizedPhone = toWhatsApp(nextPhone);
    const phoneIssue = normalizedPhone
      ? null
      : "Enter a valid Nigerian WhatsApp/phone number (e.g., +234 800 000 0000 or 0800...).";

    setEmailError(emailIssue);
    setPhoneError(phoneIssue);

    return {
      isValid: !emailIssue && !phoneIssue,
      normalizedEmail,
      normalizedPhone,
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const { isValid, normalizedEmail, normalizedPhone } = validateContact(
      form.email,
      form.phone,
    );

    if (!isValid || !normalizedPhone) return;

    onSubmitOrder({
      ...form,
      fullName: form.fullName.trim(),
      email: normalizedEmail,
      phone: normalizedPhone,
      city: form.city.trim(),
      address: form.address.trim(),
      notes: form.notes.trim(),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-8 rounded-3xl border border-[#E8E5DF] bg-[#FFFFFF] p-6 sm:p-8"
    >
      <div>
        <h2 className="font-serif text-2xl font-semibold text-[#1C1C1C]">
          Contact Details
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="co-name"
              className="block font-sans text-xs font-medium text-[#1C1C1C]"
            >
              Full Name *
            </label>
            <input
              id="co-name"
              type="text"
              required
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              placeholder="Amaka Obi"
              className="mt-1.5 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F6] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] placeholder:text-[#8E8D88] focus:border-[#1C1C1C] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="co-email"
              className="block font-sans text-xs font-medium text-[#1C1C1C]"
            >
              Email Address *
            </label>
            <input
              id="co-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => {
                const value = e.target.value;
                setForm({ ...form, email: value });
                if (emailError)
                  setEmailError(checkEmail(value.trim().toLowerCase()));
              }}
              onBlur={() =>
                setEmailError(checkEmail(form.email.trim().toLowerCase()))
              }
              placeholder="amaka@example.com"
              aria-invalid={Boolean(emailError)}
              className="mt-1.5 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F6] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] placeholder:text-[#8E8D88] focus:border-[#1C1C1C] focus:outline-none"
            />
            {emailError && (
              <p className="mt-1.5 font-sans text-xs text-[#8F3526]">
                {emailError}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="co-phone"
              className="block font-sans text-xs font-medium text-[#1C1C1C]"
            >
              WhatsApp / Phone *
            </label>
            <input
              id="co-phone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => {
                const value = e.target.value;
                setForm({ ...form, phone: value });
                if (phoneError) {
                  setPhoneError(
                    toWhatsApp(value)
                      ? null
                      : "Enter a valid Nigerian number, e.g. 0803 123 4567.",
                  );
                }
              }}
              onBlur={() =>
                setPhoneError(
                  toWhatsApp(form.phone)
                    ? null
                    : "Enter a valid Nigerian number, e.g. 0803 123 4567.",
                )
              }
              placeholder="0803 123 4567"
              aria-invalid={Boolean(phoneError)}
              className="mt-1.5 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F6] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] placeholder:text-[#8E8D88] focus:border-[#1C1C1C] focus:outline-none"
            />
            {phoneError && (
              <p className="mt-1.5 font-sans text-xs text-[#8F3526]">
                {phoneError}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-[#E8E5DF] pt-6">
        <h2 className="font-serif text-2xl font-semibold text-[#1C1C1C]">
          Delivery in Nigeria
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="co-state"
              className="block font-sans text-xs font-medium text-[#1C1C1C]"
            >
              State *
            </label>
            <select
              id="co-state"
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F6] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] focus:border-[#1C1C1C] focus:outline-none"
            >
              {NIGERIAN_STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="co-city"
              className="block font-sans text-xs font-medium text-[#1C1C1C]"
            >
              Area / City *
            </label>
            <input
              id="co-city"
              type="text"
              required
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              placeholder="e.g., Lekki Phase 1"
              className="mt-1.5 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F6] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] placeholder:text-[#8E8D88] focus:border-[#1C1C1C] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="co-address"
              className="block font-sans text-xs font-medium text-[#1C1C1C]"
            >
              Street Address *
            </label>
            <input
              id="co-address"
              type="text"
              required
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="House number, street name, landmark"
              className="mt-1.5 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F6] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] placeholder:text-[#8E8D88] focus:border-[#1C1C1C] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="co-notes"
              className="block font-sans text-xs font-medium text-[#1C1C1C]"
            >
              Delivery Notes (optional)
            </label>
            <textarea
              id="co-notes"
              rows={2}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Gate code, preferred pickup/delivery window, etc."
              className="mt-1.5 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F6] px-3.5 py-2.5 font-sans text-sm text-[#1C1C1C] placeholder:text-[#8E8D88] focus:border-[#1C1C1C] focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-[#E8E5DF] pt-6">
        <h2 className="font-serif text-2xl font-semibold text-[#1C1C1C]">
          Payment Method
        </h2>
        <div
          role="radiogroup"
          aria-label="Payment method"
          className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          <button
            type="button"
            role="radio"
            aria-checked={form.paymentMethod === "transfer"}
            disabled={isSubmitting}
            onClick={() => setForm({ ...form, paymentMethod: "transfer" })}
            className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-colors ${
              form.paymentMethod === "transfer"
                ? "border-[#1C1C1C] bg-[#EFECE6]"
                : "border-[#E8E5DF] bg-[#FAF9F6] hover:border-[#C8C3B8]"
            } disabled:cursor-not-allowed disabled:opacity-60`}
          >
            <Landmark className="h-5 w-5 shrink-0 text-[#1C1C1C] stroke-[1.75]" />
            <div>
              <p className="font-sans text-sm font-medium text-[#1C1C1C]">
                Bank Transfer
              </p>
              <p className="font-sans text-[11px] text-[#6B6A66]">
                NGN transfer before Jan 10
              </p>
            </div>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={false}
            disabled
            aria-disabled="true"
            className="flex cursor-not-allowed items-center justify-between gap-3 rounded-2xl border border-[#E8E5DF] bg-[#FAF9F6]/70 p-4 text-left opacity-60"
          >
            <div className="flex items-center gap-3">
              <CreditCard className="h-5 w-5 shrink-0 text-[#6B6A66] stroke-[1.75]" />
              <div>
                <p className="font-sans text-sm font-medium text-[#4A4A48]">
                  Card / Paystack
                </p>
                <p className="font-sans text-[11px] text-[#6B6A66]">
                  Unavailable for Batch #01
                </p>
              </div>
            </div>
            <span className="rounded-full bg-[#EFECE6] px-2 py-0.5 font-sans text-[10px] font-medium text-[#6B6A66]">
              Soon
            </span>
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-[#B44C3A]/30 bg-[#B44C3A]/10 px-4 py-3 font-sans text-xs text-[#8F3526]"
        >
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1C1C] px-6 py-3.5 font-sans text-sm font-medium text-[#FAF9F6] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? "Submitting Pre-Order..." : "Place Batch #01 Pre-Order"}
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
};
