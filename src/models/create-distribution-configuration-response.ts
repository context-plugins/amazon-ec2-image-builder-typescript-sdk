import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDistributionConfigurationResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The client token that uniquely identifies the request. */
  clientToken?: string;
  /**
   * The Amazon Resource Name (ARN) of the distribution configuration that was created by this
   * request.
   */
  distributionConfigurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDistributionConfigurationResponseSchema: Schema<CreateDistributionConfigurationResponse> =
  s.object<CreateDistributionConfigurationResponse>(
    {
      requestId: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      distributionConfigurationArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
