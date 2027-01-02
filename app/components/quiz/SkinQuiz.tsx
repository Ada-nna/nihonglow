"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { checkEmail, toWhatsApp } from "@/lib/validation";
import { Answers, FocusTrack, QUESTIONS, buildRoutine } from "@/lib/quiz";

const EMPTY: Answers = {
  skinType: "",
  goalFocus: "",
  concerns: [],
  sensitivity: "",
  budget: "",
};

const input =
  "w-full rounded-2xl border border-[#E8E5DF] bg-[#FAF9F6] px-4 py-3 text-sm text-[#1C1C1C] outline-none transition focus:border-[#3D6B4F] focus:bg-white";
const button =
  "rounded-full bg-[#3D6B4F] px-6 py-3 text-sm font-medium text-[#FAF9F6] transition hover:opacity-95 disabled:opacity-40";

const KEYS = ["A", "B", "C", "D", "E", "F"];

export function SkinQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [form, setForm] = useState({
    name: "",
    email: "",
    whatsapp: "",
    consent: false,
  });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);

  const question = QUESTIONS[step];
  const progressPct = Math.round(
    ((Math.min(step, QUESTIONS.length) + 1) / (QUESTIONS.length + 1)) * 100,
  );

  function choose(label: string) {
    setError(null);

    if (!question.multi) {
      const value =
        question.key === "goalFocus"
          ? label.startsWith("Brightening")
            ? "brightening"
            : "hydrating"
          : label;
      const updated = { ...answers, [question.key]: value } as Answers;
      setAnswers(updated);
      setStep(step + 1);

      if (step === QUESTIONS.length - 1) {
        supabase
          .from("quiz_responses")
          .insert({
            skin_type: updated.skinType,
            goal_focus: updated.goalFocus,
            concerns: updated.concerns,
            sensitivity: updated.sensitivity,
            budget: updated.budget,
          })
          .then(({ error }) => error && console.error(error.message));
      }
      return;
    }

    const max = question.maxSelect ?? 2;
    const picked = answers.concerns;
    if (picked.includes(label)) {
      setAnswers({ ...answers, concerns: picked.filter((c) => c !== label) });
      return;
    }
    if (picked.length >= max) {
      setError(`Pick up to ${max} focus areas, unselect one to swap.`);
      return;
    }
    setAnswers({ ...answers, concerns: [...picked, label] });
  }

  async function join(e: React.FormEvent) {
    e.preventDefault();
    if (saving) return;

    const email = form.email.trim().toLowerCase();
    const emailError = checkEmail(email);
    if (emailError) return setError(emailError);

    const whatsapp = form.whatsapp.trim() ? toWhatsApp(form.whatsapp) : null;
    if (form.whatsapp.trim() && !whatsapp)
      return setError("Enter a Nigerian WhatsApp number, e.g. 0803 123 4567.");

    setSaving(true);
    setError(null);
    const { error: insertError } = await supabase.from("waitlist").insert({
      name: form.name.trim(),
      email,
      whatsapp,
      skin_type: answers.skinType,
      goal_focus: answers.goalFocus,
      concerns: answers.concerns,
      sensitivity: answers.sensitivity,
      budget: answers.budget,
      consent: form.consent,
    });
    setSaving(false);

    if (insertError && insertError.code !== "23505") {
      return setError("We could not save that. Please try again.");
    }
    setDone(true);
  }

  if (question) {
    const selectedCount = answers.concerns.length;
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#E8E5DF] bg-white p-6 sm:p-8">
        <div className="mb-6 space-y-3">
          <div className="flex items-center justify-between text-xs text-[#6B6A66]">
            <span>
              Step {step + 1} of {QUESTIONS.length}
            </span>
            {question.multi ? (
              <span className="rounded-full bg-[#EFECE6] px-3 py-1 font-medium text-[#1C1C1C]">
                {selectedCount} of {question.maxSelect ?? 2} selected
              </span>
            ) : (
              <span>Batch #01 intake</span>
            )}
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EFECE6]">
            <div
              className="h-full rounded-full bg-[#3D6B4F] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="font-serif text-2xl text-[#1C1C1C] sm:text-3xl">
            {question.title}
          </h2>
          {question.subtitle && (
            <p className="text-sm text-[#6B6A66]">{question.subtitle}</p>
          )}
        </div>

        <div className="mt-6 grid gap-3">
          {question.options.map((opt, idx) => {
            const isSelected = question.multi
              ? answers.concerns.includes(opt.label)
              : question.key === "goalFocus"
                ? answers.goalFocus ===
                  (opt.label.startsWith("Brightening")
                    ? "brightening"
                    : "hydrating")
                : answers[question.key] === opt.label;

            return (
              <button
                key={opt.label}
                type="button"
                aria-pressed={isSelected}
                onClick={() => choose(opt.label)}
                className={`flex items-start justify-between gap-4 rounded-2xl border p-4 text-left transition ${
                  isSelected
                    ? "border-[#3D6B4F] bg-[#EFECE6]/70"
                    : "border-[#E8E5DF] bg-[#FAF9F6]/60 hover:border-[#3D6B4F]/50 hover:bg-white"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-[11px] font-medium ${
                      isSelected
                        ? "border-[#3D6B4F] bg-[#3D6B4F] text-white"
                        : "border-[#D5D0C7] bg-white text-[#6B6A66]"
                    }`}
                  >
                    {isSelected ? "✓" : ""}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-[#1C1C1C]">
                      {opt.label}
                    </p>
                    {opt.hint && (
                      <p className="mt-0.5 text-xs text-[#6B6A66]">
                        {opt.hint}
                      </p>
                    )}
                  </div>
                </div>
                <span className="hidden rounded border border-[#E8E5DF] bg-white px-2 py-0.5 text-[11px] text-[#6B6A66] sm:inline">
                  {KEYS[idx] ?? ""}
                </span>
              </button>
            );
          })}
        </div>

        {error && (
          <p role="alert" className="mt-4 text-xs text-[#8F3526]">
            {error}
          </p>
        )}

        <div className="mt-6 flex items-center justify-between border-t border-[#EFECE6] pt-4">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => {
              setError(null);
              setStep((s) => s - 1);
            }}
            className="text-sm text-[#6B6A66] hover:text-[#1C1C1C] disabled:invisible"
          >
            Back
          </button>
          {question.multi && (
            <button
              type="button"
              disabled={selectedCount === 0}
              onClick={() => {
                setError(null);
                setStep((s) => s + 1);
              }}
              className={button}
            >
              Continue
            </button>
          )}
        </div>
      </div>
    );
  }

  const routine = buildRoutine(answers);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="space-y-4 rounded-3xl border border-[#E8E5DF] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs uppercase tracking-wider text-[#6B6A66]">
              Batch #01 preview
            </p>
            <h2 className="font-serif text-2xl text-[#1C1C1C]">
              Your suggested routine
            </h2>
          </div>
          <span className="rounded-full bg-[#EFECE6] px-3 py-1 text-xs text-[#1C1C1C]">
            {routine.headline}
          </span>
        </div>

        <div className="grid gap-3">
          {routine.steps.map((s) => (
            <div
              key={s.step}
              className="rounded-2xl border border-[#E8E5DF] bg-[#FAF9F6] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-[#6B6A66]">{s.step}</p>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] text-[#3D6B4F] border border-[#E8E5DF]">
                  {s.tag}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-[#1C1C1C]">
                {s.pick}
              </p>
              <p className="mt-1 text-xs text-[#6B6A66]">{s.note}</p>
            </div>
          ))}
        </div>

        {routine.extras.length > 0 && (
          <ul className="list-disc space-y-1 pl-5 text-xs text-[#1C1C1C]">
            {routine.extras.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        )}

        <p className="text-xs text-[#6B6A66]">
          General skincare guidance, not medical advice. Patch test new
          products. For painful acne, rashes, or a skin condition, see a
          professional.
        </p>

        <button
          type="button"
          onClick={() => {
            setStep(0);
            setAnswers(EMPTY);
            setError(null);
            setDone(false);
          }}
          className="text-sm text-[#1C1C1C] underline"
        >
          Retake the quiz
        </button>
      </div>

      {done ? (
        <p
          role="status"
          className="rounded-2xl border border-[#3D6B4F]/30 bg-[#EFECE6] p-5 text-sm text-[#1C1C1C]"
        >
          You&apos;re on the Batch #01 waitlist. We&apos;ll reach out with
          non-binding availability and pricing once shipping is locked.
        </p>
      ) : (
        <form
          onSubmit={join}
          className="space-y-3 rounded-3xl border border-[#E8E5DF] bg-white p-6 sm:p-8"
        >
          <h3 className="font-serif text-xl text-[#1C1C1C]">
            Save my routine &amp; join the waitlist
          </h3>
          <p className="text-xs text-[#6B6A66]">
            Non-binding interest intake; no payment is collected today.
          </p>
          <input
            required
            aria-label="Name"
            placeholder="Your name"
            className={input}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            required
            type="email"
            aria-label="Email"
            placeholder="Email"
            className={input}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="tel"
            aria-label="WhatsApp number (optional)"
            placeholder="WhatsApp (optional) 0803 123 4567"
            className={input}
            value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
          />
          <label className="flex items-start gap-2 text-xs text-[#6B6A66]">
            <input
              required
              type="checkbox"
              className="mt-0.5"
              checked={form.consent}
              onChange={(e) => setForm({ ...form, consent: e.target.checked })}
            />
            <span>
              I agree to my details and quiz answers being saved for Batch #01
              availability updates, per the Privacy Policy.
            </span>
          </label>
          {error && (
            <p role="alert" className="text-xs text-[#8F3526]">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={saving}
            className={`rounded-lg bg-[#1C1C1C] px-4 py-2.5 text-sm font-medium text-[#FAF9F6] transition hover:opacity-90 disabled:opacity-40`}
          >
            {saving ? "Saving..." : "Join the waitlist"}
          </button>
        </form>
      )}
    </div>
  );
}
