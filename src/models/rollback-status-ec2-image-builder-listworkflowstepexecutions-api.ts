import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Reports on the rollback status of the step, if applicable. */
export const RollbackStatusEc2ImageBuilderListworkflowstepexecutionsApi = {
  Running: "RUNNING",
  Completed: "COMPLETED",
  Skipped: "SKIPPED",
  Failed: "FAILED",
} as const;
export type RollbackStatusEc2ImageBuilderListworkflowstepexecutionsApi =
  | (typeof RollbackStatusEc2ImageBuilderListworkflowstepexecutionsApi)[keyof typeof RollbackStatusEc2ImageBuilderListworkflowstepexecutionsApi]
  | (string & {});

export const rollbackStatusEc2ImageBuilderListworkflowstepexecutionsApiSchema: EnumSchema<RollbackStatusEc2ImageBuilderListworkflowstepexecutionsApi> =
  s.enumOf<RollbackStatusEc2ImageBuilderListworkflowstepexecutionsApi>(
    RollbackStatusEc2ImageBuilderListworkflowstepexecutionsApi,
  );
