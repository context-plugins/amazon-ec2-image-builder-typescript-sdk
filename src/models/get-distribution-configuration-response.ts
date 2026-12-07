import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  distributionConfigurationSchema,
  type DistributionConfiguration,
} from "./distribution-configuration.js";

export type GetDistributionConfigurationResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  distributionConfiguration?: DistributionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDistributionConfigurationResponseSchema: Schema<GetDistributionConfigurationResponse> =
  s.object<GetDistributionConfigurationResponse>(
    {
      requestId: s.optional(s.string()),
      distributionConfiguration: s.optional(s.lazy(() => distributionConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
