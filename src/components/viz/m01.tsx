"use client";

import type { ComponentType } from "react";
import { unit as unit_a } from "./m01/unit-a";
import { unit as unit_b } from "./m01/unit-b";
import { unit as unit_c } from "./m01/unit-c";
import { unit as unit_d } from "./m01/unit-d";

// Visuals for module 1. Each authoring unit registers its own in m01/unit-<letter>.tsx.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const viz01: Record<string, ComponentType<any>> = {
  ...unit_a,
  ...unit_b,
  ...unit_c,
  ...unit_d,
};
