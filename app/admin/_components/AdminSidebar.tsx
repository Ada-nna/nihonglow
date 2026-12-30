"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Package,
  MessageSquare,
  ShoppingBag,
  Sparkles,
  Layers,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
} from "lucide-react";

export type AdminView =
  | "overview"
  | "orders"
  | "requests"
  | "list"
  | "products"
  | "bundles";

type AdminSidebarProps = {
  activeView: AdminView;
  onSelectView: (view: AdminView) => void;
  counts: {
    orders: number;
    pendingPayments: number;
    openRequests: number;
    shoppingUnits: number;
    products: number;
    bundles?: number;
  };
  adminEmail?: string | null;
  role?: "admin" | "partner";
  onLogout: () => void;
};

export function AdminSidebar({
  activeView,
  onSelectView,
  counts,
  adminEmail,
  role = "admin",
  onLogout,
}: AdminSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const allNavItems: {
    id: AdminView;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
    partnerVisible: boolean;
  }[] = [
    {
      id: "overview",
      label: "Home",
      icon: LayoutDashboard,
      partnerVisible: false,
    },
    {
      id: "orders",
      label: "Orders",
      icon: Package,
      badge: counts.pendingPayments || counts.orders,
      partnerVisible: true,
    },
    {
      id: "requests",
      label: "Requests",
      icon: MessageSquare,
      badge: counts.openRequests,
      partnerVisible: false,
    },
    {
      id: "list",
      label: "Shopping List",
      icon: ShoppingBag,
      badge: counts.shoppingUnits,
      partnerVisible: false,
    },
    {
      id: "products",
      label: "Products",
      icon: Sparkles,
      badge: counts.products,
      partnerVisible: false,
    },
    {
      id: "bundles",
      label: "Bundles",
      icon: Layers,
      badge: counts.bundles,
      partnerVisible: false,
    },
  ];
  const navItems = allNavItems.filter((item) =>
    role === "partner" ? item.partnerVisible : true,
  );

  const renderNavContent = (isCompact: boolean) => (
    <>
      <div className="flex items-center justify-between border-b border-[#E8E5DF] px-4 py-4">
        {!isCompact && (
          <div className="min-w-0">
            <p className="truncate font-serif text-lg font-semibold text-[#1C1C1C]">
              Dewferry
            </p>
            <p className="truncate font-sans text-[11px] text-[#6B6A66]">
              Batch #01 · {role === "partner" ? "Delivery Partner" : "Admin"}
            </p>
          </div>
        )}
        <button
          type="button"
          onClick={() => {
            if (mobileOpen) setMobileOpen(false);
            else setCollapsed((prev) => !prev);
          }}
          aria-label="Toggle sidebar"
          className="ml-auto rounded-lg p-1.5 text-[#6B6A66] transition-colors hover:bg-[#EFECE6] hover:text-[#1C1C1C]"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" />
          ) : collapsed ? (
            <PanelLeftOpen className="h-4 w-4" />
          ) : (
            <PanelLeftClose className="h-4 w-4" />
          )}
        </button>
      </div>

      <nav className="flex-1 space-y-1 p-2.5">
        {navItems.map(({ id, label, icon: Icon, badge }) => {
          const active = activeView === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                onSelectView(id);
                setMobileOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 font-sans text-xs font-medium transition-colors ${
                active
                  ? "bg-[#1C1C1C] text-[#FAF9F6]"
                  : "text-[#4A4A48] hover:bg-[#EFECE6]"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Icon className="h-4 w-4 shrink-0" />
                {!isCompact && <span>{label}</span>}
              </span>
              {!isCompact && typeof badge === "number" && badge > 0 && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] ${
                    active
                      ? "bg-white/15 text-white"
                      : "bg-[#EFECE6] text-[#1C1C1C]"
                  }`}
                >
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-[#E8E5DF] p-3">
        {!isCompact && adminEmail && (
          <p className="mb-2 truncate px-1 font-sans text-[11px] text-[#6B6A66]">
            {adminEmail}
          </p>
        )}
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#E8E5DF] bg-[#FAF9F6] px-3 py-2 font-sans text-xs font-medium text-[#1C1C1C] transition-colors hover:bg-[#EFECE6]"
        >
          <LogOut className="h-3.5 w-3.5" />
          {!isCompact && <span>Sign Out</span>}
        </button>
      </div>
    </>
  );

  return (
    <>
      <div className="flex items-center justify-between border-b border-[#E8E5DF] bg-white px-4 py-3 lg:hidden">
        <div>
          <p className="font-serif text-base font-semibold text-[#1C1C1C]">
            Dewferry Admin
          </p>
          <p className="font-sans text-[11px] text-[#6B6A66]">Batch #01</p>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation"
          className="rounded-lg border border-[#E8E5DF] p-2 text-[#1C1C1C]"
        >
          <Menu className="h-4 w-4" />
        </button>
      </div>

      <aside
        className={`hidden shrink-0 flex-col border-r border-[#E8E5DF] bg-white transition-all lg:sticky lg:top-0 lg:flex lg:h-dvh lg:overflow-y-auto ${
          collapsed ? "w-18" : "w-60"
        }`}
      >
        {renderNavContent(collapsed)}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/30"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 flex w-64 max-w-[80vw] flex-col bg-white shadow-xl">
            {renderNavContent(false)}
          </aside>
        </div>
      )}
    </>
  );
}
