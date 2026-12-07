import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status for the specified runtime instance of the workflow step. */
export const StatusEc2ImageBuilderGetworkflowstepexecutionApi = {
  Pending: "PENDING",
  Skipped: "SKIPPED",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Cancelled: "CANCELLED",
} as const;
export type StatusEc2ImageBuilderGetworkflowstepexecutionApi =
  | (typeof StatusEc2ImageBuilderGetworkflowstepexecutionApi)[keyof typeof StatusEc2ImageBuilderGetworkflowstepexecutionApi]
  | (string & {});

export const statusEc2ImageBuilderGetworkflowstepexecutionApiSchema: EnumSchema<StatusEc2ImageBuilderGetworkflowstepexecutionApi> =
  s.enumOf<StatusEc2ImageBuilderGetworkflowstepexecutionApi>(
    StatusEc2ImageBuilderGetworkflowstepexecutionApi,
  );
