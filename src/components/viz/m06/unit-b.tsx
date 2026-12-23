"use client";

import type { ComponentType } from "react";
import { TeenRiskModel } from "./b-teen-risk-model";
import { VarianceShare } from "./b-variance-share";
import { IdentityStatuses } from "./b-identity-statuses";

// Visuals registered by unit b of module 6. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "teen-dual-systems-risk-model": TeenRiskModel,
  "personality-variance-share-grid": VarianceShare,
  "identity-status-grid-sorter": IdentityStatuses,
};
