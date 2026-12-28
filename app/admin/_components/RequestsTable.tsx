import React, { useState } from "react";
import { ExternalLink, Send } from "lucide-react";
import { cleanPhone, REQUEST_STATUSES, type RequestRow } from "./types";
import { QuoteModal } from "./QuoteModal";

type RequestsTableProps = {
  requests: RequestRow[];
  onUpdateStatus: (id: string, status: string) => void;
};

export function RequestsTable({
  requests,
  onUpdateStatus,
}: RequestsTableProps) {
  const [quoteTarget, setQuoteTarget] = useState<RequestRow | null>(null);
  return (
    <>
      <div className="overflow-x-auto rounded-2xl border border-[#E8E5DF] bg-white">
        {requests.length === 0 ? (
          <div className="p-10 text-center font-sans text-sm text-[#6B6A66]">
            No custom requests yet.
          </div>
        ) : (
          <table className="w-full min-w-195 text-left font-sans text-xs">
            <thead className="border-b border-[#E8E5DF] bg-[#FAF9F6] text-[11px] uppercase tracking-wider text-[#6B6A66]">
              <tr>
                <th className="px-4 py-3">Ref / Date</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Screenshot</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E5DF]">
              {requests.map((req) => {
                const name = req.full_name || req.customer_name || "Customer";
                const product = req.product_name || "Requested item";
                const waPhone = cleanPhone(req.whatsapp);
                const waText = encodeURIComponent(
                  `Hi ${name}, here's your Nihonglow quote for ${product} (${req.reference_code}): `,
                );
                return (
                  <tr key={req.id} className="align-top hover:bg-[#FAF9F6]/60">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-[#1C1C1C]">
                        {req.reference_code}
                      </p>
                      <p className="text-[11px] text-[#6B6A66]">
                        {new Date(req.created_at).toLocaleDateString()}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-[#1C1C1C]">{name}</p>
                      {req.email && (
                        <p className="text-[#6B6A66]">{req.email}</p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-[#1C1C1C]">{product}</p>
                      <p className="text-[11px] text-[#6B6A66]">
                        Qty: {req.quantity || 1}
                      </p>
                    </td>

                    <td className="px-4 py-3 whitespace-nowrap">
                      {req.image_url ? (
                        <a
                          href={req.image_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E8E5DF] px-3 py-1.5 text-[11px] font-medium hover:bg-[#EFECE6] cursor-pointer"
                        >
                          <span>View Image</span>
                          <ExternalLink className="h-3 w-3 shrink-0" />
                        </a>
                      ) : (
                        <span className="text-[#8E8D88]">None</span>
                      )}
                    </td>

                    <td className="px-4 py-3">
                      <select
                        value={req.status}
                        onChange={(e) => onUpdateStatus(req.id, e.target.value)}
                        className="rounded-lg border border-[#E8E5DF] bg-[#FAF9F6] px-2.5 py-1.5 text-xs outline-none focus:border-[#1C1C1C]"
                      >
                        {REQUEST_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      {waPhone ? (
                        <button
                          type="button"
                          onClick={() => setQuoteTarget(req)}
                          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#1C1C1C] px-3.5 py-1.5 text-[11px] font-medium text-[#FAF9F6] transition-opacity hover:opacity-90 cursor-pointer"
                        >
                          <Send className="h-3 w-3 shrink-0" />
                          <span>Send Quote</span>
                        </button>
                      ) : (
                        <span className="text-[#8E8D88]">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      <QuoteModal
        request={quoteTarget}
        onClose={() => setQuoteTarget(null)}
        onQuoteSent={(id) => {
          const target = requests.find((r) => r.id === id);
          if (target?.status === "Quote Review (Pending Stock Check)") {
            onUpdateStatus(id, "Quote Sent");
          }
        }}
      />
    </>
  );
}
