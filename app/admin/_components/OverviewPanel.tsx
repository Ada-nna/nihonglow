"use client";

import React, { useMemo, useState } from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { ArrowRight, Clock } from "lucide-react";
import { formatNgn } from "@/data/products";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { OrdersTable } from "./OrdersTable";
import type { OrderRow, RequestRow } from "./types";

type RangeKey = "7d" | "30d" | "all";

type OverviewPanelProps = {
  orders: OrderRow[];
  requests: RequestRow[];
  onUpdateOrderStatus: (id: string, status: string) => void;
  onNavigateTab?: (tab: "orders" | "requests" | "list") => void;
};

const UNPAID_STATUSES = [
  "Awaiting Payment Confirmation",
  "Cancelled",
  "Refunded",
];

const chartConfig = {
  revenue: {
    label: "Revenue (NGN)",
    color: "#1C1C1C",
  },
} satisfies ChartConfig;

export function OverviewPanel({
  orders,
  requests,
  onUpdateOrderStatus,
  onNavigateTab,
}: OverviewPanelProps) {
  const [range, setRange] = useState<RangeKey>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredByRange = useMemo(() => {
    if (range === "all") return orders;
    const days = range === "7d" ? 7 : 30;
    const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
    return orders.filter((o) => new Date(o.created_at).getTime() >= cutoff);
  }, [orders, range]);

  const stats = useMemo(() => {
    const confirmed = filteredByRange.filter(
      (o) => !UNPAID_STATUSES.includes(o.status),
    );
    const revenue = confirmed.reduce(
      (sum, o) => sum + (o.subtotal_ngn || 0),
      0,
    );
    const pending = filteredByRange.filter(
      (o) => o.status === "Awaiting Payment Confirmation",
    ).length;
    const avgOrder = confirmed.length
      ? Math.round(revenue / confirmed.length)
      : 0;
    const openRequestsList = requests.filter(
      (r) =>
        r.status === "Quote Review (Pending Stock Check)" ||
        r.status === "Quote Sent",
    );

    const cityMap = new Map<string, number>();
    filteredByRange
      .filter((o) => o.status !== "Cancelled" && o.status !== "Refunded")
      .forEach((o) => {
        const city = o.city || "Other";
        cityMap.set(city, (cityMap.get(city) || 0) + (o.subtotal_ngn || 0));
      });
    const cities = Array.from(cityMap.entries())
      .map(([city, total]) => ({ city, total }))
      .sort((a, b) => b.total - a.total);
    const maxCity = cities[0]?.total || 1;

    const dayMap = new Map<string, number>();
    filteredByRange
      .filter((o) => o.status !== "Cancelled" && o.status !== "Refunded")
      .slice()
      .sort(
        (a, b) =>
          new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
      )
      .forEach((o) => {
        const label = new Date(o.created_at).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        });
        dayMap.set(label, (dayMap.get(label) || 0) + (o.subtotal_ngn || 0));
      });
    const trend = Array.from(dayMap.entries()).map(([date, revenue]) => ({
      date,
      revenue,
    }));

    return {
      total: filteredByRange.length,
      revenue,
      pending,
      avgOrder,
      openRequestsCount: openRequestsList.length,
      openRequestsPreview: openRequestsList.slice(0, 3),
      cities,
      maxCity,
      trend,
    };
  }, [filteredByRange, requests]);

  const recentOrders = useMemo(() => {
    if (statusFilter === "all") return filteredByRange.slice(0, 6);
    return filteredByRange.filter((o) => o.status === statusFilter).slice(0, 6);
  }, [filteredByRange, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#1C1C1C]">
            Overview
          </h2>
          <p className="font-sans text-xs text-[#6B6A66]">
            Batch #01 performance &amp; pending actions
          </p>
        </div>
        <div className="inline-flex rounded-xl border border-[#E8E5DF] bg-white p-1">
          {(["7d", "30d", "all"] as RangeKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setRange(key)}
              className={`rounded-lg px-3 py-1 font-sans text-xs font-medium uppercase transition-colors ${
                range === key
                  ? "bg-[#1C1C1C] text-[#FAF9F6]"
                  : "text-[#6B6A66] hover:text-[#1C1C1C]"
              }`}
            >
              {key === "all" ? "Batch #01" : key}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Card className="border-[#E8E5DF] bg-white shadow-none">
          <CardHeader className="pb-2">
            <CardDescription className="font-sans text-xs text-[#6B6A66]">
              Confirmed Revenue
            </CardDescription>
            <CardTitle className="font-serif text-2xl font-semibold tabular-nums">
              {formatNgn(stats.revenue)}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card className="border-[#E8E5DF] bg-white shadow-none">
          <CardHeader className="pb-2">
            <CardDescription className="font-sans text-xs text-[#6B6A66]">
              Total Orders
            </CardDescription>
            <CardTitle className="font-serif text-2xl font-semibold tabular-nums">
              {stats.total}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card className="border-[#E8E5DF] bg-white shadow-none">
          <CardHeader className="pb-2">
            <CardDescription className="font-sans text-xs text-[#6B6A66]">
              Avg. Order Value
            </CardDescription>
            <CardTitle className="font-serif text-2xl font-semibold tabular-nums">
              {formatNgn(stats.avgOrder)}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card className="border-[#E8E5DF] bg-white shadow-none">
          <CardHeader className="pb-2">
            <CardDescription className="font-sans text-xs text-[#6B6A66]">
              Open Requests
            </CardDescription>
            <CardTitle className="font-serif text-2xl font-semibold tabular-nums">
              {stats.openRequestsCount}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="border-[#E8E5DF] bg-white shadow-none lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-serif text-lg font-semibold">
              Order Volume Trend
            </CardTitle>
            <CardDescription className="font-sans text-xs text-[#6B6A66]">
              Daily order totals in NGN
            </CardDescription>
          </CardHeader>
          <CardContent>
            {stats.trend.length === 0 ? (
              <p className="py-12 text-center font-sans text-xs text-[#6B6A66]">
                No order data yet. Once orders come in, the trend chart will
                appear here.
              </p>
            ) : (
              <ChartContainer config={chartConfig} className="h-[220px] w-full">
                <AreaChart
                  accessibilityLayer
                  data={stats.trend}
                  margin={{ left: 12, right: 12, top: 8 }}
                >
                  <defs>
                    <linearGradient
                      id="fillRevenue"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor="var(--color-revenue)"
                        stopOpacity={0.2}
                      />
                      <stop
                        offset="95%"
                        stopColor="var(--color-revenue)"
                        stopOpacity={0.01}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="#EFECE6" />
                  <XAxis
                    dataKey="date"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    className="text-[11px]"
                  />
                  <ChartTooltip
                    cursor={false}
                    content={
                      <ChartTooltipContent
                        indicator="dot"
                        formatter={(value) => formatNgn(Number(value))}
                      />
                    }
                  />
                  <Area
                    dataKey="revenue"
                    type="monotone"
                    fill="url(#fillRevenue)"
                    stroke="var(--color-revenue)"
                    strokeWidth={2}
                    dot={{ r: 4, fill: "#1C1C1C" }}
                    activeDot={{ r: 6 }}
                  />
                </AreaChart>
              </ChartContainer>
            )}
          </CardContent>
        </Card>

        <Card className="border-[#E8E5DF] bg-white shadow-none">
          <CardHeader>
            <CardTitle className="font-serif text-lg font-semibold">
              Volume by City
            </CardTitle>
            <CardDescription className="font-sans text-xs text-[#6B6A66]">
              {stats.pending} awaiting payment confirmation
            </CardDescription>
          </CardHeader>
          <CardContent>
            {stats.cities.length === 0 ? (
              <p className="py-8 text-center font-sans text-xs text-[#6B6A66]">
                No order volume yet.
              </p>
            ) : (
              <div className="space-y-3.5">
                {stats.cities.map(({ city, total }) => (
                  <div key={city}>
                    <div className="mb-1 flex justify-between font-sans text-xs">
                      <span className="font-medium text-[#1C1C1C]">{city}</span>
                      <span className="tabular-nums text-[#6B6A66]">
                        {formatNgn(total)}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#EFECE6]">
                      <div
                        className="h-full rounded-full bg-[#1C1C1C] transition-all"
                        style={{
                          width: `${Math.max(6, (total / stats.maxCity) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {stats.openRequestsPreview.length > 0 && (
        <Card className="border-[#E8E5DF] bg-white shadow-none">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#3D6B4F]" />
              <div>
                <CardTitle className="font-serif text-base font-semibold">
                  Open Sourcing Requests ({stats.openRequestsCount})
                </CardTitle>
                <CardDescription className="font-sans text-xs text-[#6B6A66]">
                  Custom items awaiting stock check or NGN quote
                </CardDescription>
              </div>
            </div>
            {onNavigateTab && (
              <button
                type="button"
                onClick={() => onNavigateTab("requests")}
                className="inline-flex items-center gap-1 font-sans text-xs font-medium text-[#1C1C1C] underline-offset-4 hover:underline"
              >
                Review all
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-[#EFECE6]">
              {stats.openRequestsPreview.map((req) => (
                <div
                  key={req.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0 font-sans text-xs"
                >
                  <div>
                    <span className="font-medium text-[#1C1C1C]">
                      {req.product_name || "Custom Item"}
                    </span>
                    <span className="ml-2 text-[#6B6A66]">
                      · {req.full_name || req.customer_name || "Customer"} (
                      {req.reference_code})
                    </span>
                  </div>
                  <span className="rounded-full bg-[#EFECE6] px-2.5 py-0.5 text-[11px] font-medium text-[#4A4A48]">
                    {req.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <h3 className="font-serif text-lg font-semibold">Recent Orders</h3>
            {onNavigateTab && (
              <button
                type="button"
                onClick={() => onNavigateTab("orders")}
                className="inline-flex items-center gap-1 font-sans text-xs font-medium text-[#6B6A66] hover:text-[#1C1C1C]"
              >
                View all
                <ArrowRight className="h-3 w-3" />
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: "All", value: "all" },
              { label: "Pending", value: "Awaiting Payment Confirmation" },
              { label: "Confirmed", value: "Payment Confirmed" },
              { label: "Sourced", value: "Sourced in Japan" },
            ].map((pill) => (
              <button
                key={pill.value}
                type="button"
                onClick={() => setStatusFilter(pill.value)}
                className={`rounded-full px-3 py-1 font-sans text-[11px] font-medium transition-colors ${
                  statusFilter === pill.value
                    ? "bg-[#1C1C1C] text-[#FAF9F6]"
                    : "border border-[#E8E5DF] bg-white text-[#4A4A48] hover:border-[#1C1C1C]"
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>
        <OrdersTable
          orders={recentOrders}
          onUpdateStatus={onUpdateOrderStatus}
        />
      </div>
    </div>
  );
}
