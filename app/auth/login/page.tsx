"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { checkEmail } from "@/lib/validation";

export const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [signedInAs, setSignedInAs] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSignedInAs(session?.user.email ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const address = email.trim().toLowerCase();
    const issue = checkEmail(address);
    if (issue) {
      setError(issue);
      return;
    }

    setIsSending(true);
    setError(null);

    const { error: sendError } = await supabase.auth.signInWithOtp({
      email: address,
      options: { emailRedirectTo: `${window.location.origin}/account/orders` },
    });

    setIsSending(false);
    if (sendError) {
      console.error("Sign-in email error:", sendError.message);
      setError(
        "We couldn't send the link. Please wait a minute and try again.",
      );
      return;
    }
    setSentTo(address);
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    setError(null);

    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/account/orders`,
      },
    });

    if (oauthError) {
      console.error("Google sign-in error:", oauthError.message);
      setError("Could not start Google sign-in. Please try again.");
      setIsGoogleLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-[#FAF9F6] px-4 py-12 font-sans">
      <div className="w-full max-w-[380px]">
        {signedInAs ? (
          <div className="text-center">
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#1C1C1C]">
              You&apos;re signed in
            </h1>
            <p className="mt-2 wrap-break-word text-sm text-[#6B6A66]">
              {signedInAs}
            </p>
            <Link
              href="/account/orders"
              className="mt-6 block w-full rounded-lg bg-[#1C1C1C] px-4 py-2.5 text-center text-sm font-medium text-[#FAF9F6] transition-opacity hover:opacity-90"
            >
              View My Orders
            </Link>
          </div>
        ) : sentTo ? (
          <div className="text-center">
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#1C1C1C]">
              Check your email
            </h1>
            <p className="mt-2 wrap-break-word text-sm text-[#6B6A66]">
              We sent a sign-in link to{" "}
              <strong className="font-medium text-[#1C1C1C]">{sentTo}</strong>.
              Open it on this device. Check spam if you don&apos;t see it.
            </p>
            <button
              type="button"
              onClick={() => setSentTo(null)}
              className="mt-6 text-sm font-medium text-[#1C1C1C] underline underline-offset-4"
            >
              Use a different email
            </button>
          </div>
        ) : (
          <div>
            <h1 className="text-center font-serif text-2xl font-semibold tracking-tight text-[#1C1C1C] sm:text-3xl">
              Log in or create account
            </h1>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-1.5 block text-sm font-medium text-[#1C1C1C]"
                >
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="amaka@example.com"
                  className="w-full rounded-lg border border-[#E8E5DF] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#1C1C1C] placeholder:text-[#8E8D88] focus:border-[#1C1C1C] focus:outline-none"
                />
                {error && (
                  <p role="alert" className="mt-1.5 text-xs text-[#8F3526]">
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSending || isGoogleLoading}
                className="w-full rounded-lg bg-[#1C1C1C] px-4 py-2.5 text-sm font-medium text-[#FAF9F6] transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {isSending ? "Sending..." : "Sign in"}
              </button>
            </form>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#E8E5DF]" />
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#8E8D88]">
                Or with
              </span>
              <div className="h-px flex-1 bg-[#E8E5DF]" />
            </div>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isSending || isGoogleLoading}
              className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-[#E8E5DF] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#1C1C1C] transition-colors hover:bg-[#EFECE6]/60 disabled:opacity-50"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                />
              </svg>
              {isGoogleLoading ? "Redirecting..." : "Sign in with Google"}
            </button>

            <p className="mt-5 text-center text-xs text-[#6B6A66]">
              By signing in, you agree to our{" "}
              <Link
                href="/terms"
                className="underline underline-offset-4 hover:text-[#1C1C1C]"
              >
                terms of service
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="underline underline-offset-4 hover:text-[#1C1C1C]"
              >
                privacy policy
              </Link>
              .
            </p>
          </div>
        )}
      </div>
    </main>
  );
};

export default LoginPage;