import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListWorkflowStepExecutionsRequest = {
  /**
   * The maximum number of items to return in a single request. If you don't specify a value, Image
   * Builder returns up to 25 items. The largest page size that you can request is 100 items. A page
   * can contain fewer items than the maximum, with a nextToken to continue paging.
   */
  maxResults?: number;
  /**
   * A token to specify where to start paginating. Use the nextToken value from a previously
   * truncated response.
   */
  nextToken?: string;
  /**
   * The unique identifier that Image Builder assigned to keep track of runtime details when it ran
   * the workflow.
   */
  workflowExecutionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkflowStepExecutionsRequestSchema: Schema<ListWorkflowStepExecutionsRequest> =
  s.object<ListWorkflowStepExecutionsRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      workflowExecutionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
