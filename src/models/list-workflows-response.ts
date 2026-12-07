import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workflowVersionSchema, type WorkflowVersion } from "./workflow-version.js";

export type ListWorkflowsResponse = {
  /** A list of workflow versions that match the request criteria. */
  workflowVersionList?: WorkflowVersion[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkflowsResponseSchema: Schema<ListWorkflowsResponse> = s.object<ListWorkflowsResponse>(
  {
    workflowVersionList: s.optional(s.array(s.lazy(() => workflowVersionSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
