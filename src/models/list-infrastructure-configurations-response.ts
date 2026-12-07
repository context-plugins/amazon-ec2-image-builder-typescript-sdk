import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  infrastructureConfigurationSummarySchema,
  type InfrastructureConfigurationSummary,
} from "./infrastructure-configuration-summary.js";

export type ListInfrastructureConfigurationsResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The list of infrastructure configurations. */
  infrastructureConfigurationSummaryList?: InfrastructureConfigurationSummary[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInfrastructureConfigurationsResponseSchema: Schema<ListInfrastructureConfigurationsResponse> =
  s.object<ListInfrastructureConfigurationsResponse>(
    {
      requestId: s.optional(s.string()),
      infrastructureConfigurationSummaryList: s.optional(
        s.array(s.lazy(() => infrastructureConfigurationSummarySchema)),
      ),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
