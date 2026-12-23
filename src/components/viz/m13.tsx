"use client";

import type { ComponentType } from "react";
import { unit as unit_a } from "./m13/unit-a";
import { unit as unit_b } from "./m13/unit-b";
import { unit as unit_c } from "./m13/unit-c";
import { unit as unit_d } from "./m13/unit-d";

// Visuals for module 13. Each authoring unit registers its own in m13/unit-<letter>.tsx.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const viz13: Record<string, ComponentType<any>> = {
  ...unit_a,
  ...unit_b,
  ...unit_c,
  ...unit_d,
};
