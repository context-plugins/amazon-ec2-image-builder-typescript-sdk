import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import {
  ownerEc2ImageBuilderListcontainerrecipesApiSchema,
  type OwnerEc2ImageBuilderListcontainerrecipesApi,
} from "./owner-ec2-image-builder-listcontainerrecipes-api.js";

export type ListContainerRecipesRequest = {
  /**
   * Returns container recipes belonging to the specified owner, that have been shared with you. You
   * can omit this field to return container recipes belonging to your account. For container
   * recipes, the valid owner values are Self, Shared, and Amazon.
   */
  owner?: OwnerEc2ImageBuilderListcontainerrecipesApi;
  /** Use the following filters to streamline results: containerType name parentImage platform */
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

export const listContainerRecipesRequestSchema: Schema<ListContainerRecipesRequest> =
  s.object<ListContainerRecipesRequest>(
    {
      owner: s.optional(s.lazy(() => ownerEc2ImageBuilderListcontainerrecipesApiSchema)),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
