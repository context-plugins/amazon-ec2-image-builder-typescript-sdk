import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  infrastructureConfigurationSchema,
  type InfrastructureConfiguration,
} from "./infrastructure-configuration.js";

export type GetInfrastructureConfigurationResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  infrastructureConfiguration?: InfrastructureConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInfrastructureConfigurationResponseSchema: Schema<GetInfrastructureConfigurationResponse> =
  s.object<GetInfrastructureConfigurationResponse>(
    {
      requestId: s.optional(s.string()),
      infrastructureConfiguration: s.optional(s.lazy(() => infrastructureConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
