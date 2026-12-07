import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListLifecycleExecutionsRequest = {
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
   * The Amazon Resource Name (ARN) of the resource for which to list lifecycle executions. Specify
   * a lifecycle policy ARN to list its executions, or an image build version ARN to list the
   * executions that StartResourceStateUpdate started for that image. Other ARN types aren't valid
   * for this request.
   */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLifecycleExecutionsRequestSchema: Schema<ListLifecycleExecutionsRequest> =
  s.object<ListLifecycleExecutionsRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      resourceArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
