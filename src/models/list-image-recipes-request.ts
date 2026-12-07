import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import {
  ownerEc2ImageBuilderListimagerecipesApiSchema,
  type OwnerEc2ImageBuilderListimagerecipesApi,
} from "./owner-ec2-image-builder-listimagerecipes-api.js";

export type ListImageRecipesRequest = {
  /**
   * You can specify the recipe owner to filter results by that owner. By default, this request will
   * only show image recipes owned by your account. To filter by a different owner, specify one of
   * the Valid Values that are listed for this parameter.
   */
  owner?: OwnerEc2ImageBuilderListimagerecipesApi;
  /** Use the following filters to streamline results: name parentImage platform */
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

export const listImageRecipesRequestSchema: Schema<ListImageRecipesRequest> =
  s.object<ListImageRecipesRequest>(
    {
      owner: s.optional(s.lazy(() => ownerEc2ImageBuilderListimagerecipesApiSchema)),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
