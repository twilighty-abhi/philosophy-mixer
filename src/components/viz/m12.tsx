"use client";

import type { ComponentType } from "react";
import { unit as unit_a } from "./m12/unit-a";
import { unit as unit_b } from "./m12/unit-b";
import { unit as unit_c } from "./m12/unit-c";
import { unit as unit_d } from "./m12/unit-d";

// Visuals for module 12. Each authoring unit registers its own in m12/unit-<letter>.tsx.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const viz12: Record<string, ComponentType<any>> = {
  ...unit_a,
  ...unit_b,
  ...unit_c,
  ...unit_d,
};
