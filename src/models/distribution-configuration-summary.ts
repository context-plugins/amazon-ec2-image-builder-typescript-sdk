import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DistributionConfigurationSummary = {
  /** The Amazon Resource Name (ARN) of the distribution configuration. */
  arn?: string;
  /** The name of the distribution configuration. */
  name?: string;
  /** The description of the distribution configuration. */
  description?: string;
  /** The date on which the distribution configuration was created. */
  dateCreated?: string;
  /** The date on which the distribution configuration was updated. */
  dateUpdated?: string;
  /** The tags associated with the distribution configuration. */
  tags?: Record<string, string>;
  /** A list of the Regions that the distribution configuration distributes images to. */
  regions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const distributionConfigurationSummarySchema: Schema<DistributionConfigurationSummary> =
  s.object<DistributionConfigurationSummary>(
    {
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      dateCreated: s.optional(s.string()),
      dateUpdated: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      regions: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
