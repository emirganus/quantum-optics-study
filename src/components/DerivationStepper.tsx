"use client";

import { useState } from "react";
import { ChevronRight, Eye, RotateCcw, Sigma } from "lucide-react";
import type { Derivation } from "@/types/study";
import { MathBlock, RichMathText } from "./Math";
import { SourceBadge } from "./SourceBadge";

export function DerivationStepper({ derivations }: { derivations: Derivation[] }) {
  const [revealedCounts, setRevealedCounts] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    for (const d of derivations) {
      initial[d.id] = 1;
    }
    return initial;
  });

  const revealNext = (id: string, max: number) => {
    setRevealedCounts((prev) => ({
      ...prev,
      [id]: Math.min(max, (prev[id] ?? 1) + 1),
    }));
  };

  const revealAll = (id: string, max: number) => {
    setRevealedCounts((prev) => ({ ...prev, [id]: max }));
  };

  const reset = (id: string) => {
    setRevealedCounts((prev) => ({ ...prev, [id]: 1 }));
  };

  return (
    <div className="space-y-6">
      {derivations.map((deriv) => {
        const count = revealedCounts[deriv.id] ?? 1;
        const total = deriv.steps.length;
        const done = count >= total;

        return (
          <section
            key={deriv.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{deriv.title}</h3>
                <p className="mt-1 text-sm text-slate-600">
                  <RichMathText text={deriv.subtitle} />
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <SourceBadge citation={deriv.citation} />
                {deriv.alsoIn?.map((c, i) => (
                  <SourceBadge key={i} citation={c} />
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-3.5">
              {deriv.steps.slice(0, count).map((step, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-4 transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
                      Step {idx + 1} of {total} · {step.title}
                    </span>
                    {step.citation && <SourceBadge citation={step.citation} />}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    <RichMathText text={step.explanation} />
                  </p>
                  <div className="mt-2.5 rounded-lg border border-slate-200/70 bg-white px-4 py-2.5 text-slate-900 shadow-xs">
                    <MathBlock tex={step.tex} />
                  </div>
                  {step.mathNote && (
                    <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-indigo-100 bg-indigo-50/60 px-3 py-2 text-xs leading-relaxed text-indigo-950">
                      <Sigma className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-600" />
                      <div>
                        <span className="font-semibold">Explicit algebra / identity: </span>
                        <RichMathText text={step.mathNote} />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-medium text-slate-500">
                Showing {count} of {total} steps
              </div>
              <div className="flex items-center gap-2">
                {!done && (
                  <>
                    <button
                      type="button"
                      onClick={() => revealNext(deriv.id, total)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                    >
                      Reveal Next Step
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => revealAll(deriv.id, total)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      <Eye className="h-4 w-4" />
                      Reveal All
                    </button>
                  </>
                )}
                {count > 1 && (
                  <button
                    type="button"
                    onClick={() => reset(deriv.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset
                  </button>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
