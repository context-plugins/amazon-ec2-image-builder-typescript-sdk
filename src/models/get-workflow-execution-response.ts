import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusEc2ImageBuilderGetworkflowexecutionApiSchema,
  type StatusEc2ImageBuilderGetworkflowexecutionApi,
} from "./status-ec2-image-builder-getworkflowexecution-api.js";
import {
  typeEc2ImageBuilderGetworkflowexecutionApiSchema,
  type TypeEc2ImageBuilderGetworkflowexecutionApi,
} from "./type-ec2-image-builder-getworkflowexecution-api.js";

export type GetWorkflowExecutionResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /**
   * The Amazon Resource Name (ARN) of the build version for the Image Builder workflow resource
   * that defines the specified runtime instance of the workflow.
   */
  workflowBuildVersionArn?: string;
  /**
   * The unique identifier that Image Builder assigned to keep track of runtime details when it ran
   * the workflow.
   */
  workflowExecutionId?: string;
  /**
   * The Amazon Resource Name (ARN) of the image build version that owns the specified runtime
   * instance of the workflow.
   */
  imageBuildVersionArn?: string;
  /**
   * The type of workflow that Image Builder ran for the specified runtime instance of the workflow.
   */
  type?: TypeEc2ImageBuilderGetworkflowexecutionApi;
  /**
   * The current runtime status for the specified runtime instance of the workflow. COMPLETED,
   * FAILED, ROLLBACK_COMPLETED, CANCELLED, and SKIPPED are terminal states.
   */
  status?: StatusEc2ImageBuilderGetworkflowexecutionApi;
  /** The output message from the specified runtime instance of the workflow, if applicable. */
  message?: string;
  /**
   * The total number of steps that the workflow document defines for this runtime instance of the
   * workflow. Image Builder sets this count before any steps run. The sum of succeeded, skipped,
   * and failed steps only reaches this total if every step finishes in one of those states.
   */
  totalStepCount?: number;
  /**
   * A runtime count for the number of steps that ran successfully in the specified runtime instance
   * of the workflow.
   */
  totalStepsSucceeded?: number;
  /**
   * A runtime count for the number of steps that failed in the specified runtime instance of the
   * workflow.
   */
  totalStepsFailed?: number;
  /**
   * A runtime count for the number of steps that were skipped in the specified runtime instance of
   * the workflow.
   */
  totalStepsSkipped?: number;
  /** The timestamp when the specified runtime instance of the workflow started. */
  startTime?: string;
  /** The timestamp when the specified runtime instance of the workflow finished. */
  endTime?: string;
  /**
   * The name of the parallel group that this runtime instance of the workflow ran in, if
   * configured. Parallel groups apply only to test workflows.
   */
  parallelGroup?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWorkflowExecutionResponseSchema: Schema<GetWorkflowExecutionResponse> =
  s.object<GetWorkflowExecutionResponse>(
    {
      requestId: s.optional(s.string()),
      workflowBuildVersionArn: s.optional(s.string()),
      workflowExecutionId: s.optional(s.string()),
      imageBuildVersionArn: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeEc2ImageBuilderGetworkflowexecutionApiSchema)),
      status: s.optional(s.lazy(() => statusEc2ImageBuilderGetworkflowexecutionApiSchema)),
      message: s.optional(s.string()),
      totalStepCount: s.optional(s.int()),
      totalStepsSucceeded: s.optional(s.int()),
      totalStepsFailed: s.optional(s.int()),
      totalStepsSkipped: s.optional(s.int()),
      startTime: s.optional(s.string()),
      endTime: s.optional(s.string()),
      parallelGroup: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
