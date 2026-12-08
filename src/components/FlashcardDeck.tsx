"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCw } from "lucide-react";
import type { Flashcard } from "@/types/study";
import type { FlashcardRating } from "@/lib/storage";
import { RichMathText } from "./Math";
import { SourceBadge } from "./SourceBadge";

interface FlashcardDeckProps {
  cards: Flashcard[];
  ratings: Record<string, FlashcardRating>;
  onRate: (cardId: string, rating: FlashcardRating) => void;
}

export function FlashcardDeck({ cards, ratings, onRate }: FlashcardDeckProps) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = cards[index];
  if (!card) return null;

  const currentRating = ratings[card.id];
  const masteredCount = cards.filter((c) => ratings[c.id] === "easy").length;

  const goTo = (nextIndex: number) => {
    setIndex((nextIndex + cards.length) % cards.length);
    setFlipped(false);
  };

  const handleRate = (rating: FlashcardRating) => {
    onRate(card.id, rating);
    if (index < cards.length - 1) {
      goTo(index + 1);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
        <span>
          Card <strong className="text-slate-900">{index + 1}</strong> of {cards.length}
        </span>
        <span>
          Mastered: <strong className="text-emerald-700">{masteredCount}/{cards.length}</strong>
        </span>
      </div>

      <div
        role="button"
        tabIndex={0}
        onClick={() => setFlipped((f) => !f)}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            setFlipped((f) => !f);
          }
        }}
        className="flex min-h-[260px] cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-300"
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide ${
              flipped
                ? "bg-emerald-50 text-emerald-700"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            {flipped ? "Answer" : "Prompt"}
          </span>
          <SourceBadge citation={card.citation} />
        </div>

        <div className="my-6 text-center text-base leading-relaxed text-slate-900">
          <RichMathText text={flipped ? card.back : card.front} />
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <RotateCw className="h-3.5 w-3.5" />
            Click card (or press Space) to flip
          </span>
          {currentRating && (
            <span className="capitalize">Last rating: {currentRating}</span>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <ChevronLeft className="h-4 w-4" />
            Prev
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleRate("again")}
            className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
              currentRating === "again"
                ? "border-rose-400 bg-rose-100 text-rose-800"
                : "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
            }`}
          >
            Review Again
          </button>
          <button
            type="button"
            onClick={() => handleRate("good")}
            className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
              currentRating === "good"
                ? "border-amber-400 bg-amber-100 text-amber-800"
                : "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
            }`}
          >
            Good
          </button>
          <button
            type="button"
            onClick={() => handleRate("easy")}
            className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
              currentRating === "easy"
                ? "border-emerald-400 bg-emerald-100 text-emerald-800"
                : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
            }`}
          >
            Mastered
          </button>
        </div>
      </div>
    </div>
  );
}
