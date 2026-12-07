import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerTypeEc2ImageBuilderListcontainerrecipesApiSchema,
  type ContainerTypeEc2ImageBuilderListcontainerrecipesApi,
} from "./container-type-ec2-image-builder-listcontainerrecipes-api.js";
import {
  platformEc2ImageBuilderGetcontainerrecipeApiSchema,
  type PlatformEc2ImageBuilderGetcontainerrecipeApi,
} from "./platform-ec2-image-builder-getcontainerrecipe-api.js";

export type ContainerRecipeSummary = {
  /** The Amazon Resource Name (ARN) of the container recipe. */
  arn?: string;
  /** Specifies the type of container, such as "Docker". */
  containerType?: ContainerTypeEc2ImageBuilderListcontainerrecipesApi;
  /** The name of the container recipe. */
  name?: string;
  /**
   * The system platform for the container. Container recipes support only the Linux and Windows
   * platforms.
   */
  platform?: PlatformEc2ImageBuilderGetcontainerrecipeApi;
  /** The owner of the container recipe. */
  owner?: string;
  /** The base image for the container recipe. */
  parentImage?: string;
  /** The date when this container recipe was created. */
  dateCreated?: string;
  /**
   * The base image for a container build and test instance. This can contain an AMI ID or it can
   * specify an Amazon Web Services Systems Manager (SSM) Parameter Store Parameter, prefixed by
   * ssm:, followed by the parameter name or ARN. If not specified, Image Builder uses the
   * appropriate ECS-optimized AMI as a base image.
   */
  instanceImage?: string;
  /** Tags that are attached to the container recipe. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerRecipeSummarySchema: Schema<ContainerRecipeSummary> = s.object<ContainerRecipeSummary>(
  {
    arn: s.optional(s.string()),
    containerType: s.optional(s.lazy(() => containerTypeEc2ImageBuilderListcontainerrecipesApiSchema)),
    name: s.optional(s.string()),
    platform: s.optional(s.lazy(() => platformEc2ImageBuilderGetcontainerrecipeApiSchema)),
    owner: s.optional(s.string()),
    parentImage: s.optional(s.string()),
    dateCreated: s.optional(s.string()),
    instanceImage: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
