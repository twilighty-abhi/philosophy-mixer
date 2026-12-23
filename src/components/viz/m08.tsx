"use client";

import type { ComponentType } from "react";
import { unit as unit_a } from "./m08/unit-a";
import { unit as unit_b } from "./m08/unit-b";
import { unit as unit_c } from "./m08/unit-c";
import { unit as unit_d } from "./m08/unit-d";

// Visuals for module 8. Each authoring unit registers its own in m08/unit-<letter>.tsx.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const viz08: Record<string, ComponentType<any>> = {
  ...unit_a,
  ...unit_b,
  ...unit_c,
  ...unit_d,
};
