import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The runtime status of the lifecycle action taken for the impacted resource. */
export const StatusLifecycleExecutionResourceState = {
  Failed: "FAILED",
  InProgress: "IN_PROGRESS",
  Skipped: "SKIPPED",
  Success: "SUCCESS",
} as const;
export type StatusLifecycleExecutionResourceState =
  | (typeof StatusLifecycleExecutionResourceState)[keyof typeof StatusLifecycleExecutionResourceState]
  | (string & {});

export const statusLifecycleExecutionResourceStateSchema: EnumSchema<StatusLifecycleExecutionResourceState> =
  s.enumOf<StatusLifecycleExecutionResourceState>(StatusLifecycleExecutionResourceState);
