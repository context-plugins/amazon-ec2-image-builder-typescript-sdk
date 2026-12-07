import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceBlockDeviceMappingSchema,
  type InstanceBlockDeviceMapping,
} from "./instance-block-device-mapping.js";

export type InstanceConfiguration = {
  /**
   * The base image for a container build and test instance. This can contain an AMI ID or it can
   * specify an Amazon Web Services Systems Manager (SSM) Parameter Store Parameter, prefixed by
   * ssm:, followed by the parameter name or ARN. If not specified, Image Builder uses the
   * appropriate ECS-optimized AMI as a base image.
   */
  image?: string;
  /**
   * Defines the block device mappings for the EC2 instance that Image Builder launches to build and
   * test your container image.
   */
  blockDeviceMappings?: InstanceBlockDeviceMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceConfigurationSchema: Schema<InstanceConfiguration> = s.object<InstanceConfiguration>(
  {
    image: s.optional(s.string()),
    blockDeviceMappings: s.optional(s.array(s.lazy(() => instanceBlockDeviceMappingSchema))),
  },
  { additionalProperties: s.json() },
);
