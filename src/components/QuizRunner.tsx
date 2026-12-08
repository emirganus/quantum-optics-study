"use client";

import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import type { QuizQuestion } from "@/types/study";
import { RichMathText } from "./Math";
import { SourceBadge } from "./SourceBadge";

interface QuizRunnerProps {
  questions: QuizQuestion[];
  answers: Record<string, number>;
  onAnswer: (questionId: string, optionIndex: number) => void;
  onReset: (questionIds: string[]) => void;
}

export function QuizRunner({
  questions,
  answers,
  onAnswer,
  onReset,
}: QuizRunnerProps) {
  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
        <div className="text-sm text-slate-700">
          Score:{" "}
          <strong className="text-slate-900">
            {correctCount} / {questions.length}
          </strong>{" "}
          <span className="text-slate-500">({answeredCount} answered)</span>
        </div>
        {answeredCount > 0 && (
          <button
            type="button"
            onClick={() => onReset(questions.map((q) => q.id))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Quiz
          </button>
        )}
      </div>

      {questions.map((q, qIdx) => {
        const chosen = answers[q.id];
        const isAnswered = chosen !== undefined;
        const isCorrect = chosen === q.correctIndex;

        return (
          <div
            key={q.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="text-base font-semibold text-slate-900">
                Q{qIdx + 1}. <RichMathText text={q.prompt} />
              </h3>
              <SourceBadge citation={q.citation} />
            </div>

            <div className="mt-4 space-y-2.5">
              {q.options.map((opt, oIdx) => {
                const selected = chosen === oIdx;
                const rightOption = oIdx === q.correctIndex;

                let style =
                  "border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40";
                if (isAnswered) {
                  if (rightOption) {
                    style = "border-emerald-400 bg-emerald-50 text-emerald-950";
                  } else if (selected) {
                    style = "border-rose-400 bg-rose-50 text-rose-950";
                  } else {
                    style = "border-slate-200 bg-slate-50/60 text-slate-500";
                  }
                }

                return (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() => onAnswer(q.id, oIdx)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${style}`}
                  >
                    <span>
                      <span className="mr-2 font-semibold">
                        {String.fromCharCode(65 + oIdx)}.
                      </span>
                      <RichMathText text={opt} />
                    </span>
                    {isAnswered && rightOption && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    )}
                    {isAnswered && selected && !rightOption && (
                      <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                    )}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div
                className={`mt-4 rounded-xl border p-4 text-sm leading-relaxed ${
                  isCorrect
                    ? "border-emerald-200 bg-emerald-50/60 text-emerald-950"
                    : "border-amber-200 bg-amber-50/70 text-amber-950"
                }`}
              >
                <p className="font-semibold">
                  {isCorrect ? "Correct!" : "Not quite — here is why:"}
                </p>
                <p className="mt-1">
                  <RichMathText text={q.explanation} />
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
