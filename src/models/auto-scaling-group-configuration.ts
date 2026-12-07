import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutoScalingGroupConfiguration = {
  /**
   * The name of the Auto Scaling group, in the same account and Amazon Web Services Region as the
   * infrastructure configuration. To specify a group, you must have permissions to describe it.
   */
  name: string;
  /**
   * The number of seconds that Image Builder waits for an instance to become available in the group
   * before the build fails. If you set this value to 0 or omit it, the build fails as soon as the
   * group has no instance available.
   */
  capacityWaitTimeoutSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingGroupConfigurationSchema: Schema<AutoScalingGroupConfiguration> =
  s.object<AutoScalingGroupConfiguration>(
    {
      name: s.string(),
      capacityWaitTimeoutSeconds: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
