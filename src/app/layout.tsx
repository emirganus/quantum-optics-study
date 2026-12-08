import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: "Quantum Optics Midterm Study App — Scully & Zubairy",
  description:
    "Interactive quantum optics study web app with KaTeX derivations, physics simulations, flashcards, quizzes, and practice problems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
