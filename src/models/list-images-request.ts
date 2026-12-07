import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import {
  ownerEc2ImageBuilderListImagesApiSchema,
  type OwnerEc2ImageBuilderListImagesApi,
} from "./owner-ec2-image-builder-list-images-api.js";

export type ListImagesRequest = {
  /**
   * Filters the list to images owned by you, by Amazon, or shared with you by other accounts. By
   * default, only your account's images are returned.
   */
  owner?: OwnerEc2ImageBuilderListImagesApi;
  /** Use the following filters to streamline results: name osVersion platform type version */
  filters?: Filter[];
  /**
   * Specifies whether to return one entry per image name, with all versions of each image
   * aggregated. Defaults to false, which returns one entry per image version. You can't combine
   * this option with the version filter.
   */
  byName?: boolean;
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
   * Specifies whether to include deprecated Amazon-managed images in the results. Deprecated images
   * that you own are always returned. Defaults to false.
   */
  includeDeprecated?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImagesRequestSchema: Schema<ListImagesRequest> = s.object<ListImagesRequest>(
  {
    owner: s.optional(s.lazy(() => ownerEc2ImageBuilderListImagesApiSchema)),
    filters: s.optional(s.array(s.lazy(() => filterSchema))),
    byName: s.optional(s.boolean()),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    includeDeprecated: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
