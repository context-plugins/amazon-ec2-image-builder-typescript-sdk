import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { placementSchema, type Placement } from "./placement.js";

export type InfrastructureConfigurationSummary = {
  /** The Amazon Resource Name (ARN) of the infrastructure configuration. */
  arn?: string;
  /** The name of the infrastructure configuration. */
  name?: string;
  /** The description of the infrastructure configuration. */
  description?: string;
  /** The date on which the infrastructure configuration was created. */
  dateCreated?: string;
  /** The date on which the infrastructure configuration was last updated. */
  dateUpdated?: string;
  /**
   * The metadata tags assigned to the Amazon EC2 build and test instances that Image Builder
   * launches during image creation.
   */
  resourceTags?: Record<string, string>;
  /** The tags of the infrastructure configuration. */
  tags?: Record<string, string>;
  /** The instance types of the infrastructure configuration. */
  instanceTypes?: string[];
  /** The instance profile of the infrastructure configuration. */
  instanceProfileName?: string;
  placement?: Placement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const infrastructureConfigurationSummarySchema: Schema<InfrastructureConfigurationSummary> =
  s.object<InfrastructureConfigurationSummary>(
    {
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      dateCreated: s.optional(s.string()),
      dateUpdated: s.optional(s.string()),
      resourceTags: s.optional(s.record(s.string(), s.string())),
      tags: s.optional(s.record(s.string(), s.string())),
      instanceTypes: s.optional(s.array(s.string())),
      instanceProfileName: s.optional(s.string()),
      placement: s.optional(s.lazy(() => placementSchema)),
    },
    { additionalProperties: s.json() },
  );
