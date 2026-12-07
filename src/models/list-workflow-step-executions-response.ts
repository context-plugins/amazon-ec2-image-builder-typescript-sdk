import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workflowStepMetadataSchema, type WorkflowStepMetadata } from "./workflow-step-metadata.js";

export type ListWorkflowStepExecutionsResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /**
   * Contains an array of runtime details that represents each step in this runtime instance of the
   * workflow.
   */
  steps?: WorkflowStepMetadata[];
  /**
   * The build version Amazon Resource Name (ARN) for the Image Builder workflow resource that
   * defines the steps for this runtime instance of the workflow.
   */
  workflowBuildVersionArn?: string;
  /**
   * The unique identifier that Image Builder assigned to keep track of runtime details when it ran
   * the workflow.
   */
  workflowExecutionId?: string;
  /**
   * The image build version resource Amazon Resource Name (ARN) that's associated with the
   * specified runtime instance of the workflow.
   */
  imageBuildVersionArn?: string;
  /** The output message from the list action, if applicable. */
  message?: string;
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkflowStepExecutionsResponseSchema: Schema<ListWorkflowStepExecutionsResponse> =
  s.object<ListWorkflowStepExecutionsResponse>(
    {
      requestId: s.optional(s.string()),
      steps: s.optional(s.array(s.lazy(() => workflowStepMetadataSchema))),
      workflowBuildVersionArn: s.optional(s.string()),
      workflowExecutionId: s.optional(s.string()),
      imageBuildVersionArn: s.optional(s.string()),
      message: s.optional(s.string()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
