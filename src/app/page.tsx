"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";
import { MIDTERM_CHAPTERS } from "@/data/syllabus";
import { ALL_CHAPTER_DATA } from "@/data/chapters";
import { useStudyProgress } from "@/lib/storage";

export default function DashboardPage() {
  const { progress, hydrated, resetAll } = useStudyProgress();

  const allSections = ALL_CHAPTER_DATA.flatMap((c) => c.summarySections);
  const allCards = ALL_CHAPTER_DATA.flatMap((c) => c.flashcards);
  const allQuestions = ALL_CHAPTER_DATA.flatMap((c) => c.quiz);
  const allProblems = ALL_CHAPTER_DATA.flatMap((c) => c.problems);

  const sectionsRead = allSections.filter((s) => progress.completedSections[s.id]).length;
  const cardsMastered = allCards.filter((c) => progress.flashcardRatings[c.id] === "easy").length;
  const quizCorrect = allQuestions.filter((q) => progress.quizAnswers[q.id] === q.correctIndex).length;
  const problemsSolved = allProblems.filter((p) => progress.solvedProblems[p.id]).length;

  return (
    <div className="space-y-8">
      <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              All 8 Midterm Chapters Ready · S&amp;Z · G&amp;K · Meystre
            </span>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Quantum Optics Midterm Study Workspace
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Complete interactive study guide aligned with your 5 midterm syllabus units and
              cross-referenced across{" "}
              <strong className="text-slate-800">Scully &amp; Zubairy</strong>,{" "}
              <strong className="text-slate-800">Gerry &amp; Knight</strong>, and{" "}
              <strong className="text-slate-800">Pierre Meystre</strong>—with explicit
              line-by-line derivations, live physics simulations, flashcards, quizzes, and
              progressive-hint problems.
            </p>
          </div>

          <Link
            href="/chapters/ch01"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700"
          >
            Open Chapter 1
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Live Overall Progress Strip */}
        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-4">
          <div className="rounded-xl bg-slate-50 p-3">
            <div className="text-xs text-slate-500">Sections Completed</div>
            <div className="mt-1 text-lg font-bold text-slate-900">
              {hydrated ? `${sectionsRead} / ${allSections.length}` : "—"}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <div className="text-xs text-slate-500">Flashcards Mastered</div>
            <div className="mt-1 text-lg font-bold text-emerald-700">
              {hydrated ? `${cardsMastered} / ${allCards.length}` : "—"}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <div className="text-xs text-slate-500">Quiz Questions Correct</div>
            <div className="mt-1 text-lg font-bold text-indigo-700">
              {hydrated ? `${quizCorrect} / ${allQuestions.length}` : "—"}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <div className="text-xs text-slate-500">Problems Solved</div>
            <div className="mt-1 text-lg font-bold text-slate-900">
              {hydrated ? `${problemsSolved} / ${allProblems.length}` : "—"}
            </div>
          </div>
        </div>
      </header>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Midterm Chapters (8)</h2>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Saved Progress
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {MIDTERM_CHAPTERS.map((ch) => (
            <Link
              key={ch.slug}
              href={`/chapters/${ch.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-400"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-indigo-600">{ch.syllabusUnit}</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="h-3 w-3" />
                    Ready
                  </span>
                </div>

                <h3 className="mt-2 text-base font-bold text-slate-900 group-hover:text-indigo-700">
                  Ch. {ch.number}: {ch.title}
                </h3>
                <div className="text-xs text-slate-500">S&amp;Z {ch.pages}</div>

                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {ch.topics.map((topic) => (
                    <li
                      key={topic}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-700"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex items-center text-xs font-semibold text-indigo-600">
                Open chapter workspace
                <ArrowRight className="ml-1 h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
