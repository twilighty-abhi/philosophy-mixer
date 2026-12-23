"use client";

import type { ComponentType } from "react";
import { SpacingSimulator } from "./spacing";
import { unit as unit_a } from "./m00/unit-a";
import { unit as unit_b } from "./m00/unit-b";
import { unit as unit_c } from "./m00/unit-c";
import { unit as unit_d } from "./m00/unit-d";

// Visuals for module 0. Each authoring unit registers its own in m00/unit-<letter>.tsx.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const viz00: Record<string, ComponentType<any>> = {
  "spacing-simulator": SpacingSimulator,
  ...unit_a,
  ...unit_b,
  ...unit_c,
  ...unit_d,
};
