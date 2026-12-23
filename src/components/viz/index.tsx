"use client";

import type { ComponentType } from "react";
import { GroupedBars } from "./bars";
import { viz00 } from "./m00";
import { viz01 } from "./m01";
import { viz02 } from "./m02";
import { viz03 } from "./m03";
import { viz04 } from "./m04";
import { viz05 } from "./m05";
import { viz06 } from "./m06";
import { viz07 } from "./m07";
import { viz08 } from "./m08";
import { viz09 } from "./m09";
import { viz10 } from "./m10";
import { viz11 } from "./m11";
import { viz12 } from "./m12";
import { viz13 } from "./m13";

// Shared visuals usable from any lesson. Module-specific visuals are registered in m00.tsx to m13.tsx.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const REGISTRY: Record<string, ComponentType<any>> = {
  bars: GroupedBars,
  ...viz00,
  ...viz01,
  ...viz02,
  ...viz03,
  ...viz04,
  ...viz05,
  ...viz06,
  ...viz07,
  ...viz08,
  ...viz09,
  ...viz10,
  ...viz11,
  ...viz12,
  ...viz13,
};

export function Viz({ name, props }: { name: string; props: Record<string, unknown> }) {
  const Component = REGISTRY[name];
  if (!Component) {
    return (
      <p className="rounded-xl border border-amber-500/60 px-5 py-3 text-sm text-amber-700 dark:text-amber-400">
        The visual “{name}” has not been built yet.
      </p>
    );
  }
  return <Component {...props} />;
}
