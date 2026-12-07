import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteInfrastructureConfigurationResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The Amazon Resource Name (ARN) of the infrastructure configuration that was deleted. */
  infrastructureConfigurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteInfrastructureConfigurationResponseSchema: Schema<DeleteInfrastructureConfigurationResponse> =
  s.object<DeleteInfrastructureConfigurationResponse>(
    {
      requestId: s.optional(s.string()),
      infrastructureConfigurationArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
