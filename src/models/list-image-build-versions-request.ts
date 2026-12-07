import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ListImageBuildVersionsRequest = {
  /**
   * The Amazon Resource Name (ARN) of the image version whose build versions you want to retrieve.
   * The ARN must specify an exact version (..) - wildcards aren't allowed. This parameter is
   * optional. If you don't specify it, Image Builder returns build versions for all of the images
   * in your account.
   */
  imageVersionArn?: string;
  /** Use the following filters to streamline results: name osVersion platform type version */
  filters?: Filter[];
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

export const listImageBuildVersionsRequestSchema: Schema<ListImageBuildVersionsRequest> =
  s.object<ListImageBuildVersionsRequest>(
    {
      imageVersionArn: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
