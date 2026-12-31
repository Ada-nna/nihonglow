"use client";

import React, { useState } from "react";
import { Check, CheckCircle2, ClipboardCopy, ExternalLink } from "lucide-react";
import { formatNgn } from "@/data/products";
import { cleanPhone, ORDER_STATUSES, type OrderRow } from "./types";

// Accept either set of column names
type AdminOrder = OrderRow & {
  whatsapp?: string | null;
  delivery_city?: string | null;
  delivery_address?: string | null;
};

type OrdersTableProps = {
  orders: AdminOrder[];
  onUpdateStatus: (id: string, status: string) => void;
};

function formatLocation(order: AdminOrder): string {
  return (
    order.delivery_city ||
    [order.city, order.state].filter(Boolean).join(", ")
  );
}

function buildWhatsAppMessage(order: AdminOrder): string {
  const firstName = order.full_name.split(" ")[0] || order.full_name;
  const total = formatNgn(order.subtotal_ngn);
  const location = formatLocation(order) || "your city";

  switch (order.status) {
    case "Awaiting Payment Confirmation":
      return `Hi ${firstName}! Thank you for your Dewferry Batch #01 pre-order (${order.reference_code}) totaling ${total}. Please share your transfer receipt here so we can lock in your items before Jan 10.`;
    case "Payment Confirmed":
      return `Hi ${firstName}! We've confirmed your payment of ${total} for Dewferry Batch #01 (${order.reference_code}). Your items are locked in for sourcing in Japan - est. Lagos arrival is Jan 25.`;
    case "Sourced in Japan":
      return `Hi ${firstName}! Good news! Your Dewferry Batch #01 items (${order.reference_code}) have been freshly sourced in Japan and are being prepped for shipment to Lagos.`;
    case "Dispatched to Lagos":
      return `Hi ${firstName}! Your Dewferry Batch #01 order (${order.reference_code}) is on its way to Lagos. We'll reach out shortly to coordinate delivery to ${location}.`;
    case "Ready for Pickup":
      return `Hi ${firstName}! Your Dewferry Batch #01 order (${order.reference_code}) has arrived in Lagos and is ready for dispatch/pickup. Let's confirm your delivery window!`;
    default:
      return `Hi ${firstName}, regarding your Dewferry Batch #01 order ${order.reference_code}...`;
  }
}

export function OrdersTable({ orders, onUpdateStatus }: OrdersTableProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyDispatch = async (order: AdminOrder) => {
    const location = formatLocation(order) || "Not provided";
    const itemsSummary = (order.items || [])
      .map((i) => `- ${i.quantity}x ${i.brand ? `${i.brand} ` : ""}${i.name}`)
      .join("\n");

    const text = [
      `DEWFERRY DISPATCH (${order.reference_code})`,
      `Recipient: ${order.full_name}`,
      `Phone: ${order.whatsapp || order.phone || "Not provided"}`,
      `Location: ${location}`,
      `Address: ${order.delivery_address || order.address || "Not provided"}`,
      order.notes ? `Notes: ${order.notes}` : null,
      `Items:\n${itemsSummary}`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(order.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {}
  };

  return (
    <div className="overflow-x-auto rounded-2xl border border-[#E8E5DF] bg-white">
      {orders.length === 0 ? (
        <div className="p-10 text-center font-sans text-sm text-[#6B6A66]">
          No pre-orders yet. They’ll appear here as soon as buyers check out.
        </div>
      ) : (
        <table className="w-full min-w-260 text-left font-sans text-xs">
          <thead className="border-b border-[#E8E5DF] bg-[#FAF9F6] text-[11px] uppercase tracking-wider text-[#6B6A66]">
            <tr>
              <th className="px-4 py-3">Order &amp; Time</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Delivery Address</th>
              <th className="px-4 py-3">Items &amp; Notes</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E5DF]">
            {orders.map((order) => {
              const digits = (order.whatsapp || order.phone || "").replace(/\D/g, "");
              const waPhone = digits.startsWith("0")
                ? `234${digits.slice(1)}`
                : digits;
              const waText = encodeURIComponent(buildWhatsAppMessage(order));
              const isPending =
                order.status === "Awaiting Payment Confirmation";
              const location = formatLocation(order);
              const createdDate = new Date(order.created_at);

              return (
                <tr
                  key={order.id}
                  className="align-top transition-colors hover:bg-[#FAF9F6]/60"
                >
                  <td className="px-4 py-3 whitespace-nowrap">
                    <p className="font-semibold text-[#1C1C1C]">
                      {order.reference_code}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#6B6A66]">
                      {createdDate.toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                    <p className="text-[11px] text-[#8E8D88] tabular-nums">
                      {createdDate.toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </td>

                  <td className="px-4 py-3">
                    <p className="font-medium text-[#1C1C1C]">
                      {order.full_name}
                    </p>
                    <p className="text-[#6B6A66]">{order.email}</p>
                    {(order.whatsapp || order.phone) && (
                      <p className="mt-0.5 font-medium text-[#4A4A48] tabular-nums">
                        {order.whatsapp || order.phone}
                      </p>
                    )}
                  </td>

                  <td className="max-w-52.5 px-4 py-3">
                    <p className="font-medium text-[#1C1C1C]">
                      {location || "—"}
                    </p>
                    <p className="mt-0.5 leading-relaxed text-[#6B6A66]">
                      {order.delivery_address || order.address || "No street address"}
                    </p>
                  </td>

                  <td className="max-w-57.5 px-4 py-3">
                    <ul className="space-y-0.5 text-[#1C1C1C]">
                      {(order.items || []).map((item, idx) => (
                        <li key={idx}>
                          <span className="font-semibold">
                            {item.quantity}×
                          </span>{" "}
                          {item.name}
                        </li>
                      ))}
                    </ul>
                    {order.notes && (
                      <p className="mt-1.5 rounded-md bg-[#FAF9F6] px-2 py-1 text-[11px] text-[#6B6A66]">
                        Note: {order.notes}
                      </p>
                    )}
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap">
                    <p className="font-semibold text-[#1C1C1C] tabular-nums">
                      {formatNgn(order.subtotal_ngn)}
                    </p>
                    {order.payment_method && (
                      <span className="mt-1 inline-block rounded-full bg-[#EFECE6] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-[#4A4A48]">
                        {order.payment_method}
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3">
                    <select
                      value={order.status}
                      onChange={(e) => onUpdateStatus(order.id, e.target.value)}
                      className="rounded-lg border border-[#E8E5DF] bg-[#FAF9F6] px-2.5 py-1.5 text-xs outline-none focus:border-[#1C1C1C]"
                    >
                      {!ORDER_STATUSES.includes(order.status) && (
                        <option value={order.status}>{order.status}</option>
                      )}
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      {isPending && (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateStatus(order.id, "Payment Confirmed")
                          }
                          className="inline-flex items-center gap-1 rounded-full bg-[#3D6B4F] px-2.5 py-1 text-[11px] font-medium text-white transition-opacity hover:opacity-90"
                        >
                          <CheckCircle2 className="h-3 w-3" />
                          Confirm Paid
                        </button>
                      )}

                      {waPhone && (
                        <a
                          href={`https://wa.me/${waPhone}?text=${waText}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-[#E8E5DF] bg-white px-2.5 py-1 text-[11px] font-medium text-[#1C1C1C] transition-colors hover:bg-[#EFECE6]"
                        >
                          WhatsApp <ExternalLink className="h-3 w-3" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => handleCopyDispatch(order)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#E8E5DF] bg-white px-2.5 py-1 text-[11px] font-medium text-[#4A4A48] transition-colors hover:bg-[#EFECE6] hover:text-[#1C1C1C]"
                      >
                        {copiedId === order.id ? (
                          <>
                            <Check className="h-3 w-3 text-[#3D6B4F]" />
                            <span className="text-[#3D6B4F]">Copied</span>
                          </>
                        ) : (
                          <>
                            <ClipboardCopy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}