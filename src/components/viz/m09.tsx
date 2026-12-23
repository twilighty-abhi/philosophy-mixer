"use client";

import type { ComponentType } from "react";
import { unit as unit_a } from "./m09/unit-a";
import { unit as unit_b } from "./m09/unit-b";
import { unit as unit_c } from "./m09/unit-c";
import { unit as unit_d } from "./m09/unit-d";

// Visuals for module 9. Each authoring unit registers its own in m09/unit-<letter>.tsx.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const viz09: Record<string, ComponentType<any>> = {
  ...unit_a,
  ...unit_b,
  ...unit_c,
  ...unit_d,
};
