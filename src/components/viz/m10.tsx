"use client";

import type { ComponentType } from "react";
import { unit as unit_a } from "./m10/unit-a";
import { unit as unit_b } from "./m10/unit-b";
import { unit as unit_c } from "./m10/unit-c";
import { unit as unit_d } from "./m10/unit-d";

// Visuals for module 10. Each authoring unit registers its own in m10/unit-<letter>.tsx.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const viz10: Record<string, ComponentType<any>> = {
  ...unit_a,
  ...unit_b,
  ...unit_c,
  ...unit_d,
};
