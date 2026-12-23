"use client";

import type { ComponentType } from "react";
import { unit as unit_a } from "./m11/unit-a";
import { unit as unit_b } from "./m11/unit-b";
import { unit as unit_c } from "./m11/unit-c";
import { unit as unit_d } from "./m11/unit-d";

// Visuals for module 11. Each authoring unit registers its own in m11/unit-<letter>.tsx.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const viz11: Record<string, ComponentType<any>> = {
  ...unit_a,
  ...unit_b,
  ...unit_c,
  ...unit_d,
};
