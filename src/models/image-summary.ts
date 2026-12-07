import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buildTypeSchema, type BuildType } from "./build-type.js";
import {
  imageLoggingConfigurationSchema,
  type ImageLoggingConfiguration,
} from "./image-logging-configuration.js";
import { imageSourceSchema, type ImageSource } from "./image-source.js";
import { imageStateSchema, type ImageState } from "./image-state.js";
import { outputResourcesSchema, type OutputResources } from "./output-resources.js";
import { platformImageSchema, type PlatformImage } from "./platform-image.js";
import {
  typeEc2ImageBuilderGetimageApiSchema,
  type TypeEc2ImageBuilderGetimageApi,
} from "./type-ec2-image-builder-getimage-api.js";

export type ImageSummary = {
  /** The Amazon Resource Name (ARN) of the image. */
  arn?: string;
  /** The name of the image. */
  name?: string;
  /** Specifies whether this image produces an AMI or a container image. */
  type?: TypeEc2ImageBuilderGetimageApi;
  /** The version of the image. */
  version?: string;
  /** The image operating system platform, such as Linux or Windows. */
  platform?: PlatformImage;
  /**
   * The operating system version of the instances that launch from this image. For example, Amazon
   * Linux 2, Ubuntu 18, or Microsoft Windows Server 2019.
   */
  osVersion?: string;
  state?: ImageState;
  /** The owner of the image. */
  owner?: string;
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
  /** The time when deprecation occurs for an image resource. This can be a past or future date. */
  deprecationTime?: Date;
  /** Identifies the last runtime instance of the lifecycle policy to take action on the image. */
  lifecycleExecutionId?: string;
  loggingConfiguration?: ImageLoggingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageSummarySchema: Schema<ImageSummary> = s.object<ImageSummary>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeEc2ImageBuilderGetimageApiSchema)),
    version: s.optional(s.string()),
    platform: s.optional(s.lazy(() => platformImageSchema)),
    osVersion: s.optional(s.string()),
    state: s.optional(s.lazy(() => imageStateSchema)),
    owner: s.optional(s.string()),
    dateCreated: s.optional(s.string()),
    outputResources: s.optional(s.lazy(() => outputResourcesSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    buildType: s.optional(s.lazy(() => buildTypeSchema)),
    imageSource: s.optional(s.lazy(() => imageSourceSchema)),
    deprecationTime: s.optional(s.dateTime()),
    lifecycleExecutionId: s.optional(s.string()),
    loggingConfiguration: s.optional(s.lazy(() => imageLoggingConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
