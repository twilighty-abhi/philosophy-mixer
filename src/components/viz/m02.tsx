"use client";

import type { ComponentType } from "react";
import { unit as unit_a } from "./m02/unit-a";
import { unit as unit_b } from "./m02/unit-b";
import { unit as unit_c } from "./m02/unit-c";
import { unit as unit_d } from "./m02/unit-d";
import { unit as unit_brain } from "./m02/unit-brain";

// Visuals for module 2. Each authoring unit registers its own in m02/unit-<letter>.tsx.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const viz02: Record<string, ComponentType<any>> = {
  ...unit_a,
  ...unit_b,
  ...unit_c,
  ...unit_d,
  ...unit_brain,
};
