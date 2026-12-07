import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current runtime status for this workflow. */
export const StatusEc2ImageBuilderListworkflowexecutionsApi = {
  Pending: "PENDING",
  Skipped: "SKIPPED",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Failed: "FAILED",
  RollbackInProgress: "ROLLBACK_IN_PROGRESS",
  RollbackCompleted: "ROLLBACK_COMPLETED",
  Cancelled: "CANCELLED",
} as const;
export type StatusEc2ImageBuilderListworkflowexecutionsApi =
  | (typeof StatusEc2ImageBuilderListworkflowexecutionsApi)[keyof typeof StatusEc2ImageBuilderListworkflowexecutionsApi]
  | (string & {});

export const statusEc2ImageBuilderListworkflowexecutionsApiSchema: EnumSchema<StatusEc2ImageBuilderListworkflowexecutionsApi> =
  s.enumOf<StatusEc2ImageBuilderListworkflowexecutionsApi>(StatusEc2ImageBuilderListworkflowexecutionsApi);
