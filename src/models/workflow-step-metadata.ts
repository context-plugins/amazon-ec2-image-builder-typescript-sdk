import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rollbackStatusEc2ImageBuilderListworkflowstepexecutionsApiSchema,
  type RollbackStatusEc2ImageBuilderListworkflowstepexecutionsApi,
} from "./rollback-status-ec2-image-builder-listworkflowstepexecutions-api.js";
import {
  statusEc2ImageBuilderListworkflowstepexecutionsApiSchema,
  type StatusEc2ImageBuilderListworkflowstepexecutionsApi,
} from "./status-ec2-image-builder-listworkflowstepexecutions-api.js";

export type WorkflowStepMetadata = {
  /** A unique identifier for the workflow step, assigned at runtime. */
  stepExecutionId?: string;
  /** The name of the workflow step. */
  name?: string;
  /** Description of the workflow step. */
  description?: string;
  /** The step action name. */
  action?: string;
  /** Runtime status for the workflow step. */
  status?: StatusEc2ImageBuilderListworkflowstepexecutionsApi;
  /** Reports on the rollback status of the step, if applicable. */
  rollbackStatus?: RollbackStatusEc2ImageBuilderListworkflowstepexecutionsApi;
  /** Detailed output message that the workflow step provides at runtime. */
  message?: string;
  /**
   * Input parameters that Image Builder provides for the workflow step, as a JSON-encoded string.
   */
  inputs?: string;
  /**
   * The output values that the workflow step produced for this runtime instance of the workflow, as
   * a JSON-encoded string. For example, a step that launches an instance outputs the instance ID.
   * If the step failed, this field contains the error message.
   */
  outputs?: string;
  /** The timestamp when the workflow step started. */
  startTime?: string;
  /** The timestamp when the workflow step finished. */
  endTime?: string;
  /**
   * The current attempt number for the workflow step. The first run is attempt one. The number
   * increases by one for each retry.
   */
  attemptNumber?: number;
  /**
   * The maximum number of attempts allowed for the workflow step, based on the retry configuration
   * in the workflow document. If the step doesn't configure retries, the maximum is one attempt.
   */
  maxAttempts?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowStepMetadataSchema: Schema<WorkflowStepMetadata> = s.object<WorkflowStepMetadata>(
  {
    stepExecutionId: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    action: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusEc2ImageBuilderListworkflowstepexecutionsApiSchema)),
    rollbackStatus: s.optional(
      s.lazy(() => rollbackStatusEc2ImageBuilderListworkflowstepexecutionsApiSchema),
    ),
    message: s.optional(s.string()),
    inputs: s.optional(s.string()),
    outputs: s.optional(s.string()),
    startTime: s.optional(s.string()),
    endTime: s.optional(s.string()),
    attemptNumber: s.optional(s.int()),
    maxAttempts: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
