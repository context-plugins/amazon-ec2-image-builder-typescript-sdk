import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buildTypeSchema, type BuildType } from "./build-type.js";
import { imageSourceSchema, type ImageSource } from "./image-source.js";
import {
  platformEc2ImageBuilderListImagesApiSchema,
  type PlatformEc2ImageBuilderListImagesApi,
} from "./platform-ec2-image-builder-list-images-api.js";
import {
  typeEc2ImageBuilderGetimageApiSchema,
  type TypeEc2ImageBuilderGetimageApi,
} from "./type-ec2-image-builder-getimage-api.js";

export type ImageVersion = {
  /**
   * The Amazon Resource Name (ARN) of a specific version of an Image Builder image. Semantic
   * versioning is included in each object's Amazon Resource Name (ARN), at the level that applies
   * to that object as follows: Versionless ARNs and Name ARNs do not include specific values in any
   * of the nodes. The nodes are either left off entirely, or they are specified as wildcards, for
   * example: x.x.x. Version ARNs have only the first three nodes: .. Build version ARNs have all
   * four nodes, and point to a specific build for a specific version of an object.
   */
  arn?: string;
  /** The name of this specific version of an Image Builder image. */
  name?: string;
  /** Specifies whether this image produces an AMI or a container image. */
  type?: TypeEc2ImageBuilderGetimageApi;
  /**
   * The semantic version of the image. This version follows the semantic version syntax. The
   * semantic version has four nodes: ../. You can assign values for the first three, and can filter
   * on all of them. Assignment: For the first three nodes, you can assign any positive integer
   * value, including zero. The upper limit is 2^30-1, or 1073741823, for each node. Image Builder
   * automatically assigns the build number to the fourth node. Patterns: You can use any numeric
   * pattern that adheres to the assignment requirements for the nodes that you can assign. For
   * example, you might choose a software version p
   */
  version?: string;
  /** The operating system platform of the image version, for example "Windows" or "Linux". */
  platform?: PlatformEc2ImageBuilderListImagesApi;
  /**
   * The operating system version of the image. For example, Amazon Linux 2023 or Microsoft Windows
   * Server 2022.
   */
  osVersion?: string;
  /** The owner of the image version. */
  owner?: string;
  /** The date on which this specific version of the Image Builder image was created. */
  dateCreated?: string;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageVersionSchema: Schema<ImageVersion> = s.object<ImageVersion>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeEc2ImageBuilderGetimageApiSchema)),
    version: s.optional(s.string()),
    platform: s.optional(s.lazy(() => platformEc2ImageBuilderListImagesApiSchema)),
    osVersion: s.optional(s.string()),
    owner: s.optional(s.string()),
    dateCreated: s.optional(s.string()),
    buildType: s.optional(s.lazy(() => buildTypeSchema)),
    imageSource: s.optional(s.lazy(() => imageSourceSchema)),
  },
  { additionalProperties: s.json() },
);
