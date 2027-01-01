import { SkinQuiz } from "../components/quiz/SkinQuiz";

export const metadata = {
  title: "Find your routine",
  alternates: { canonical: "/quiz" },
};

export default function QuizPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] px-6 py-16">
      <h1 className="mb-10 text-center font-serif text-4xl text-[#1C1C1C]">
        Find your routine
      </h1>
      <SkinQuiz />
    </main>
  );
}
