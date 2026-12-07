import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Runtime status for the workflow step. */
export const StatusEc2ImageBuilderListworkflowstepexecutionsApi = {
  Pending: "PENDING",
  Skipped: "SKIPPED",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Cancelled: "CANCELLED",
} as const;
export type StatusEc2ImageBuilderListworkflowstepexecutionsApi =
  | (typeof StatusEc2ImageBuilderListworkflowstepexecutionsApi)[keyof typeof StatusEc2ImageBuilderListworkflowstepexecutionsApi]
  | (string & {});

export const statusEc2ImageBuilderListworkflowstepexecutionsApiSchema: EnumSchema<StatusEc2ImageBuilderListworkflowstepexecutionsApi> =
  s.enumOf<StatusEc2ImageBuilderListworkflowstepexecutionsApi>(
    StatusEc2ImageBuilderListworkflowstepexecutionsApi,
  );
