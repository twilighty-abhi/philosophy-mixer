"use client";

import Link from "next/link";
import { lessonRef } from "./b-lessons";

/** A compact list of links to course lessons, given connection codes such as "M3 w9-l3". Unknown codes are skipped. */
export function LessonLinks({ codes, className = "" }: { codes: string[]; className?: string }) {
  const refs = [...new Set(codes)].map(lessonRef).filter((r): r is NonNullable<typeof r> => r !== null);
  if (refs.length === 0) return null;
  return (
    <ul className={`space-y-1 text-sm ${className}`}>
      {refs.map((r) => (
        <li key={r.code}>
          <span className="mr-2 font-mono text-xs text-muted">{r.code}</span>
          <Link href={r.href} className="text-accent underline underline-offset-2">
            {r.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}
