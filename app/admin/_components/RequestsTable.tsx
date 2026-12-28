import React from "react";
import { ExternalLink } from "lucide-react";
import { cleanPhone, REQUEST_STATUSES, type RequestRow } from "./types";

type RequestsTableProps = {
  requests: RequestRow[];
  onUpdateStatus: (id: string, status: string) => void;
};

export function RequestsTable({
  requests,
  onUpdateStatus,
}: RequestsTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-[#E8E5DF] bg-white">
      {requests.length === 0 ? (
        <div className="p-10 text-center font-sans text-sm text-[#6B6A66]">
          No custom requests yet.
        </div>
      ) : (
        <table className="w-full min-w-[780px] text-left font-sans text-xs">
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
                    {req.email && <p className="text-[#6B6A66]">{req.email}</p>}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-[#1C1C1C]">{product}</p>
                    <p className="text-[11px] text-[#6B6A66]">
                      Qty: {req.quantity || 1}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    {req.image_url ? (
                      <a
                        href={req.image_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-[#E8E5DF] px-3 py-1 text-[11px] font-medium hover:bg-[#EFECE6]"
                      >
                        View Image <ExternalLink className="h-3 w-3" />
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
                  <td className="px-4 py-3">
                    {waPhone ? (
                      <a
                        href={`https://wa.me/${waPhone}?text=${waText}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-[#E8E5DF] px-3 py-1 text-[11px] font-medium hover:bg-[#EFECE6]"
                      >
                        Send Quote <ExternalLink className="h-3 w-3" />
                      </a>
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
  );
}
