import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import { ownerSchema, type Owner } from "./owner.js";

export type ListComponentsRequest = {
  /**
   * Filters results based on the type of owner for the component. By default, this request returns
   * a list of components that your account owns. To see results for other types of owners, you can
   * specify components that Amazon manages, components from the Amazon Web Services Marketplace,
   * third party components, or components that other accounts have shared with you.
   */
  owner?: Owner;
  /**
   * Use the following filters to streamline results: description name platform productCodes status
   * supportedOsVersion type version
   */
  filters?: Filter[];
  /**
   * Specifies whether to return one entry per component name, with all versions of each component
   * aggregated. Defaults to false, which returns one entry per component version. You can't combine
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listComponentsRequestSchema: Schema<ListComponentsRequest> = s.object<ListComponentsRequest>(
  {
    owner: s.optional(s.lazy(() => ownerSchema)),
    filters: s.optional(s.array(s.lazy(() => filterSchema))),
    byName: s.optional(s.boolean()),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
