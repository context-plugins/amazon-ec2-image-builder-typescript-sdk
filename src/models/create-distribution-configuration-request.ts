import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { distributionSchema, type Distribution } from "./distribution.js";

export type CreateDistributionConfigurationRequest = {
  /**
   * The name of the distribution configuration. Distribution configuration names must be unique to
   * your account in each Amazon Web Services Region. Image Builder generates the distribution
   * configuration ARN from a normalized form of the name, so names that differ only in case,
   * spaces, or underscores count as the same name.
   */
  name: string;
  /** The description of the distribution configuration. */
  description?: string;
  /**
   * The distribution settings for the configuration. Each entry defines how output images are
   * distributed in one target Amazon Web Services Region. A Region can appear at most once in the
   * list.
   */
  distributions: Distribution[];
  /** The tags of the distribution configuration. */
  tags?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier you provide to ensure that the operation runs no more than
   * one time. If you retry a request with the same client token, Image Builder returns the original
   * response without running the operation again. For more information, see Ensuring idempotency in
   * the Amazon EC2 API Reference.
   */
  clientToken: string;
  /**
   * Validates the required permissions and request parameters without performing the operation. If
   * validation succeeds, the operation returns a DryRunOperationException error response.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDistributionConfigurationRequestSchema: Schema<CreateDistributionConfigurationRequest> =
  s.object<CreateDistributionConfigurationRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      distributions: s.array(s.lazy(() => distributionSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      clientToken: s.string(),
      dryRun: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
