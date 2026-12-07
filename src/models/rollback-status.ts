import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Reports on the rollback status of the specified runtime instance of the workflow step, if
 * applicable. Rollback runs when the workflow execution fails, and undoes the work that completed
 * steps performed.
 */
export const RollbackStatus = {
  Running: "RUNNING",
  Completed: "COMPLETED",
  Skipped: "SKIPPED",
  Failed: "FAILED",
} as const;
export type RollbackStatus = (typeof RollbackStatus)[keyof typeof RollbackStatus] | (string & {});

export const rollbackStatusSchema: EnumSchema<RollbackStatus> = s.enumOf<RollbackStatus>(RollbackStatus);
