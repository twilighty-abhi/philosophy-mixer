"use client";

import type { ComponentType } from "react";
import { unit as unit_a } from "./m04/unit-a";
import { unit as unit_b } from "./m04/unit-b";
import { unit as unit_c } from "./m04/unit-c";
import { unit as unit_d } from "./m04/unit-d";

// Visuals for module 4. Each authoring unit registers its own in m04/unit-<letter>.tsx.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const viz04: Record<string, ComponentType<any>> = {
  ...unit_a,
  ...unit_b,
  ...unit_c,
  ...unit_d,
};
