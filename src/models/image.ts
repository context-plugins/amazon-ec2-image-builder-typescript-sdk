import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buildTypeSchema, type BuildType } from "./build-type.js";
import { containerRecipeSchema, type ContainerRecipe } from "./container-recipe.js";
import {
  distributionConfigurationSchema,
  type DistributionConfiguration,
} from "./distribution-configuration.js";
import {
  imageLoggingConfigurationSchema,
  type ImageLoggingConfiguration,
} from "./image-logging-configuration.js";
import { imageRecipeSchema, type ImageRecipe } from "./image-recipe.js";
import { imageScanStateSchema, type ImageScanState } from "./image-scan-state.js";
import {
  imageScanningConfigurationSchema,
  type ImageScanningConfiguration,
} from "./image-scanning-configuration.js";
import { imageSourceSchema, type ImageSource } from "./image-source.js";
import { imageStateSchema, type ImageState } from "./image-state.js";
import { imageTestsConfigurationSchema, type ImageTestsConfiguration } from "./image-tests-configuration.js";
import {
  infrastructureConfigurationSchema,
  type InfrastructureConfiguration,
} from "./infrastructure-configuration.js";
import { outputResourcesSchema, type OutputResources } from "./output-resources.js";
import { platformImageSchema, type PlatformImage } from "./platform-image.js";
import {
  typeEc2ImageBuilderGetimageApiSchema,
  type TypeEc2ImageBuilderGetimageApi,
} from "./type-ec2-image-builder-getimage-api.js";
import { workflowConfigurationSchema, type WorkflowConfiguration } from "./workflow-configuration.js";

export type Image = {
  /**
   * The Amazon Resource Name (ARN) of the image. Semantic versioning is included in each object's
   * Amazon Resource Name (ARN), at the level that applies to that object as follows: Versionless
   * ARNs and Name ARNs do not include specific values in any of the nodes. The nodes are either
   * left off entirely, or they are specified as wildcards, for example: x.x.x. Version ARNs have
   * only the first three nodes: .. Build version ARNs have all four nodes, and point to a specific
   * build for a specific version of an object.
   */
  arn?: string;
  /** Specifies whether this image produces an AMI or a container image. */
  type?: TypeEc2ImageBuilderGetimageApi;
  /** The name of the image. */
  name?: string;
  /**
   * The semantic version of the image. The semantic version has four nodes: ../. You can assign
   * values for the first three, and can filter on all of them. Assignment: For the first three
   * nodes, you can assign any positive integer value, including zero. The upper limit is 2^30-1, or
   * 1073741823, for each node. Image Builder automatically assigns the build number to the fourth
   * node. Patterns: You can use any numeric pattern that adheres to the assignment requirements for
   * the nodes that you can assign. For example, you might choose a software version pattern, such
   * as 1.0.0, or a date, such as 2021.01.
   */
  version?: string;
  /** The image operating system platform, such as Linux or Windows. */
  platform?: PlatformImage;
  /**
   * Indicates whether Image Builder collects additional information about the image, such as the
   * operating system (OS) version and package list.
   */
  enhancedImageMetadataEnabled?: boolean;
  /**
   * The operating system version for instances that launch from this image. For example, Amazon
   * Linux 2, Ubuntu 18, or Microsoft Windows Server 2019.
   */
  osVersion?: string;
  state?: ImageState;
  imageRecipe?: ImageRecipe;
  containerRecipe?: ContainerRecipe;
  /**
   * The name of the image pipeline that created this image. Image Builder doesn't return this field
   * for new images. Use sourcePipelineArn instead.
   */
  sourcePipelineName?: string;
  /**
   * The Amazon Resource Name (ARN) of the image pipeline that created this image. This field is
   * only present for images that a pipeline execution created.
   */
  sourcePipelineArn?: string;
  infrastructureConfiguration?: InfrastructureConfiguration;
  distributionConfiguration?: DistributionConfiguration;
  imageTestsConfiguration?: ImageTestsConfiguration;
  /** The date on which Image Builder created this image. */
  dateCreated?: string;
  outputResources?: OutputResources;
  /** The tags that apply to this image. */
  tags?: Record<string, string>;
  /**
   * Indicates the type of build that created this image. The build can be initiated in the
   * following ways: USER_INITIATED – A manual pipeline build request. SCHEDULED – A pipeline build
   * initiated by a cron expression in the Image Builder pipeline, or from EventBridge. IMPORT – A
   * VM import created the image to use as the base image for the recipe. IMPORT_ISO – An ISO disk
   * import created the image.
   */
  buildType?: BuildType;
  /** The origin of the base image that Image Builder used to build this image. */
  imageSource?: ImageSource;
  scanState?: ImageScanState;
  imageScanningConfiguration?: ImageScanningConfiguration;
  /** The time when deprecation occurs for an image resource. This can be a past or future date. */
  deprecationTime?: Date;
  /** Identifies the last runtime instance of the lifecycle policy to take action on the image. */
  lifecycleExecutionId?: string;
  /**
   * The name or Amazon Resource Name (ARN) for the IAM role you create that grants Image Builder
   * access to perform workflow actions.
   */
  executionRole?: string;
  /**
   * The build, test, and distribution workflow configurations that are associated with the image.
   */
  workflows?: WorkflowConfiguration[];
  loggingConfiguration?: ImageLoggingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageSchema: Schema<Image> = s.object<Image>(
  {
    arn: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeEc2ImageBuilderGetimageApiSchema)),
    name: s.optional(s.string()),
    version: s.optional(s.string()),
    platform: s.optional(s.lazy(() => platformImageSchema)),
    enhancedImageMetadataEnabled: s.optional(s.boolean()),
    osVersion: s.optional(s.string()),
    state: s.optional(s.lazy(() => imageStateSchema)),
    imageRecipe: s.optional(s.lazy(() => imageRecipeSchema)),
    containerRecipe: s.optional(s.lazy(() => containerRecipeSchema)),
    sourcePipelineName: s.optional(s.string()),
    sourcePipelineArn: s.optional(s.string()),
    infrastructureConfiguration: s.optional(s.lazy(() => infrastructureConfigurationSchema)),
    distributionConfiguration: s.optional(s.lazy(() => distributionConfigurationSchema)),
    imageTestsConfiguration: s.optional(s.lazy(() => imageTestsConfigurationSchema)),
    dateCreated: s.optional(s.string()),
    outputResources: s.optional(s.lazy(() => outputResourcesSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    buildType: s.optional(s.lazy(() => buildTypeSchema)),
    imageSource: s.optional(s.lazy(() => imageSourceSchema)),
    scanState: s.optional(s.lazy(() => imageScanStateSchema)),
    imageScanningConfiguration: s.optional(s.lazy(() => imageScanningConfigurationSchema)),
    deprecationTime: s.optional(s.dateTime()),
    lifecycleExecutionId: s.optional(s.string()),
    executionRole: s.optional(s.string()),
    workflows: s.optional(s.array(s.lazy(() => workflowConfigurationSchema))),
    loggingConfiguration: s.optional(s.lazy(() => imageLoggingConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
