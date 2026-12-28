import React from "react";
import { RefreshCw } from "lucide-react";

type AdminHeaderProps = {
  loading: boolean;
  onRefresh: () => void;
  onLogout: () => void;
};

export function AdminHeader({
  loading,
  onRefresh,
  onLogout,
}: AdminHeaderProps) {
  return (
    <header className="border-b border-[#E8E5DF] bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <div>
          <h1 className="font-serif text-xl font-semibold">Nihonglow Admin</h1>
          <p className="font-sans text-xs text-[#6B6A66]">
            Batch #01 Operations · Closes Jan 10
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRefresh}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E5DF] bg-[#FAF9F6] px-3.5 py-2 font-sans text-xs font-medium hover:bg-[#EFECE6]"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
            />
            Refresh
          </button>
        </div>
      </div>
    </header>
  );
}
