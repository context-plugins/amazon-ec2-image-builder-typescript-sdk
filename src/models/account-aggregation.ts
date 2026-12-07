import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityCountsSchema, type SeverityCounts } from "./severity-counts.js";

export type AccountAggregation = {
  /** Identifies the account that owns the aggregated resource findings. */
  accountId?: string;
  severityCounts?: SeverityCounts;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountAggregationSchema: Schema<AccountAggregation> = s.object<AccountAggregation>(
  {
    accountId: s.optional(s.string()),
    severityCounts: s.optional(s.lazy(() => severityCountsSchema)),
  },
  { additionalProperties: s.json() },
);
