import Link from "next/link";

export function QuizBanner() {
  return (
    <section className="bg-[#EFECE6] px-6 py-16 text-center">
      <div
        className="mb-8 flex items-center justify-center gap-1.5"
        aria-hidden="true"
      >
        {["0s", "-2.4s", "-1.2s"].map((delay) => (
          <span
            key={delay}
            className="animate-dot-cycle h-1 rounded-full"
            style={{ animationDelay: delay }}
          />
        ))}
      </div>

      <h2 className="font-serif text-3xl text-[#1C1C1C]">
        Not sure what your skin needs?
      </h2>
      <p className="mx-auto mt-3 max-w-md text-sm text-[#6B6A66]">
        Answer 4 quick questions and get a simple routine.
      </p>
      <Link
        href="/quiz"
        className="mt-6 inline-block rounded-full bg-[#1C1C1C] px-5 py-2.5 text-sm font-medium text-[#FAF9F6] transition hover:opacity-90"
      >
        Take the skin quiz
      </Link>
    </section>
  );
}
