"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { ShoppingBag, Mail, Lock, Eye, EyeOff } from "lucide-react";

const AdminLoginPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    if (!rememberMe && typeof window !== "undefined") {
      window.sessionStorage.setItem("nihonglow_admin_ephemeral", "1");
    }

    router.push("/admin");
    router.refresh();
  };

  const handleResetHint = () => {
    setError(
      "Single-owner admin account: reset your password inside Supabase Auth → Users.",
    );
  };

  return (
    <main className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-[#0B0B0C] px-4 text-[#F4F4F5]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.06),transparent_60%)]"
      />

      <div className="relative z-10 w-full max-w-100 rounded-2xl border border-white/10 bg-[#141416]/95 p-7 shadow-2xl backdrop-blur-md">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#F4F4F5]">
            <ShoppingBag className="h-5 w-5 stroke-[1.75]" />
          </div>
          <h1 className="mt-4 font-sans text-2xl font-semibold tracking-tight text-white">
            Welcome Back!
          </h1>
          <p className="mt-1 font-sans text-xs text-[#A1A1AA]">
            Sign in to manage Nihonglow Batch #01
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-6 space-y-3.5">
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email"
              aria-label="Email"
              className="h-11 w-full rounded-xl border border-white/10 bg-[#0D0D0F] pl-10 pr-3.5 font-sans text-sm text-white placeholder-[#71717A] outline-none transition-colors focus:border-white/30"
            />
          </div>

          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
            <input
              type={showPassword ? "text" : "password"}
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              aria-label="Password"
              className="h-11 w-full rounded-xl border border-white/10 bg-[#0D0D0F] pl-10 pr-10 font-sans text-sm text-white placeholder-[#71717A] outline-none transition-colors focus:border-white/30"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#71717A] transition-colors hover:text-white"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>

          <div className="flex items-center justify-between pt-0.5 text-xs">
            <label className="flex cursor-pointer items-center gap-2 text-[#A1A1AA] select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-white/20 bg-[#0D0D0F] accent-white"
              />
              Remember me
            </label>

            <button
              type="button"
              onClick={handleResetHint}
              className="text-[#A1A1AA] underline-offset-4 hover:text-white hover:underline"
            >
              Forgot password?
            </button>
          </div>

          {error && (
            <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 font-sans text-xs text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-1 h-11 w-full rounded-xl bg-[#F4F4F5] font-sans text-sm font-semibold text-[#0B0B0C] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-5 text-center font-sans text-[11px] text-[#71717A]">
          Restricted to Nihonglow operations
        </p>
      </div>
    </main>
  );
};

export default AdminLoginPage;
