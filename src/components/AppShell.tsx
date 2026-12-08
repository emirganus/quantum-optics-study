"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Atom, BookOpen, CheckCircle2, Clock, Home } from "lucide-react";
import { MIDTERM_CHAPTERS } from "@/data/syllabus";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full shrink-0 border-b border-slate-200 bg-white lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:overflow-y-auto lg:border-r lg:border-b-0">
        <div className="flex items-center gap-2.5 border-b border-slate-100 px-5 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
            <Atom className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-slate-900">
              Quantum Optics Lab
            </div>
            <div className="text-xs text-slate-500">S&amp;Z · G&amp;K · Meystre</div>
          </div>
        </div>

        <nav className="p-3">
          <Link
            href="/"
            className={`mb-2 flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
              pathname === "/"
                ? "bg-indigo-50 text-indigo-700"
                : "text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Home className="h-4 w-4" />
            Midterm Dashboard
          </Link>

          <div className="mt-4 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Midterm Chapters (8)
          </div>

          <ul className="mt-2 space-y-1">
            {MIDTERM_CHAPTERS.map((ch) => {
              const href = `/chapters/${ch.slug}`;
              const active = pathname === href;
              return (
                <li key={ch.slug}>
                  <Link
                    href={href}
                    className={`flex items-start justify-between gap-2 rounded-xl px-3 py-2 text-sm transition ${
                      active
                        ? "bg-indigo-50 font-semibold text-indigo-800"
                        : ch.ready
                          ? "text-slate-800 hover:bg-slate-50"
                          : "text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <span className="mt-0.5 font-mono text-xs font-semibold text-indigo-600">
                        {String(ch.number).padStart(2, "0")}
                      </span>
                      <span className="leading-snug">{ch.title}</span>
                    </div>
                    {ch.ready ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    ) : (
                      <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-300" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-auto border-t border-slate-100 p-4 text-xs text-slate-500">
          <div className="flex items-center gap-1.5 font-medium text-slate-700">
            <BookOpen className="h-3.5 w-3.5 text-indigo-600" />
            Local-first Study App
          </div>
          <p className="mt-1 leading-relaxed">
            Progress is saved in your browser (<code className="text-[11px]">localStorage</code>).
            No accounts or external APIs.
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 px-4 py-6 sm:px-8 lg:px-10 lg:py-8">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
