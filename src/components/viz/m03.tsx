"use client";

import type { ComponentType } from "react";
import { unit as unit_a } from "./m03/unit-a";
import { unit as unit_b } from "./m03/unit-b";
import { unit as unit_c } from "./m03/unit-c";
import { unit as unit_d } from "./m03/unit-d";

// Visuals for module 3. Each authoring unit registers its own in m03/unit-<letter>.tsx.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const viz03: Record<string, ComponentType<any>> = {
  ...unit_a,
  ...unit_b,
  ...unit_c,
  ...unit_d,
};
