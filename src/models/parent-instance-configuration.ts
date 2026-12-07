import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingGroupConfigurationSchema,
  type AutoScalingGroupConfiguration,
} from "./auto-scaling-group-configuration.js";

export type ParentInstanceConfiguration = {
  autoScalingGroup: AutoScalingGroupConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parentInstanceConfigurationSchema: Schema<ParentInstanceConfiguration> =
  s.object<ParentInstanceConfiguration>(
    {
      autoScalingGroup: autoScalingGroupConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
