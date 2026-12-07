import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rollbackStatusSchema, type RollbackStatus } from "./rollback-status.js";
import {
  statusEc2ImageBuilderGetworkflowstepexecutionApiSchema,
  type StatusEc2ImageBuilderGetworkflowstepexecutionApi,
} from "./status-ec2-image-builder-getworkflowstepexecution-api.js";

export type GetWorkflowStepExecutionResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /**
   * The unique identifier for the runtime instance of the workflow step that you specified in the
   * request.
   */
  stepExecutionId?: string;
  /**
   * The Amazon Resource Name (ARN) of the build version for the Image Builder workflow resource
   * that defines this workflow step.
   */
  workflowBuildVersionArn?: string;
  /**
   * The unique identifier that Image Builder assigned to keep track of runtime details when it ran
   * the workflow.
   */
  workflowExecutionId?: string;
  /**
   * The Amazon Resource Name (ARN) of the image build version that owns the specified runtime
   * instance of the workflow step.
   */
  imageBuildVersionArn?: string;
  /** The name of the specified runtime instance of the workflow step. */
  name?: string;
  /** Describes the specified workflow step. */
  description?: string;
  /** The name of the action that the specified step performs. */
  action?: string;
  /** The current status for the specified runtime instance of the workflow step. */
  status?: StatusEc2ImageBuilderGetworkflowstepexecutionApi;
  /**
   * Reports on the rollback status of the specified runtime instance of the workflow step, if
   * applicable. Rollback runs when the workflow execution fails, and undoes the work that completed
   * steps performed.
   */
  rollbackStatus?: RollbackStatus;
  /** The output message from the specified runtime instance of the workflow step, if applicable. */
  message?: string;
  /**
   * Input parameters that Image Builder provided for the specified runtime instance of the workflow
   * step, as a JSON-encoded string.
   */
  inputs?: string;
  /**
   * The output values that the specified runtime instance of the workflow step produced, as a
   * JSON-encoded string. For example, a step that launches an instance outputs the instance ID. If
   * the step failed, this field contains the error message.
   */
  outputs?: string;
  /** The timestamp when the specified runtime instance of the workflow step started. */
  startTime?: string;
  /** The timestamp when the specified runtime instance of the workflow step finished. */
  endTime?: string;
  /**
   * The action that the workflow takes if this step fails, as configured in the workflow document.
   * Abort fails the workflow and rolls back completed steps. Continue proceeds to the next step. If
   * the step doesn't set a value, it defaults to Abort.
   */
  onFailure?: string;
  /**
   * The maximum duration in seconds for this step to complete its action. If the workflow document
   * doesn't set a timeout for the step, Image Builder applies the default timeout for the step's
   * action. This field returns that value.
   */
  timeoutSeconds?: number;
  /**
   * The current attempt number for the specified runtime instance of the workflow step. The first
   * run is attempt one. The number increases by one for each retry.
   */
  attemptNumber?: number;
  /**
   * The maximum number of attempts allowed for the specified runtime instance of the workflow step,
   * based on the retry configuration in the workflow document. If the step doesn't configure
   * retries, the maximum is one attempt.
   */
  maxAttempts?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWorkflowStepExecutionResponseSchema: Schema<GetWorkflowStepExecutionResponse> =
  s.object<GetWorkflowStepExecutionResponse>(
    {
      requestId: s.optional(s.string()),
      stepExecutionId: s.optional(s.string()),
      workflowBuildVersionArn: s.optional(s.string()),
      workflowExecutionId: s.optional(s.string()),
      imageBuildVersionArn: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      action: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusEc2ImageBuilderGetworkflowstepexecutionApiSchema)),
      rollbackStatus: s.optional(s.lazy(() => rollbackStatusSchema)),
      message: s.optional(s.string()),
      inputs: s.optional(s.string()),
      outputs: s.optional(s.string()),
      startTime: s.optional(s.string()),
      endTime: s.optional(s.string()),
      onFailure: s.optional(s.string()),
      timeoutSeconds: s.optional(s.int()),
      attemptNumber: s.optional(s.int()),
      maxAttempts: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
