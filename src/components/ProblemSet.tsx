"use client";

import { useState } from "react";
import { CheckCircle2, Eye, Lightbulb } from "lucide-react";
import type { PracticeProblem } from "@/types/study";
import { MathBlock, RichMathText } from "./Math";
import { SourceBadge } from "./SourceBadge";

interface ProblemSetProps {
  problems: PracticeProblem[];
  solvedMap: Record<string, boolean>;
  onToggleSolved: (problemId: string) => void;
}

export function ProblemSet({
  problems,
  solvedMap,
  onToggleSolved,
}: ProblemSetProps) {
  const [hintCounts, setHintCounts] = useState<Record<string, number>>({});
  const [shownSolutions, setShownSolutions] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-6">
      {problems.map((prob, idx) => {
        const revealedHints = hintCounts[prob.id] ?? 0;
        const showSol = !!shownSolutions[prob.id];
        const solved = !!solvedMap[prob.id];

        return (
          <article
            key={prob.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                    Problem {idx + 1}
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                      prob.difficulty === "Core"
                        ? "bg-emerald-50 text-emerald-700"
                        : prob.difficulty === "Midterm"
                          ? "bg-indigo-50 text-indigo-700"
                          : "bg-purple-50 text-purple-700"
                    }`}
                  >
                    {prob.difficulty}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">
                  {prob.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <SourceBadge citation={prob.citation} />
                <button
                  type="button"
                  onClick={() => onToggleSolved(prob.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                    solved
                      ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {solved ? "Solved" : "Mark Solved"}
                </button>
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-800">
              <RichMathText text={prob.statement} />
            </p>

            {/* Progressive Hints */}
            {revealedHints > 0 && (
              <div className="mt-4 space-y-2">
                {prob.hints.slice(0, revealedHints).map((hint, hIdx) => (
                  <div
                    key={hIdx}
                    className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-sm text-amber-950"
                  >
                    <span className="font-semibold">Hint {hIdx + 1}: </span>
                    <RichMathText text={hint} />
                  </div>
                ))}
              </div>
            )}

            {/* Controls */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {revealedHints < prob.hints.length && (
                <button
                  type="button"
                  onClick={() =>
                    setHintCounts((prev) => ({
                      ...prev,
                      [prob.id]: revealedHints + 1,
                    }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  Reveal Hint {revealedHints + 1} / {prob.hints.length}
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  setShownSolutions((prev) => ({
                    ...prev,
                    [prob.id]: !showSol,
                  }))
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Eye className="h-3.5 w-3.5" />
                {showSol ? "Hide Solution" : "Show Full Solution"}
              </button>
            </div>

            {/* Full Solution */}
            {showSol && (
              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50/40 p-4">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-indigo-800">
                  Full Solution
                </h4>
                <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm text-slate-800">
                  {prob.solutionSteps.map((s, sIdx) => (
                    <li key={sIdx} className="leading-relaxed">
                      <RichMathText text={s} />
                    </li>
                  ))}
                </ol>
                <div className="mt-3 rounded-lg bg-white px-4 py-2 shadow-xs">
                  <MathBlock tex={prob.finalAnswerTex} />
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
