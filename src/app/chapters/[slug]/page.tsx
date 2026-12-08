import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { MIDTERM_CHAPTERS } from "@/data/syllabus";
import { getChapterData } from "@/data/chapters";
import { ChapterView } from "@/components/ChapterView";

export function generateStaticParams() {
  return MIDTERM_CHAPTERS.map((ch) => ({ slug: ch.slug }));
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = MIDTERM_CHAPTERS.find((c) => c.slug === slug);
  if (!meta) notFound();

  const data = getChapterData(slug);
  if (data) {
    return <ChapterView chapter={data} />;
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Dashboard
      </Link>

      <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-500">
        <Clock className="h-4 w-4 text-amber-500" />
        Planned for Phase 2 (after your Chapter 1 review)
      </div>

      <h1 className="mt-2 text-2xl font-bold text-slate-900">
        Chapter {meta.number}: {meta.title}
      </h1>
      <p className="mt-1 text-sm text-slate-500">
        Scully &amp; Zubairy · {meta.pages} · {meta.syllabusUnit}
      </p>

      <div className="mt-5">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Topics Scheduled for This Chapter
        </h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
          {meta.topics.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
