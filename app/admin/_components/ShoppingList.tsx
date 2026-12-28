"use client";

import React, { useEffect, useState } from "react";
import {
  Check,
  CheckCircle2,
  Circle,
  Copy,
  Eye,
  EyeOff,
  RotateCcw,
} from "lucide-react";
import type { ShoppingListItem } from "./types";

type ShoppingListProps = {
  items: ShoppingListItem[];
  onMarkOrdersSourced?: (orderRefs: string[]) => Promise<void> | void;
};

const STORAGE_KEY = "nihonglow_batch01_sourcing_checks_v1";

export function ShoppingList({
  items,
  onMarkOrdersSourced,
}: ShoppingListProps) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [hideChecked, setHideChecked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [syncing, setSyncing] = useState(false);

  
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setCheckedItems(JSON.parse(saved));
    } catch {
      
    }
  }, []);

  
  const toggleItem = (key: string) => {
    setCheckedItems((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        
      }
      return next;
    });
  };

  const resetChecks = () => {
    setCheckedItems({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      
    }
  };

  const totalUnits = items.reduce((sum, i) => sum + i.totalQty, 0);
  const sourcedUnits = items.reduce(
    (sum, i) => (checkedItems[i.key] ? sum + i.totalQty : sum),
    0,
  );
  const progressPct =
    totalUnits > 0 ? Math.round((sourcedUnits / totalUnits) * 100) : 0;

  const visibleItems = hideChecked
    ? items.filter((item) => !checkedItems[item.key])
    : items;

  const handleCopyList = async () => {
    const lines = items.map((item) => {
      const mark = checkedItems[item.key] ? "[x]" : "[ ]";
      const label = [item.brand, item.name, item.size]
        .filter(Boolean)
        .join(" ");
      return `${mark} ${item.totalQty}x ${label}`;
    });
    const text = `Nihonglow Batch #01 Sourcing List (${sourcedUnits}/${totalUnits} units)\n\n${lines.join("\n")}`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      
    }
  };

  const handleCompleteSourcing = async () => {
    if (!onMarkOrdersSourced) return;
    const allRefs = Array.from(
      new Set(items.flatMap((item) => item.orderRefs)),
    );
    setSyncing(true);
    try {
      await onMarkOrdersSourced(allRefs);
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="rounded-2xl border border-[#E8E5DF] bg-white p-5">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E8E5DF] pb-4 sm:flex-row sm:items-start">
        <div>
          <h2 className="font-serif text-lg font-semibold text-[#1C1C1C]">
            Batch #01 Sourcing Checklist
          </h2>
          <p className="mt-0.5 font-sans text-xs text-[#6B6A66]">
            Auto-grouped from orders marked{" "}
            <span className="font-medium text-[#1C1C1C]">
              Payment Confirmed
            </span>{" "}
            or{" "}
            <span className="font-medium text-[#1C1C1C]">Sourced in Japan</span>
            .
          </p>
        </div>

        {items.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setHideChecked((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E5DF] bg-[#FAF9F6] px-3 py-1.5 font-sans text-xs font-medium text-[#4A4A48] transition-colors hover:border-[#1C1C1C] hover:text-[#1C1C1C]"
            >
              {hideChecked ? (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  Show All
                </>
              ) : (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  Hide Sourced
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopyList}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E5DF] bg-[#FAF9F6] px-3 py-1.5 font-sans text-xs font-medium text-[#4A4A48] transition-colors hover:border-[#1C1C1C] hover:text-[#1C1C1C]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#3D6B4F]" />
                  <span className="text-[#3D6B4F]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy List
                </>
              )}
            </button>

            {sourcedUnits > 0 && (
              <button
                type="button"
                onClick={resetChecks}
                title="Reset checkmarks"
                className="inline-flex items-center gap-1 rounded-full border border-[#E8E5DF] bg-white px-2.5 py-1.5 font-sans text-xs text-[#6B6A66] transition-colors hover:text-[#1C1C1C]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        )}
      </div>

      {items.length > 0 && (
        <div className="mt-4 rounded-xl bg-[#FAF9F6] p-3">
          <div className="mb-1.5 flex items-center justify-between font-sans text-xs">
            <span className="font-medium text-[#1C1C1C]">
              Sourcing Progress: {sourcedUnits} of {totalUnits} units
            </span>
            <span className="tabular-nums font-semibold text-[#3D6B4F]">
              {progressPct}%
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#E8E5DF]">
            <div
              className="h-full rounded-full bg-[#3D6B4F] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {progressPct === 100 && onMarkOrdersSourced && (
            <div className="mt-3 flex items-center justify-between border-t border-[#E8E5DF] pt-2.5">
              <span className="font-sans text-xs text-[#3D6B4F]">
                All items checked off! Ready to update customer orders?
              </span>
              <button
                type="button"
                disabled={syncing}
                onClick={handleCompleteSourcing}
                className="rounded-full bg-[#1C1C1C] px-3.5 py-1.5 font-sans text-xs font-medium text-[#FAF9F6] transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {syncing ? "Updating..." : "Mark Orders Sourced"}
              </button>
            </div>
          )}
        </div>
      )}

      {items.length === 0 ? (
        <p className="py-10 text-center font-sans text-sm text-[#6B6A66]">
          No confirmed items yet. Flip an order’s status to{" "}
          <strong>Payment Confirmed</strong> to see it here.
        </p>
      ) : visibleItems.length === 0 ? (
        <p className="py-10 text-center font-sans text-sm text-[#6B6A66]">
          All items are checked off! Click <strong>Show All</strong> above to
          review them.
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-[#E8E5DF]">
          {visibleItems.map((item) => {
            const done = !!checkedItems[item.key];
            return (
              <li
                key={item.key}
                onClick={() => toggleItem(item.key)}
                className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-3 transition-colors hover:bg-[#FAF9F6]"
              >
                <div className="flex items-center gap-3">
                  {done ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#3D6B4F]" />
                  ) : (
                    <Circle className="h-5 w-5 shrink-0 text-[#C7C4BC]" />
                  )}
                  <div>
                    <p
                      className={`font-sans text-sm font-medium ${
                        done ? "text-[#8E8D88] line-through" : "text-[#1C1C1C]"
                      }`}
                    >
                      {item.brand ? `${item.brand} ` : ""}
                      {item.name}
                      {item.size ? ` · ${item.size}` : ""}
                    </p>
                    <p className="font-sans text-[11px] text-[#6B6A66]">
                      Orders: {item.orderRefs.join(", ")}
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 font-sans text-xs font-semibold tabular-nums ${
                    done
                      ? "bg-[#EFECE6]/60 text-[#8E8D88]"
                      : "bg-[#EFECE6] text-[#1C1C1C]"
                  }`}
                >
                  Qty: {item.totalQty}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
