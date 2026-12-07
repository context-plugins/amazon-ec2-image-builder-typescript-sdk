import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceMetadataOptionsSchema, type InstanceMetadataOptions } from "./instance-metadata-options.js";
import { loggingSchema, type Logging } from "./logging.js";
import {
  parentInstanceConfigurationSchema,
  type ParentInstanceConfiguration,
} from "./parent-instance-configuration.js";
import { placementSchema, type Placement } from "./placement.js";

export type InfrastructureConfiguration = {
  /** The Amazon Resource Name (ARN) of the infrastructure configuration. */
  arn?: string;
  /** The name of the infrastructure configuration. */
  name?: string;
  /** The description of the infrastructure configuration. */
  description?: string;
  /** The instance types of the infrastructure configuration. */
  instanceTypes?: string[];
  /** The instance profile of the infrastructure configuration. */
  instanceProfileName?: string;
  /** The security group IDs of the infrastructure configuration. */
  securityGroupIds?: string[];
  /** The subnet ID of the infrastructure configuration. */
  subnetId?: string;
  logging?: Logging;
  /** The Amazon EC2 key pair of the infrastructure configuration. */
  keyPair?: string;
  /**
   * Indicates whether Image Builder terminates the build and test instances when the image build
   * fails. When false, Image Builder retains the instance so that you can debug it.
   */
  terminateInstanceOnFailure?: boolean;
  /**
   * The Amazon Resource Name (ARN) of the SNS topic to which Image Builder sends image build event
   * notifications. Specify a standard topic. Image Builder doesn't support FIFO topics. EC2 Image
   * Builder can't send notifications to SNS topics that are encrypted using keys from other
   * accounts. If your SNS topic is encrypted, the key must be owned by the same account that owns
   * your Image Builder resources.
   */
  snsTopicArn?: string;
  /** The date on which the infrastructure configuration was created. */
  dateCreated?: string;
  /** The date on which the infrastructure configuration was last updated. */
  dateUpdated?: string;
  /**
   * The metadata tags assigned to the Amazon EC2 build and test instances that Image Builder
   * launches during image creation.
   */
  resourceTags?: Record<string, string>;
  instanceMetadataOptions?: InstanceMetadataOptions;
  /** The tags of the infrastructure configuration. */
  tags?: Record<string, string>;
  placement?: Placement;
  /**
   * Specifies whether Image Builder terminates build and test instances when image creation ends
   * without a failure.
   */
  terminateInstanceOnCompletion?: boolean;
  parentInstance?: ParentInstanceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const infrastructureConfigurationSchema: Schema<InfrastructureConfiguration> =
  s.object<InfrastructureConfiguration>(
    {
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      instanceTypes: s.optional(s.array(s.string())),
      instanceProfileName: s.optional(s.string()),
      securityGroupIds: s.optional(s.array(s.string())),
      subnetId: s.optional(s.string()),
      logging: s.optional(s.lazy(() => loggingSchema)),
      keyPair: s.optional(s.string()),
      terminateInstanceOnFailure: s.optional(s.boolean()),
      snsTopicArn: s.optional(s.string()),
      dateCreated: s.optional(s.string()),
      dateUpdated: s.optional(s.string()),
      resourceTags: s.optional(s.record(s.string(), s.string())),
      instanceMetadataOptions: s.optional(s.lazy(() => instanceMetadataOptionsSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      placement: s.optional(s.lazy(() => placementSchema)),
      terminateInstanceOnCompletion: s.optional(s.boolean()),
      parentInstance: s.optional(s.lazy(() => parentInstanceConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
