import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ListImageScanFindingAggregationsRequest = {
  filter?: Filter;
  /**
   * A token to specify where to start paginating. Use the nextToken value from a previously
   * truncated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImageScanFindingAggregationsRequestSchema: Schema<ListImageScanFindingAggregationsRequest> =
  s.object<ListImageScanFindingAggregationsRequest>(
    {
      filter: s.optional(s.lazy(() => filterSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
