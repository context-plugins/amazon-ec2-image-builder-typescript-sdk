import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current runtime status for the specified runtime instance of the workflow. COMPLETED, FAILED,
 * ROLLBACK_COMPLETED, CANCELLED, and SKIPPED are terminal states.
 */
export const StatusEc2ImageBuilderGetworkflowexecutionApi = {
  Pending: "PENDING",
  Skipped: "SKIPPED",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Failed: "FAILED",
  RollbackInProgress: "ROLLBACK_IN_PROGRESS",
  RollbackCompleted: "ROLLBACK_COMPLETED",
  Cancelled: "CANCELLED",
} as const;
export type StatusEc2ImageBuilderGetworkflowexecutionApi =
  | (typeof StatusEc2ImageBuilderGetworkflowexecutionApi)[keyof typeof StatusEc2ImageBuilderGetworkflowexecutionApi]
  | (string & {});

export const statusEc2ImageBuilderGetworkflowexecutionApiSchema: EnumSchema<StatusEc2ImageBuilderGetworkflowexecutionApi> =
  s.enumOf<StatusEc2ImageBuilderGetworkflowexecutionApi>(StatusEc2ImageBuilderGetworkflowexecutionApi);
