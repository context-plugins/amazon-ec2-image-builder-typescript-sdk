import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkflowStepExecution = {
  /** Uniquely identifies the workflow step that ran for the associated image build version. */
  stepExecutionId?: string;
  /** The Amazon Resource Name (ARN) of the image build version that ran the workflow. */
  imageBuildVersionArn?: string;
  /**
   * Uniquely identifies the runtime instance of the workflow that contains the workflow step that
   * ran for the associated image build version.
   */
  workflowExecutionId?: string;
  /** The Amazon Resource Name (ARN) of the workflow resource that ran. */
  workflowBuildVersionArn?: string;
  /** The name of the workflow step. */
  name?: string;
  /** The name of the step action. */
  action?: string;
  /** The timestamp when the workflow step started. */
  startTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowStepExecutionSchema: Schema<WorkflowStepExecution> = s.object<WorkflowStepExecution>(
  {
    stepExecutionId: s.optional(s.string()),
    imageBuildVersionArn: s.optional(s.string()),
    workflowExecutionId: s.optional(s.string()),
    workflowBuildVersionArn: s.optional(s.string()),
    name: s.optional(s.string()),
    action: s.optional(s.string()),
    startTime: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
