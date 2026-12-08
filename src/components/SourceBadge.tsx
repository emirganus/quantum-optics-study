import { BookOpen, Sparkles } from "lucide-react";
import type { Citation, TextbookKey } from "@/types/study";

const BOOK_STYLES: Record<
  TextbookKey,
  { label: string; fullName: string; classes: string; iconClass: string }
> = {
  SZ: {
    label: "S&Z",
    fullName: "Scully & Zubairy, Quantum Optics",
    classes: "border-indigo-200 bg-indigo-50 text-indigo-800",
    iconClass: "text-indigo-600",
  },
  GK: {
    label: "G&K",
    fullName: "Gerry & Knight, Introductory Quantum Optics",
    classes: "border-teal-200 bg-teal-50 text-teal-800",
    iconClass: "text-teal-600",
  },
  Meystre: {
    label: "Meystre",
    fullName: "Pierre Meystre, Quantum Optics: Taming the Quantum",
    classes: "border-violet-200 bg-violet-50 text-violet-800",
    iconClass: "text-violet-600",
  },
};

export function SourceBadge({ citation }: { citation: Citation }) {
  if (citation.isSupplemental) {
    return (
      <span
        className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-900"
        title={citation.note ?? "Supplemental material beyond the textbooks"}
      >
        <Sparkles className="h-3 w-3 text-amber-600" />
        <span>
          Supplemental
          {citation.note ? ` · ${citation.note}` : ""}
        </span>
      </span>
    );
  }

  const bookKey: TextbookKey = citation.book ?? "SZ";
  const style = BOOK_STYLES[bookKey];

  const pieces = [`Ch. ${citation.chapter}`];
  if (citation.section) pieces.push(`Sec. ${citation.section}`);
  if (citation.equation) pieces.push(`Eq. ${citation.equation}`);
  if (citation.page) pieces.push(`p. ${citation.page}`);

  return (
    <span
      title={style.fullName}
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${style.classes}`}
    >
      <BookOpen className={`h-3 w-3 ${style.iconClass}`} />
      <span>
        {style.label} {pieces.join(", ")}
      </span>
    </span>
  );
}
