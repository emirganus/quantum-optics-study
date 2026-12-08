"use client";

import katex from "katex";
import React from "react";

function renderKatex(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return tex;
  }
}

export function MathInline({ tex, className = "" }: { tex: string; className?: string }) {
  const html = renderKatex(tex, false);
  return (
    <span
      className={`inline-block align-baseline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function MathBlock({ tex, className = "" }: { tex: string; className?: string }) {
  const html = renderKatex(tex, true);
  return (
    <div
      className={`overflow-x-auto py-2 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/**
 * Renders prose containing inline $...$ and display $$...$$ LaTeX segments.
 */
export function RichMathText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const parts = text.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith("$$") && part.endsWith("$$")) {
          return <MathBlock key={idx} tex={part.slice(2, -2).trim()} />;
        }
        if (part.startsWith("$") && part.endsWith("$")) {
          return <MathInline key={idx} tex={part.slice(1, -1).trim()} />;
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
}
