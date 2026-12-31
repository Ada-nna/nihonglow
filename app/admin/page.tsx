"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { AdminHeader } from "./_components/AdminHeader";
import { OrdersTable } from "./_components/OrdersTable";
import { RequestsTable } from "./_components/RequestsTable";
import { ShoppingList } from "./_components/ShoppingList";
import { ProductsTable } from "./_components/ProductsTable";
import { BundlesManager } from "./_components/BundlesManager";
import type {
  OrderRow,
  RequestRow,
  ShoppingListItem,
  ProductRow,
} from "./_components/types";
import { AdminSidebar, AdminView } from "./_components/AdminSidebar";
import { OverviewPanel } from "./_components/OverviewPanel";

const UNPAID_STATUSES = [
  "Awaiting Payment Confirmation",
  "Cancelled",
  "Refunded",
];

const AdminDashboardPage = () => {
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(true);
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [requests, setRequests] = useState<RequestRow[]>([]);
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AdminView>("overview");

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    const [ordersRes, requestsRes, productsRes] = await Promise.all([
      supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase
        .from("custom_requests")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase.from("products").select("*").order("name", { ascending: true }),
    ]);

    if (ordersRes.error) {
      setError(`Orders error: ${ordersRes.error.message}`);
    } else {
      setOrders((ordersRes.data as OrderRow[]) || []);
    }

    if (requestsRes.error) {
      setError((prev) =>
        prev
          ? `${prev} | Requests error: ${requestsRes.error.message}`
          : `Requests error: ${requestsRes.error.message}`,
      );
    } else {
      setRequests((requestsRes.data as RequestRow[]) || []);
    }

    if (productsRes.error) {
      setError((prev) =>
        prev
          ? `${prev} | Products error: ${productsRes.error.message}`
          : `Products error: ${productsRes.error.message}`,
      );
    } else {
      setProducts((productsRes.data as ProductRow[]) || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    const init = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session?.user.app_metadata?.role !== "admin") {
        router.replace("/admin/login");
        return;
      }

      setCheckingAuth(false);
      await fetchData();
    };

    init();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  const updateOrderStatus = async (id: string, status: string) => {
    const previous = orders.find((o) => o.id === id)?.status;
    if (previous === undefined) return;

    setError(null);
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));

    const { data, error: err } = await supabase
      .from("orders")
      .update({ status })
      .eq("id", id)
      .select("id");

    if (err || !data?.length) {
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status: previous } : o)),
      );
      setError(
        `Failed to update order: ${err?.message ?? "no row was changed"}`,
      );
    }
  };

  const updateRequestStatus = async (id: string, status: string) => {
    const previous = requests.find((r) => r.id === id)?.status;
    if (previous === undefined) return;

    setError(null);
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r)),
    );

    const { data, error: err } = await supabase
      .from("custom_requests")
      .update({ status })
      .eq("id", id)
      .select("id");

    if (err || !data?.length) {
      setRequests((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: previous } : r)),
      );
      setError(
        `Failed to update request: ${err?.message ?? "no row was changed"}`,
      );
    }
  };

  const metrics = useMemo(() => {
    const pendingOrders = orders.filter(
      (o) => o.status === "Awaiting Payment Confirmation",
    ).length;
    const confirmedOrders = orders.filter(
      (o) => !UNPAID_STATUSES.includes(o.status),
    );
    const confirmedRevenue = confirmedOrders.reduce(
      (sum, o) => sum + (o.subtotal_ngn || 0),
      0,
    );
    const openRequests = requests.filter(
      (r) =>
        r.status === "Quote Review (Pending Stock Check)" ||
        r.status === "Quote Sent",
    ).length;

    return {
      totalOrders: orders.length,
      pendingOrders,
      confirmedRevenue,
      openRequests,
    };
  }, [orders, requests]);

  const shoppingList = useMemo<ShoppingListItem[]>(() => {
    const map = new Map<string, ShoppingListItem>();

    orders
      .filter(
        (o) =>
          o.status === "Payment Confirmed" || o.status === "Sourced in Japan",
      )
      .forEach((order) => {
        (order.items || []).forEach((item) => {
          const brand = item.brand || "";
          const size = item.size || "";
          const key = `${brand}__${item.name}__${size}`.toLowerCase();
          const existing = map.get(key);
          if (existing) {
            existing.totalQty += item.quantity || 1;
            if (!existing.orderRefs.includes(order.reference_code)) {
              existing.orderRefs.push(order.reference_code);
            }
          } else {
            map.set(key, {
              key,
              brand,
              name: item.name,
              size,
              totalQty: item.quantity || 1,
              orderRefs: [order.reference_code],
            });
          }
        });
      });

    return Array.from(map.values()).sort((a, b) =>
      a.name.localeCompare(b.name),
    );
  }, [orders]);

  if (checkingAuth) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAF9F6] text-sm text-[#6B6A66]">
        Checking session...
      </main>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#FAF9F6] text-[#1C1C1C] lg:flex-row">
      <AdminSidebar
        activeView={activeTab}
        onSelectView={setActiveTab}
        counts={{
          orders: orders.length,
          pendingPayments: metrics.pendingOrders,
          openRequests: metrics.openRequests,
          shoppingUnits: shoppingList.reduce((sum, i) => sum + i.totalQty, 0),
          products: products.length,
        }}
        onLogout={handleLogout}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader
          loading={loading}
          onRefresh={fetchData}
          onLogout={handleLogout}
        />

        <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
          {error && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-sans text-xs text-red-700"
            >
              {error}
            </div>
          )}

          {activeTab === "overview" && (
            <OverviewPanel
              orders={orders}
              requests={requests}
              onUpdateOrderStatus={updateOrderStatus}
              onNavigateTab={setActiveTab}
            />
          )}

          {activeTab === "orders" && (
            <OrdersTable orders={orders} onUpdateStatus={updateOrderStatus} />
          )}

          {activeTab === "requests" && (
            <RequestsTable
              requests={requests}
              onUpdateStatus={updateRequestStatus}
            />
          )}

          {activeTab === "list" && (
            <ShoppingList
              items={shoppingList}
              onMarkOrdersSourced={async (orderRefs) => {
                const toUpdate = orders.filter(
                  (o) =>
                    orderRefs.includes(o.reference_code) &&
                    o.status === "Payment Confirmed",
                );
                await Promise.all(
                  toUpdate.map((o) =>
                    updateOrderStatus(o.id, "Sourced in Japan"),
                  ),
                );
              }}
            />
          )}

          {activeTab === "products" && (
            <ProductsTable products={products} onRefresh={fetchData} />
          )}

          {activeTab === "bundles" && <BundlesManager />}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
