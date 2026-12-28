import React from "react";
import { formatNgn } from "@/data/products";

type AdminMetricsProps = {
  totalOrders: number;
  pendingOrders: number;
  openRequests: number;
  confirmedRevenue: number;
};

export function AdminMetrics({
  totalOrders,
  pendingOrders,
  openRequests,
  confirmedRevenue,
}: AdminMetricsProps) {
  return (
    <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
      <div className="rounded-2xl border border-[#E8E5DF] bg-white p-4">
        <p className="font-sans text-xs text-[#6B6A66]">Total Orders</p>
        <p className="mt-1 font-serif text-2xl font-semibold">{totalOrders}</p>
      </div>
      <div className="rounded-2xl border border-[#E8E5DF] bg-white p-4">
        <p className="font-sans text-xs text-[#6B6A66]">Pending Payment</p>
        <p className="mt-1 font-serif text-2xl font-semibold">
          {pendingOrders}
        </p>
      </div>
      <div className="rounded-2xl border border-[#E8E5DF] bg-white p-4">
        <p className="font-sans text-xs text-[#6B6A66]">Open Requests</p>
        <p className="mt-1 font-serif text-2xl font-semibold">{openRequests}</p>
      </div>
      <div className="rounded-2xl border border-[#E8E5DF] bg-white p-4">
        <p className="font-sans text-xs text-[#6B6A66]">Confirmed Revenue</p>
        <p className="mt-1 font-serif text-2xl font-semibold">
          {formatNgn(confirmedRevenue)}
        </p>
      </div>
    </div>
  );
}
