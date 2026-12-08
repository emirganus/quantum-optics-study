"use client";

import { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  Layers,
  Lightbulb,
  ListChecks,
  PenTool,
} from "lucide-react";
import type { ChapterData } from "@/types/study";
import { useStudyProgress } from "@/lib/storage";
import { MathBlock, MathInline, RichMathText } from "./Math";
import { SourceBadge } from "./SourceBadge";
import { DerivationStepper } from "./DerivationStepper";
import { FlashcardDeck } from "./FlashcardDeck";
import { QuizRunner } from "./QuizRunner";
import { ProblemSet } from "./ProblemSet";
import { Chapter1Labs } from "./sims/Chapter1Labs";
import { Chapter2Labs } from "./sims/Chapter2Labs";
import { Chapter3Labs } from "./sims/Chapter3Labs";
import { Chapter4Labs } from "./sims/Chapter4Labs";
import { Chapter5Labs, Chapter6Labs } from "./sims/Chapter5And6Labs";
import { Chapter8Labs, Chapter10Labs } from "./sims/Chapter8And10Labs";

type TabId = "summary" | "derivations" | "labs" | "flashcards" | "quiz" | "problems";

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "summary", label: "Summary & Equations", icon: BookOpen },
  { id: "derivations", label: "Derivations", icon: ListChecks },
  { id: "labs", label: "Interactive Labs", icon: FlaskConical },
  { id: "flashcards", label: "Flashcards", icon: Layers },
  { id: "quiz", label: "Quiz", icon: HelpCircle },
  { id: "problems", label: "Problems", icon: PenTool },
];

export function ChapterView({ chapter }: { chapter: ChapterData }) {
  const [activeTab, setActiveTab] = useState<TabId>("summary");
  const {
    progress,
    toggleSection,
    rateFlashcard,
    answerQuiz,
    resetQuiz,
    toggleProblemSolved,
  } = useStudyProgress();

  return (
    <div className="space-y-6">
      {/* Chapter Header */}
      <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
            {chapter.meta.syllabusUnit}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-medium text-slate-600">
            S&amp;Z Ch. {chapter.meta.number} ({chapter.meta.pages}) · Cross-referenced with G&amp;K &amp; Meystre
          </span>
        </div>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          Chapter {chapter.meta.number}: {chapter.meta.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          <RichMathText text={chapter.overview} />
        </p>

        {/* Tabs */}
        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
          {TABS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200/70"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Tab Content */}
      {activeTab === "summary" && (
        <div className="space-y-6">
          {/* Textbook Notation Convention Box */}
          <section className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5">
            <h2 className="text-sm font-bold text-indigo-950">
              Notation &amp; Textbook Conventions (Primary: Scully &amp; Zubairy, with G&amp;K / Meystre notes)
            </h2>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {chapter.notationNotes.map((note, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-xl bg-white p-3 text-xs shadow-xs"
                >
                  <div className="shrink-0 rounded-lg bg-indigo-50 px-2.5 py-1 text-sm text-indigo-900">
                    <MathInline tex={note.symbol} />
                  </div>
                  <div className="leading-relaxed text-slate-700">
                    <RichMathText text={note.meaning} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {chapter.summarySections.map((sec) => {
            const read = !!progress.completedSections[sec.id];
            return (
              <article
                key={sec.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h2 className="text-lg font-semibold text-slate-900">{sec.title}</h2>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <SourceBadge citation={sec.citation} />
                    {sec.alsoIn?.map((c, i) => (
                      <SourceBadge key={i} citation={c} />
                    ))}
                    <button
                      type="button"
                      onClick={() => toggleSection(sec.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                        read
                          ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {read ? "Completed" : "Mark Read"}
                    </button>
                  </div>
                </div>

                <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700">
                  <p>
                    <RichMathText text={sec.body} />
                  </p>
                  {sec.deepDive?.map((para, pIdx) => (
                    <p key={pIdx}>
                      <RichMathText text={para} />
                    </p>
                  ))}
                </div>

                {sec.keyTakeaways && sec.keyTakeaways.length > 0 && (
                  <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-emerald-900">
                      <Lightbulb className="h-3.5 w-3.5 text-emerald-600" />
                      Key Intuition &amp; Midterm Takeaways
                    </div>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-emerald-950">
                      {sec.keyTakeaways.map((tip, tIdx) => (
                        <li key={tIdx}>
                          <RichMathText text={tip} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-5 space-y-4">
                  {sec.equations.map((eq) => (
                    <div
                      key={eq.id}
                      className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900">{eq.title}</span>
                        <div className="flex flex-wrap gap-1.5">
                          <SourceBadge citation={eq.citation} />
                          {eq.alsoIn?.map((c, i) => (
                            <SourceBadge key={i} citation={c} />
                          ))}
                        </div>
                      </div>
                      <div className="mt-2.5 rounded-lg border border-slate-200/60 bg-white px-4 py-2.5 shadow-xs">
                        <MathBlock tex={eq.tex} />
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                        <RichMathText text={eq.explanation} />
                      </p>
                      {eq.symbolBreakdown && eq.symbolBreakdown.length > 0 && (
                        <ul className="mt-2.5 space-y-1 border-t border-slate-200/70 pt-2.5 text-xs text-slate-600">
                          {eq.symbolBreakdown.map((item, sIdx) => (
                            <li key={sIdx} className="leading-relaxed">
                              • <RichMathText text={item} />
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {activeTab === "derivations" && (
        <DerivationStepper derivations={chapter.derivations} />
      )}

      {activeTab === "labs" && (
        <>
          {chapter.meta.slug === "ch01" && <Chapter1Labs />}
          {chapter.meta.slug === "ch02" && <Chapter2Labs />}
          {chapter.meta.slug === "ch03" && <Chapter3Labs />}
          {chapter.meta.slug === "ch04" && <Chapter4Labs />}
          {chapter.meta.slug === "ch05" && <Chapter5Labs />}
          {chapter.meta.slug === "ch06" && <Chapter6Labs />}
          {chapter.meta.slug === "ch08" && <Chapter8Labs />}
          {chapter.meta.slug === "ch10" && <Chapter10Labs />}
        </>
      )}

      {activeTab === "flashcards" && (
        <FlashcardDeck
          cards={chapter.flashcards}
          ratings={progress.flashcardRatings}
          onRate={rateFlashcard}
        />
      )}

      {activeTab === "quiz" && (
        <QuizRunner
          questions={chapter.quiz}
          answers={progress.quizAnswers}
          onAnswer={answerQuiz}
          onReset={resetQuiz}
        />
      )}

      {activeTab === "problems" && (
        <ProblemSet
          problems={chapter.problems}
          solvedMap={progress.solvedProblems}
          onToggleSolved={toggleProblemSolved}
        />
      )}
    </div>
  );
}
