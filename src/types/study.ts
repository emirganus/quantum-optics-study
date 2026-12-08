export type TextbookKey = "SZ" | "GK" | "Meystre";

export interface Citation {
  book?: TextbookKey; // Defaults to "SZ" (Scully & Zubairy)
  chapter: number;
  section?: string;
  page?: string;
  equation?: string;
  isSupplemental?: boolean;
  note?: string;
}

export interface KeyEquation {
  id: string;
  title: string;
  tex: string;
  explanation: string; // Detailed physical meaning & intuition (supports $...$)
  symbolBreakdown?: string[]; // Bullet list defining symbols/units/limits (supports $...$)
  citation: Citation;
  alsoIn?: Citation[];
}

export interface SummarySection {
  id: string;
  title: string;
  body: string; // Primary explanation (supports $...$)
  deepDive?: string[]; // Additional detailed paragraphs to build full understanding
  keyTakeaways?: string[]; // Exam-focused intuition & pitfall checks
  equations: KeyEquation[];
  citation: Citation;
  alsoIn?: Citation[];
}

export interface DerivationStep {
  title: string;
  explanation: string; // Explicit reasoning for this step (supports $...$)
  mathNote?: string; // Explicit algebra/calculus identity used so no step is skipped
  tex: string;
  citation?: Citation;
}

export interface Derivation {
  id: string;
  title: string;
  subtitle: string;
  citation: Citation;
  alsoIn?: Citation[];
  steps: DerivationStep[];
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  citation: Citation;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  citation: Citation;
}

export interface PracticeProblem {
  id: string;
  title: string;
  difficulty: "Core" | "Midterm" | "Challenge";
  statement: string;
  hints: string[];
  solutionSteps: string[];
  finalAnswerTex: string;
  citation: Citation;
}

export interface ChapterMeta {
  number: number;
  slug: string;
  title: string;
  pages: string;
  syllabusUnit: string;
  topics: string[];
  ready: boolean;
}

export interface ChapterData {
  meta: ChapterMeta;
  overview: string;
  notationNotes: { symbol: string; meaning: string; citation: Citation }[];
  summarySections: SummarySection[];
  derivations: Derivation[];
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
  problems: PracticeProblem[];
}
