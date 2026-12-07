import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusEc2ImageBuilderListworkflowexecutionsApiSchema,
  type StatusEc2ImageBuilderListworkflowexecutionsApi,
} from "./status-ec2-image-builder-listworkflowexecutions-api.js";
import {
  typeEc2ImageBuilderListworkflowexecutionsApiSchema,
  type TypeEc2ImageBuilderListworkflowexecutionsApi,
} from "./type-ec2-image-builder-listworkflowexecutions-api.js";

export type WorkflowExecutionMetadata = {
  /** The Amazon Resource Name (ARN) of the workflow resource build version that ran. */
  workflowBuildVersionArn?: string;
  /**
   * Unique identifier that Image Builder assigns to keep track of runtime resources each time it
   * runs a workflow.
   */
  workflowExecutionId?: string;
  /**
   * Indicates what type of workflow that Image Builder ran for this runtime instance of the
   * workflow.
   */
  type?: TypeEc2ImageBuilderListworkflowexecutionsApi;
  /** The current runtime status for this workflow. */
  status?: StatusEc2ImageBuilderListworkflowexecutionsApi;
  /** The runtime output message from the workflow, if applicable. */
  message?: string;
  /**
   * The total number of steps that the workflow document defines for this runtime instance of the
   * workflow. Image Builder sets this count before any steps run. The sum of succeeded, skipped,
   * and failed steps only reaches this total if every step finishes in one of those states.
   */
  totalStepCount?: number;
  /** A runtime count for the number of steps in the workflow that ran successfully. */
  totalStepsSucceeded?: number;
  /** A runtime count for the number of steps in the workflow that failed. */
  totalStepsFailed?: number;
  /** A runtime count for the number of steps in the workflow that were skipped. */
  totalStepsSkipped?: number;
  /** The timestamp when the runtime instance of this workflow started. */
  startTime?: string;
  /** The timestamp when this runtime instance of the workflow finished. */
  endTime?: string;
  /** The name of the test group that included the test workflow resource at runtime. */
  parallelGroup?: string;
  /**
   * Indicates whether a retry of the image build superseded this runtime instance of the workflow.
   * When you retry a failed image build, Image Builder sets this flag to true on the original
   * workflow executions that the retry re-ran.
   */
  retried?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowExecutionMetadataSchema: Schema<WorkflowExecutionMetadata> =
  s.object<WorkflowExecutionMetadata>(
    {
      workflowBuildVersionArn: s.optional(s.string()),
      workflowExecutionId: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeEc2ImageBuilderListworkflowexecutionsApiSchema)),
      status: s.optional(s.lazy(() => statusEc2ImageBuilderListworkflowexecutionsApiSchema)),
      message: s.optional(s.string()),
      totalStepCount: s.optional(s.int()),
      totalStepsSucceeded: s.optional(s.int()),
      totalStepsFailed: s.optional(s.int()),
      totalStepsSkipped: s.optional(s.int()),
      startTime: s.optional(s.string()),
      endTime: s.optional(s.string()),
      parallelGroup: s.optional(s.string()),
      retried: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
