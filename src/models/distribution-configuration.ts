import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { distributionSchema, type Distribution } from "./distribution.js";

export type DistributionConfiguration = {
  /** The Amazon Resource Name (ARN) of the distribution configuration. */
  arn?: string;
  /** The name of the distribution configuration. */
  name?: string;
  /** The description of the distribution configuration. */
  description?: string;
  /**
   * The distribution objects that apply Region-specific settings for the deployment of the image to
   * targeted Regions.
   */
  distributions?: Distribution[];
  /**
   * A property that Image Builder doesn't use. You can't set this property when you create or
   * update a distribution configuration, and it has no effect on distribution behavior.
   */
  timeoutMinutes: number;
  /** The date on which this distribution configuration was created. */
  dateCreated?: string;
  /** The date on which this distribution configuration was last updated. */
  dateUpdated?: string;
  /** The tags of the distribution configuration. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const distributionConfigurationSchema: Schema<DistributionConfiguration> =
  s.object<DistributionConfiguration>(
    {
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      distributions: s.optional(s.array(s.lazy(() => distributionSchema))),
      timeoutMinutes: s.int(),
      dateCreated: s.optional(s.string()),
      dateUpdated: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
