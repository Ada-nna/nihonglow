"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { checkEmail } from "@/lib/validation";

const DISMISS_KEY = "dewferry_waitlist_dismissed_at";
const JOINED_KEY = "dewferry_waitlist_joined";
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export function WaitlistPrompt() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (localStorage.getItem(JOINED_KEY) === "true") return;

    const dismissedAt = Number(localStorage.getItem(DISMISS_KEY) || 0);
    if (dismissedAt && Date.now() - dismissedAt < SEVEN_DAYS_MS) return;

    let triggered = false;
    const show = () => {
      if (triggered) return;
      triggered = true;
      setVisible(true);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };

    const onScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 0 && window.scrollY / scrollable >= 0.5) {
        show();
      }
    };

    const timer = window.setTimeout(show, 15000);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  function dismiss() {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setVisible(false);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (saving) return;

    const cleanEmail = email.trim().toLowerCase();
    const emailError = checkEmail(cleanEmail);
    if (emailError) return setError(emailError);

    setSaving(true);
    setError(null);

    const { error: insertError } = await supabase.from("waitlist").insert({
      name: "Waitlist subscriber",
      email: cleanEmail,
      consent,
    });

    setSaving(false);

    // 23505 = email already exists
    if (insertError && insertError.code !== "23505") {
      return setError("Could not save that. Please try again.");
    }

    localStorage.setItem(JOINED_KEY, "true");
    setDone(true);
  }

  if (!visible) return null;

  return (
    <aside
      aria-label="Join the Batch #01 waitlist"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-sm rounded-2xl border border-[#E8E5DF] bg-[#EFECE6] p-5 shadow-lg sm:left-auto sm:right-6 sm:mx-0"
    >
      <button
        type="button"
        onClick={dismiss}
        aria-label="Close"
        className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-sm text-[#6B6A66] transition hover:bg-[#E8E5DF] hover:text-[#1C1C1C]"
      >
        ✕
      </button>

      {done ? (
        <div className="space-y-2 pr-6">
          <p className="font-serif text-lg text-[#1C1C1C]">
            You&apos;re on the list.
          </p>
          <p className="text-xs text-[#6B6A66]">
            We&apos;ll email you when Batch #01 opens.
          </p>
          <Link
            href="/quiz"
            onClick={() => setVisible(false)}
            className="inline-block pt-1 text-xs font-medium text-[#1C1C1C] underline"
          >
            Want a routine? Take the skin quiz
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="pr-8">
            <p className="font-serif text-lg text-[#1C1C1C]">
              Be first to shop Batch #01
            </p>
            <p className="mt-1 text-xs text-[#6B6A66]">
              J- &amp; K-beauty, sourced for you in Japan.
            </p>
          </div>

          <form onSubmit={submit} className="space-y-2.5">
            <input
              required
              type="email"
              aria-label="Email address"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] outline-none focus:border-[#1C1C1C]"
            />

            <label className="flex items-start gap-2 text-[11px] leading-snug text-[#6B6A66]">
              <input
                required
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5"
              />
              <span>I agree to receive Batch #01 launch updates.</span>
            </label>

            {error && (
              <p role="alert" className="text-xs text-[#8F3526]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-lg bg-[#1C1C1C] px-4 py-2.5 text-sm font-medium text-[#FAF9F6] transition hover:opacity-90 disabled:opacity-40"
            >
              {saving ? "Saving..." : "Join the waitlist"}
            </button>
          </form>

          <Link
            href="/quiz"
            onClick={() => setVisible(false)}
            className="block text-center text-xs text-[#6B6A66] underline hover:text-[#1C1C1C]"
          >
            Take the skin quiz
          </Link>
        </div>
      )}
    </aside>
  );
}
