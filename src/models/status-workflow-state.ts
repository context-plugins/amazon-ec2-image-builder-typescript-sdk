import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the workflow. */
export const StatusWorkflowState = {
  Deprecated: "DEPRECATED",
} as const;
export type StatusWorkflowState =
  | (typeof StatusWorkflowState)[keyof typeof StatusWorkflowState]
  | (string & {});

export const statusWorkflowStateSchema: EnumSchema<StatusWorkflowState> =
  s.enumOf<StatusWorkflowState>(StatusWorkflowState);
