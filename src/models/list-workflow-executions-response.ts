import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  workflowExecutionMetadataSchema,
  type WorkflowExecutionMetadata,
} from "./workflow-execution-metadata.js";

export type ListWorkflowExecutionsResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /**
   * An array of runtime details that represents each time a workflow ran for the requested image
   * build version. Image Builder retains workflow execution records for a limited time, so this
   * array can be empty for older image build versions.
   */
  workflowExecutions?: WorkflowExecutionMetadata[];
  /**
   * The resource Amazon Resource Name (ARN) of the image build version for which you requested a
   * list of workflow runtime details.
   */
  imageBuildVersionArn?: string;
  /**
   * The failure reason for the image build version, if it's in a failed state. This comes from the
   * image itself, not from an individual workflow, so it's available even when no workflow
   * executions remain for the image.
   */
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

export const listWorkflowExecutionsResponseSchema: Schema<ListWorkflowExecutionsResponse> =
  s.object<ListWorkflowExecutionsResponse>(
    {
      requestId: s.optional(s.string()),
      workflowExecutions: s.optional(s.array(s.lazy(() => workflowExecutionMetadataSchema))),
      imageBuildVersionArn: s.optional(s.string()),
      message: s.optional(s.string()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
