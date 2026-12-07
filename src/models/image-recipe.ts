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
import { platformImageRecipeSchema, type PlatformImageRecipe } from "./platform-image-recipe.js";
import { typeImageRecipeSchema, type TypeImageRecipe } from "./type-image-recipe.js";

export type ImageRecipe = {
  /** The Amazon Resource Name (ARN) of the image recipe. */
  arn?: string;
  /**
   * The output image type. For an image recipe, this is always AMI. Container images are built from
   * container recipes, a separate resource. This field isn't currently returned in responses.
   */
  type?: TypeImageRecipe;
  /** The name of the image recipe. */
  name?: string;
  /** The description of the image recipe. */
  description?: string;
  /** The platform of the image recipe. */
  platform?: PlatformImageRecipe;
  /** The owner of the image recipe. */
  owner?: string;
  /** The version of the image recipe. */
  version?: string;
  /**
   * The components that are included in the image recipe. A recipe can contain a maximum of 20
   * build and test components in any combination, by default. This maximum is an adjustable quota.
   * For more information, see EC2 Image Builder endpoints and quotas in the Amazon Web Services
   * General Reference.
   */
  components?: ComponentConfiguration[];
  /**
   * The base image for customizations specified in the image recipe. You can specify the parent
   * image using one of the following options: AMI ID Image Builder image Amazon Resource Name (ARN)
   * Amazon Web Services Systems Manager (SSM) Parameter Store Parameter, prefixed by ssm:, followed
   * by the parameter name or ARN. Amazon Web Services Marketplace product ID
   */
  parentImage?: string;
  /** The block device mappings to apply when creating images from this recipe. */
  blockDeviceMappings?: InstanceBlockDeviceMapping[];
  /** The date on which this image recipe was created. */
  dateCreated?: string;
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
   * The AMI watermark names attached to the output AMI from this recipe. AMI watermarks are lineage
   * markers that automatically propagate to derivative AMIs when the source AMI is copied or
   * distributed.
   */
  amiWatermarks?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageRecipeSchema: Schema<ImageRecipe> = s.object<ImageRecipe>(
  {
    arn: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeImageRecipeSchema)),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    platform: s.optional(s.lazy(() => platformImageRecipeSchema)),
    owner: s.optional(s.string()),
    version: s.optional(s.string()),
    components: s.optional(s.array(s.lazy(() => componentConfigurationSchema))),
    parentImage: s.optional(s.string()),
    blockDeviceMappings: s.optional(s.array(s.lazy(() => instanceBlockDeviceMappingSchema))),
    dateCreated: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    workingDirectory: s.optional(s.string()),
    additionalInstanceConfiguration: s.optional(s.lazy(() => additionalInstanceConfigurationSchema)),
    amiTags: s.optional(s.record(s.string(), s.string())),
    amiWatermarks: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
