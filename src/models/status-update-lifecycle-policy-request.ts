import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the lifecycle policy resource is enabled. Defaults to ENABLED when omitted, so
 * updating a disabled policy without setting this property re-enables it.
 */
export const StatusUpdateLifecyclePolicyRequest = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type StatusUpdateLifecyclePolicyRequest =
  | (typeof StatusUpdateLifecyclePolicyRequest)[keyof typeof StatusUpdateLifecyclePolicyRequest]
  | (string & {});

export const statusUpdateLifecyclePolicyRequestSchema: EnumSchema<StatusUpdateLifecyclePolicyRequest> =
  s.enumOf<StatusUpdateLifecyclePolicyRequest>(StatusUpdateLifecyclePolicyRequest);
