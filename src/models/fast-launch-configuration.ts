import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fastLaunchLaunchTemplateSpecificationSchema,
  type FastLaunchLaunchTemplateSpecification,
} from "./fast-launch-launch-template-specification.js";
import {
  fastLaunchSnapshotConfigurationSchema,
  type FastLaunchSnapshotConfiguration,
} from "./fast-launch-snapshot-configuration.js";

export type FastLaunchConfiguration = {
  /**
   * Specifies whether to enable Windows fast launch on the output AMI during distribution. A value
   * of false means Image Builder takes no fast-launch action for this configuration.
   */
  enabled: boolean;
  snapshotConfiguration?: FastLaunchSnapshotConfiguration;
  /** The maximum number of parallel instances that are launched for creating resources. */
  maxParallelLaunches?: number;
  launchTemplate?: FastLaunchLaunchTemplateSpecification;
  /** The owner account ID for the fast-launch enabled Windows AMI. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fastLaunchConfigurationSchema: Schema<FastLaunchConfiguration> =
  s.object<FastLaunchConfiguration>(
    {
      enabled: s.boolean(),
      snapshotConfiguration: s.optional(s.lazy(() => fastLaunchSnapshotConfigurationSchema)),
      maxParallelLaunches: s.optional(s.int()),
      launchTemplate: s.optional(s.lazy(() => fastLaunchLaunchTemplateSpecificationSchema)),
      accountId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
