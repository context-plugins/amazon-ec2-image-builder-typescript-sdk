import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  distributionConfigurationSummarySchema,
  type DistributionConfigurationSummary,
} from "./distribution-configuration-summary.js";

export type ListDistributionConfigurationsResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The list of distributions. */
  distributionConfigurationSummaryList?: DistributionConfigurationSummary[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDistributionConfigurationsResponseSchema: Schema<ListDistributionConfigurationsResponse> =
  s.object<ListDistributionConfigurationsResponse>(
    {
      requestId: s.optional(s.string()),
      distributionConfigurationSummaryList: s.optional(
        s.array(s.lazy(() => distributionConfigurationSummarySchema)),
      ),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
