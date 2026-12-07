import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { distributionSchema, type Distribution } from "./distribution.js";

export type UpdateDistributionConfigurationRequest = {
  /** The Amazon Resource Name (ARN) of the distribution configuration that you want to update. */
  distributionConfigurationArn: string;
  /** The description of the distribution configuration. */
  description?: string;
  /**
   * The distribution settings for the configuration. Each entry defines how output images are
   * distributed in one target Amazon Web Services Region. A Region can appear at most once in the
   * list. This list replaces the configuration's existing distributions entirely.
   */
  distributions: Distribution[];
  /**
   * A unique, case-sensitive identifier you provide to ensure that the operation runs no more than
   * one time. If you retry a request with the same client token, Image Builder returns the original
   * response without running the operation again. For more information, see Ensuring idempotency in
   * the Amazon EC2 API Reference.
   */
  clientToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDistributionConfigurationRequestSchema: Schema<UpdateDistributionConfigurationRequest> =
  s.object<UpdateDistributionConfigurationRequest>(
    {
      distributionConfigurationArn: s.string(),
      description: s.optional(s.string()),
      distributions: s.array(s.lazy(() => distributionSchema)),
      clientToken: s.string(),
    },
    { additionalProperties: s.json() },
  );
