import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workflowStepExecutionSchema, type WorkflowStepExecution } from "./workflow-step-execution.js";

export type ListWaitingWorkflowStepsResponse = {
  /**
   * An array of the workflow steps that are waiting for action in your Amazon Web Services account.
   * Each step is paused at a WaitForAction step, and remains in the list until you respond with
   * SendWorkflowStepAction or the wait times out.
   */
  steps?: WorkflowStepExecution[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWaitingWorkflowStepsResponseSchema: Schema<ListWaitingWorkflowStepsResponse> =
  s.object<ListWaitingWorkflowStepsResponse>(
    {
      steps: s.optional(s.array(s.lazy(() => workflowStepExecutionSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
