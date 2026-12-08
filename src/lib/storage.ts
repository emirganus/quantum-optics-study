"use client";

import { useCallback, useEffect, useState } from "react";

export type FlashcardRating = "again" | "good" | "easy";

export interface StudyProgress {
  completedSections: Record<string, boolean>;
  flashcardRatings: Record<string, FlashcardRating>;
  quizAnswers: Record<string, number>;
  solvedProblems: Record<string, boolean>;
}

const STORAGE_KEY = "qo-study-progress-v1";

const EMPTY_PROGRESS: StudyProgress = {
  completedSections: {},
  flashcardRatings: {},
  quizAnswers: {},
  solvedProblems: {},
};

export function loadProgress(): StudyProgress {
  if (typeof window === "undefined") return EMPTY_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      completedSections: parsed.completedSections ?? {},
      flashcardRatings: parsed.flashcardRatings ?? {},
      quizAnswers: parsed.quizAnswers ?? {},
      solvedProblems: parsed.solvedProblems ?? {},
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

export function saveProgress(progress: StudyProgress): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function useStudyProgress() {
  const [progress, setProgress] = useState<StudyProgress>(EMPTY_PROGRESS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setHydrated(true);
  }, []);

  const update = useCallback((updater: (prev: StudyProgress) => StudyProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      saveProgress(next);
      return next;
    });
  }, []);

  const toggleSection = useCallback(
    (sectionId: string) => {
      update((prev) => ({
        ...prev,
        completedSections: {
          ...prev.completedSections,
          [sectionId]: !prev.completedSections[sectionId],
        },
      }));
    },
    [update]
  );

  const rateFlashcard = useCallback(
    (cardId: string, rating: FlashcardRating) => {
      update((prev) => ({
        ...prev,
        flashcardRatings: {
          ...prev.flashcardRatings,
          [cardId]: rating,
        },
      }));
    },
    [update]
  );

  const answerQuiz = useCallback(
    (questionId: string, optionIndex: number) => {
      update((prev) => ({
        ...prev,
        quizAnswers: {
          ...prev.quizAnswers,
          [questionId]: optionIndex,
        },
      }));
    },
    [update]
  );

  const resetQuiz = useCallback(
    (questionIds: string[]) => {
      update((prev) => {
        const nextAnswers = { ...prev.quizAnswers };
        for (const id of questionIds) {
          delete nextAnswers[id];
        }
        return { ...prev, quizAnswers: nextAnswers };
      });
    },
    [update]
  );

  const toggleProblemSolved = useCallback(
    (problemId: string) => {
      update((prev) => ({
        ...prev,
        solvedProblems: {
          ...prev.solvedProblems,
          [problemId]: !prev.solvedProblems[problemId],
        },
      }));
    },
    [update]
  );

  const resetAll = useCallback(() => {
    saveProgress(EMPTY_PROGRESS);
    setProgress(EMPTY_PROGRESS);
  }, []);

  return {
    progress,
    hydrated,
    toggleSection,
    rateFlashcard,
    answerQuiz,
    resetQuiz,
    toggleProblemSolved,
    resetAll,
  };
}
