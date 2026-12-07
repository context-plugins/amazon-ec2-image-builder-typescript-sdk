import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the lifecycle policy resource is enabled. If you don't specify a status, it
 * defaults to ENABLED. Only enabled policies run on their schedule.
 */
export const StatusCreateLifecyclePolicyRequest = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type StatusCreateLifecyclePolicyRequest =
  | (typeof StatusCreateLifecyclePolicyRequest)[keyof typeof StatusCreateLifecyclePolicyRequest]
  | (string & {});

export const statusCreateLifecyclePolicyRequestSchema: EnumSchema<StatusCreateLifecyclePolicyRequest> =
  s.enumOf<StatusCreateLifecyclePolicyRequest>(StatusCreateLifecyclePolicyRequest);
