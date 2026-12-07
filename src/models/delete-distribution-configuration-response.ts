import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDistributionConfigurationResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The Amazon Resource Name (ARN) of the distribution configuration that was deleted. */
  distributionConfigurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDistributionConfigurationResponseSchema: Schema<DeleteDistributionConfigurationResponse> =
  s.object<DeleteDistributionConfigurationResponse>(
    {
      requestId: s.optional(s.string()),
      distributionConfigurationArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
