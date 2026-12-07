import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The lifecycle policy resource status. */
export const StatusLifecyclePolicySummary = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type StatusLifecyclePolicySummary =
  | (typeof StatusLifecyclePolicySummary)[keyof typeof StatusLifecyclePolicySummary]
  | (string & {});

export const statusLifecyclePolicySummarySchema: EnumSchema<StatusLifecyclePolicySummary> =
  s.enumOf<StatusLifecyclePolicySummary>(StatusLifecyclePolicySummary);
