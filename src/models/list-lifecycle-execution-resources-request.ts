import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListLifecycleExecutionResourcesRequest = {
  /** The unique identifier for a runtime instance of the lifecycle policy. */
  lifecycleExecutionId: string;
  /**
   * The Amazon Resource Name (ARN) of an image build version to get the output resources for, such
   * as AMIs or container images in Amazon ECR. You can get this value from the resourceId in the
   * top-level response. If you leave this property empty, the response lists the Image Builder
   * resources that the lifecycle execution identified for lifecycle actions. If the image build
   * version that you specify in parentResourceId wasn't part of this lifecycle execution, the
   * response contains an empty list.
   */
  parentResourceId?: string;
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

export const listLifecycleExecutionResourcesRequestSchema: Schema<ListLifecycleExecutionResourcesRequest> =
  s.object<ListLifecycleExecutionResourcesRequest>(
    {
      lifecycleExecutionId: s.string(),
      parentResourceId: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
