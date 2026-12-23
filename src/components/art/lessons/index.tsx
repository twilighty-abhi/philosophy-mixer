import { createElement } from "react";
import type { Art } from "../kit";
import { lessonArt as m00 } from "./m00";
import { lessonArt as m01 } from "./m01";
import { lessonArt as m02a } from "./m02a";
import { lessonArt as m02b } from "./m02b";
import { lessonArt as m03a } from "./m03a";
import { lessonArt as m03b } from "./m03b";
import { lessonArt as m04 } from "./m04";
import { lessonArt as m05 } from "./m05";
import { lessonArt as m06 } from "./m06";
import { lessonArt as m07 } from "./m07";
import { lessonArt as m08 } from "./m08";
import { lessonArt as m09 } from "./m09";
import { lessonArt as m10 } from "./m10";
import { lessonArt as m11 } from "./m11";
import { lessonArt as m12 } from "./m12";
import { lessonArt as m13 } from "./m13";

const BY_MODULE: Record<string, Record<string, Art>> = {
  "00-orientation": { ...m00 },
  "01-foundations": { ...m01 },
  "02-brain-biology": { ...m02a, ...m02b },
  "03-cognition": { ...m03a, ...m03b },
  "04-judgment-decisions": { ...m04 },
  "05-emotion-motivation": { ...m05 },
  "06-development-personality": { ...m06 },
  "07-social-psychology": { ...m07 },
  "08-influence-persuasion": { ...m08 },
  "09-mental-health": { ...m09 },
  "10-philosophy-of-mind": { ...m10 },
  "11-philosophy-living-thinking": { ...m11 },
  "12-capstone": { ...m12 },
  "13-additional-topics": { ...m13 },
};

export function getLessonArt(moduleSlug: string, lessonId: string): Art | null {
  return BY_MODULE[moduleSlug]?.[lessonId] ?? null;
}

/** Renders a lesson's banner illustration, or nothing if the lesson has none. */
export function LessonArt({ moduleSlug, lessonId, className }: { moduleSlug: string; lessonId: string; className?: string }) {
  const art = getLessonArt(moduleSlug, lessonId);
  return art ? createElement(art, { className }) : null;
}
