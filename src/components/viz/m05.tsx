"use client";

import type { ComponentType } from "react";
import { unit as unit_a } from "./m05/unit-a";
import { unit as unit_b } from "./m05/unit-b";
import { unit as unit_c } from "./m05/unit-c";
import { unit as unit_d } from "./m05/unit-d";

// Visuals for module 5. Each authoring unit registers its own in m05/unit-<letter>.tsx.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const viz05: Record<string, ComponentType<any>> = {
  ...unit_a,
  ...unit_b,
  ...unit_c,
  ...unit_d,
};
