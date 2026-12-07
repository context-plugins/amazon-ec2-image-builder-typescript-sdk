import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceMetadataOptionsSchema, type InstanceMetadataOptions } from "./instance-metadata-options.js";
import { loggingSchema, type Logging } from "./logging.js";
import {
  parentInstanceConfigurationSchema,
  type ParentInstanceConfiguration,
} from "./parent-instance-configuration.js";
import { placementSchema, type Placement } from "./placement.js";

export type CreateInfrastructureConfigurationRequest = {
  /**
   * The name of the infrastructure configuration. Infrastructure configuration names must be unique
   * to your account in each Amazon Web Services Region. Image Builder generates the infrastructure
   * configuration ARN from a normalized form of the name, so names that differ only in case,
   * spaces, or underscores count as the same name.
   */
  name: string;
  /** The description of the infrastructure configuration. */
  description?: string;
  /**
   * The instance types of the infrastructure configuration. You can specify one or more instance
   * types to use for this build. Image Builder picks one of these instance types based on
   * availability. If you don't specify instance types, Image Builder selects compatible instance
   * types automatically. If you specify a Dedicated Host, Image Builder uses only instance types
   * that the host supports.
   */
  instanceTypes?: string[];
  /**
   * The instance profile to associate with the instance used to customize your Amazon EC2 AMI. The
   * instance profile must exist in your account.
   */
  instanceProfileName: string;
  /**
   * The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.
   */
  securityGroupIds?: string[];
  /**
   * The subnet ID in which to place the instance used to customize your Amazon EC2 AMI. If you
   * specify subnetId, you must also specify one or more security group IDs in securityGroupIds.
   * Otherwise, the request fails.
   */
  subnetId?: string;
  logging?: Logging;
  /**
   * The key pair of the infrastructure configuration. You can use this to log on to and debug the
   * instance used to create your image.
   */
  keyPair?: string;
  /**
   * Specifies whether to terminate the instance on failure. Set to false if you want Image Builder
   * to retain the instance used to configure your AMI if the build or test phase of your workflow
   * fails. Defaults to true.
   */
  terminateInstanceOnFailure?: boolean;
  /**
   * Specifies whether Image Builder terminates build and test instances when image creation ends
   * without a failure (success, cancellation, or expiration). Defaults to true.
   */
  terminateInstanceOnCompletion?: boolean;
  /**
   * The Amazon Resource Name (ARN) of the SNS topic to which Image Builder sends image build event
   * notifications. Specify a standard topic. Image Builder doesn't support FIFO topics. Image
   * Builder validates the topic when you create or update the configuration. You must have
   * permission to publish to the topic. EC2 Image Builder can't send notifications to SNS topics
   * that are encrypted using keys from other accounts. If your SNS topic is encrypted, the key must
   * be owned by the same account that owns your Image Builder resources.
   */
  snsTopicArn?: string;
  /**
   * The metadata tags to assign to the Amazon EC2 instance that Image Builder launches during the
   * build process. Tags are formatted as key value pairs. Tag keys can't begin with aws: or match
   * one of the following reserved keys: CreatedBy, Ec2ImageBuilderArn, Name, or Tags.
   */
  resourceTags?: Record<string, string>;
  instanceMetadataOptions?: InstanceMetadataOptions;
  /**
   * The metadata tags to assign to the infrastructure configuration resource that Image Builder
   * creates as output. Tags are formatted as key value pairs.
   */
  tags?: Record<string, string>;
  placement?: Placement;
  parentInstance?: ParentInstanceConfiguration;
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

export const createInfrastructureConfigurationRequestSchema: Schema<CreateInfrastructureConfigurationRequest> =
  s.object<CreateInfrastructureConfigurationRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      instanceTypes: s.optional(s.array(s.string())),
      instanceProfileName: s.string(),
      securityGroupIds: s.optional(s.array(s.string())),
      subnetId: s.optional(s.string()),
      logging: s.optional(s.lazy(() => loggingSchema)),
      keyPair: s.optional(s.string()),
      terminateInstanceOnFailure: s.optional(s.boolean()),
      terminateInstanceOnCompletion: s.optional(s.boolean()),
      snsTopicArn: s.optional(s.string()),
      resourceTags: s.optional(s.record(s.string(), s.string())),
      instanceMetadataOptions: s.optional(s.lazy(() => instanceMetadataOptionsSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      placement: s.optional(s.lazy(() => placementSchema)),
      parentInstance: s.optional(s.lazy(() => parentInstanceConfigurationSchema)),
      clientToken: s.string(),
      dryRun: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
