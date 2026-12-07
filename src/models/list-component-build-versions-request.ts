import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListComponentBuildVersionsRequest = {
  /**
   * The component version ARN whose build versions you want to list. The ARN must specify an exact
   * version, without a build number suffix. If you don't specify an ARN, Image Builder returns
   * build versions for the components that your account owns.
   */
  componentVersionArn?: string;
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

export const listComponentBuildVersionsRequestSchema: Schema<ListComponentBuildVersionsRequest> =
  s.object<ListComponentBuildVersionsRequest>(
    {
      componentVersionArn: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
