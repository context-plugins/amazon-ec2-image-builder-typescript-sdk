import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusWorkflowStateSchema, type StatusWorkflowState } from "./status-workflow-state.js";

export type WorkflowState = {
  /** The current state of the workflow. */
  status?: StatusWorkflowState;
  /** Describes how or why the workflow changed state. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowStateSchema: Schema<WorkflowState> = s.object<WorkflowState>(
  {
    status: s.optional(s.lazy(() => statusWorkflowStateSchema)),
    reason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
