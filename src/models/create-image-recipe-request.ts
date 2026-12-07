import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  additionalInstanceConfigurationSchema,
  type AdditionalInstanceConfiguration,
} from "./additional-instance-configuration.js";
import { componentConfigurationSchema, type ComponentConfiguration } from "./component-configuration.js";
import {
  instanceBlockDeviceMappingSchema,
  type InstanceBlockDeviceMapping,
} from "./instance-block-device-mapping.js";

export type CreateImageRecipeRequest = {
  /**
   * The name of the image recipe. The recipe name, combined with the semantic version, must be
   * unique to your account in each Amazon Web Services Region. Image Builder generates the image
   * recipe ARN from a normalized form of the name, so names that differ only in case, spaces, or
   * underscores count as the same name.
   */
  name: string;
  /** The description of the image recipe. */
  description?: string;
  /**
   * The semantic version of the image recipe. This version follows the semantic version syntax. The
   * semantic version has four nodes: ../. You can assign values for the first three, and can filter
   * on all of them. Assignment: For the first three nodes, you can assign any positive integer
   * value, including zero. The upper limit is 2^30-1, or 1073741823, for each node. Image Builder
   * automatically assigns the build number to the fourth node. Patterns: You can use any numeric
   * pattern that adheres to the assignment requirements for the nodes that you can assign. For
   * example, you might choose a software ve
   */
  semanticVersion: string;
  /**
   * The components included in the image recipe. Components are optional. A recipe with no
   * components bakes the base image without additional customization. You can specify each
   * component only one time in a recipe. Components with a status of DEPRECATED or DISABLED can't
   * be added to new recipes.
   */
  components?: ComponentConfiguration[];
  /**
   * The base image for customizations specified in the image recipe. You can specify the parent
   * image using one of the following options: AMI ID Image Builder image Amazon Resource Name (ARN)
   * Amazon Web Services Systems Manager (SSM) Parameter Store Parameter, prefixed by ssm:, followed
   * by the parameter name or ARN. Amazon Web Services Marketplace product ID If you enter an AMI ID
   * or an SSM parameter that contains the AMI ID, you must have access to the AMI. The AMI must
   * also be in the Region where you're creating the recipe.
   */
  parentImage: string;
  /**
   * The block device mappings that Image Builder applies to the build instance and the output AMI.
   * For example, you can override the size of the base image's root volume or attach additional EBS
   * volumes.
   */
  blockDeviceMappings?: InstanceBlockDeviceMapping[];
  /** The tags of the image recipe. */
  tags?: Record<string, string>;
  /**
   * The working directory used during build and test workflows. If you don't specify a working
   * directory, Image Builder uses /tmp for Linux and macOS build instances, and C:/ for Windows
   * build instances.
   */
  workingDirectory?: string;
  additionalInstanceConfiguration?: AdditionalInstanceConfiguration;
  /**
   * Tags that are applied to the AMI that Image Builder creates during the Build phase prior to
   * image distribution.
   */
  amiTags?: Record<string, string>;
  /**
   * The AMI watermark names to attach to the output AMI from this recipe. AMI watermarks are
   * lineage markers. They automatically propagate to derivative AMIs when the source AMI is copied
   * or distributed across Regions or accounts. AMI watermarks are supported only for image recipes.
   * AMIs with watermarks cannot be made public.
   */
  amiWatermarks?: string[];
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

export const createImageRecipeRequestSchema: Schema<CreateImageRecipeRequest> =
  s.object<CreateImageRecipeRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      semanticVersion: s.string(),
      components: s.optional(s.array(s.lazy(() => componentConfigurationSchema))),
      parentImage: s.string(),
      blockDeviceMappings: s.optional(s.array(s.lazy(() => instanceBlockDeviceMappingSchema))),
      tags: s.optional(s.record(s.string(), s.string())),
      workingDirectory: s.optional(s.string()),
      additionalInstanceConfiguration: s.optional(s.lazy(() => additionalInstanceConfigurationSchema)),
      amiTags: s.optional(s.record(s.string(), s.string())),
      amiWatermarks: s.optional(s.array(s.string())),
      clientToken: s.string(),
      dryRun: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
