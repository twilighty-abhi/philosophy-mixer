"use client";

import type { ComponentType } from "react";
import { unit as unit_a } from "./m07/unit-a";
import { unit as unit_b } from "./m07/unit-b";
import { unit as unit_c } from "./m07/unit-c";
import { unit as unit_d } from "./m07/unit-d";

// Visuals for module 7. Each authoring unit registers its own in m07/unit-<letter>.tsx.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const viz07: Record<string, ComponentType<any>> = {
  ...unit_a,
  ...unit_b,
  ...unit_c,
  ...unit_d,
};
