import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workflowSummarySchema, type WorkflowSummary } from "./workflow-summary.js";

export type ListWorkflowBuildVersionsResponse = {
  /**
   * A list that contains metadata for the build versions of the workflow resource specified in the
   * request.
   */
  workflowSummaryList?: WorkflowSummary[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkflowBuildVersionsResponseSchema: Schema<ListWorkflowBuildVersionsResponse> =
  s.object<ListWorkflowBuildVersionsResponse>(
    {
      workflowSummaryList: s.optional(s.array(s.lazy(() => workflowSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
