import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the lifecycle policy resource is enabled. Only enabled policies run on their
 * schedule. Disabling or deleting a policy removes its schedule and cancels any in-flight lifecycle
 * execution.
 */
export const StatusLifecyclePolicy = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type StatusLifecyclePolicy =
  | (typeof StatusLifecyclePolicy)[keyof typeof StatusLifecyclePolicy]
  | (string & {});

export const statusLifecyclePolicySchema: EnumSchema<StatusLifecyclePolicy> =
  s.enumOf<StatusLifecyclePolicy>(StatusLifecyclePolicy);
