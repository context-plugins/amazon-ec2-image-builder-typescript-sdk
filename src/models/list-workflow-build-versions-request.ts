import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListWorkflowBuildVersionsRequest = {
  /**
   * The Amazon Resource Name (ARN) of the workflow resource for which to get a list of build
   * versions. The version segments can contain wildcards (x) to match multiple versions of the
   * workflow. If you don't specify an ARN, the response lists build versions for all of the
   * workflows in your account.
   */
  workflowVersionArn?: string;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkflowBuildVersionsRequestSchema: Schema<ListWorkflowBuildVersionsRequest> =
  s.object<ListWorkflowBuildVersionsRequest>(
    {
      workflowVersionArn: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
