import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import {
  ownerEc2ImageBuilderOperationsApiSchema,
  type OwnerEc2ImageBuilderOperationsApi,
} from "./owner-ec2-image-builder-operations-api.js";

export type ListWorkflowsRequest = {
  /**
   * Filters results based on the workflow owner. By default, this request returns the workflows
   * that your account owns (Self). Specify Amazon to list the workflows that Image Builder manages.
   * Image Builder rejects the Shared and ThirdParty owner values for workflows, and AWSMarketplace
   * returns no results.
   */
  owner?: OwnerEc2ImageBuilderOperationsApi;
  /**
   * Filters to narrow the list of workflows. You can filter on name, version, description, and
   * type.
   */
  filters?: Filter[];
  /**
   * Specifies whether to return one entry per workflow name, with all versions of each workflow
   * aggregated. Defaults to false, which returns one entry per workflow version. You can't combine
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

export const listWorkflowsRequestSchema: Schema<ListWorkflowsRequest> = s.object<ListWorkflowsRequest>(
  {
    owner: s.optional(s.lazy(() => ownerEc2ImageBuilderOperationsApiSchema)),
    filters: s.optional(s.array(s.lazy(() => filterSchema))),
    byName: s.optional(s.boolean()),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
