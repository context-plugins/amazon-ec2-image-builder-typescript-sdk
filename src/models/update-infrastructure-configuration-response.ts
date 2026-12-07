import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateInfrastructureConfigurationResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The client token that uniquely identifies the request. */
  clientToken?: string;
  /**
   * The Amazon Resource Name (ARN) of the infrastructure configuration that was updated by this
   * request.
   */
  infrastructureConfigurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateInfrastructureConfigurationResponseSchema: Schema<UpdateInfrastructureConfigurationResponse> =
  s.object<UpdateInfrastructureConfigurationResponse>(
    {
      requestId: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      infrastructureConfigurationArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
