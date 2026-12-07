import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentConfigurationSchema, type ComponentConfiguration } from "./component-configuration.js";
import { containerTypeSchema, type ContainerType } from "./container-type.js";
import { instanceConfigurationSchema, type InstanceConfiguration } from "./instance-configuration.js";
import {
  platformEc2ImageBuilderGetcontainerrecipeApiSchema,
  type PlatformEc2ImageBuilderGetcontainerrecipeApi,
} from "./platform-ec2-image-builder-getcontainerrecipe-api.js";
import {
  targetContainerRepositorySchema,
  type TargetContainerRepository,
} from "./target-container-repository.js";

export type ContainerRecipe = {
  /**
   * The Amazon Resource Name (ARN) of the container recipe. Semantic versioning is included in each
   * object's Amazon Resource Name (ARN), at the level that applies to that object as follows:
   * Versionless ARNs and Name ARNs do not include specific values in any of the nodes. The nodes
   * are either left off entirely, or they are specified as wildcards, for example: x.x.x. Version
   * ARNs have only the first three nodes: .. Build version ARNs have all four nodes, and point to a
   * specific build for a specific version of an object.
   */
  arn?: string;
  /** Specifies the type of container, such as Docker. */
  containerType?: ContainerType;
  /** The name of the container recipe. */
  name?: string;
  /** The description of the container recipe. */
  description?: string;
  /**
   * The system platform for the container. Container recipes support only the Linux and Windows
   * platforms.
   */
  platform?: PlatformEc2ImageBuilderGetcontainerrecipeApi;
  /** The owner of the container recipe. */
  owner?: string;
  /**
   * The semantic version of the container recipe. The semantic version has four nodes: ../. You can
   * assign values for the first three, and can filter on all of them. Assignment: For the first
   * three nodes, you can assign any positive integer value, including zero. The upper limit is
   * 2^30-1, or 1073741823, for each node. Image Builder automatically assigns the build number to
   * the fourth node. Patterns: You can use any numeric pattern that adheres to the assignment
   * requirements for the nodes that you can assign. For example, you might choose a software
   * version pattern, such as 1.0.0, or a date, such
   */
  version?: string;
  /**
   * Build and test components that are included in the container recipe. A recipe can contain a
   * maximum of 20 build and test components in any combination, by default. This maximum is an
   * adjustable quota. For more information, see EC2 Image Builder endpoints and quotas in the
   * Amazon Web Services General Reference.
   */
  components?: ComponentConfiguration[];
  instanceConfiguration?: InstanceConfiguration;
  /**
   * The Dockerfile template that Image Builder uses to build the container image. The template can
   * include contextual variables that Image Builder replaces with build information at build time.
   * For the contextual variables that the template can include, see Create a new version of a
   * container recipe in the EC2 Image Builder User Guide.
   */
  dockerfileTemplateData?: string;
  /**
   * The KMS key that Image Builder uses to encrypt the recipe's Dockerfile template data at rest.
   * This can be either the Key ARN or the Alias ARN. For more information, see Key identifiers
   * (KeyId) in the Key Management Service Developer Guide. If you don't specify a key, Image
   * Builder encrypts the template data with a KMS key that Image Builder owns. This key isn't used
   * to encrypt the output container image.
   */
  kmsKeyId?: string;
  /**
   * Specifies whether the recipe's Dockerfile template data is encrypted at rest. Image Builder
   * encrypts all Dockerfile template data at rest, so this value is always true. This field is
   * retained for backward compatibility, and doesn't describe encryption of the output container
   * image.
   */
  encrypted?: boolean;
  /**
   * The base image for customizations specified in the container recipe. This can contain an Image
   * Builder image resource ARN or a container image URI, for example amazonlinux:latest.
   */
  parentImage?: string;
  /** The date when this container recipe was created. */
  dateCreated?: string;
  /** Tags that are attached to the container recipe. */
  tags?: Record<string, string>;
  /** The working directory for use during build and test workflows. */
  workingDirectory?: string;
  targetRepository?: TargetContainerRepository;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerRecipeSchema: Schema<ContainerRecipe> = s.object<ContainerRecipe>(
  {
    arn: s.optional(s.string()),
    containerType: s.optional(s.lazy(() => containerTypeSchema)),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    platform: s.optional(s.lazy(() => platformEc2ImageBuilderGetcontainerrecipeApiSchema)),
    owner: s.optional(s.string()),
    version: s.optional(s.string()),
    components: s.optional(s.array(s.lazy(() => componentConfigurationSchema))),
    instanceConfiguration: s.optional(s.lazy(() => instanceConfigurationSchema)),
    dockerfileTemplateData: s.optional(s.string()),
    kmsKeyId: s.optional(s.string()),
    encrypted: s.optional(s.boolean()),
    parentImage: s.optional(s.string()),
    dateCreated: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    workingDirectory: s.optional(s.string()),
    targetRepository: s.optional(s.lazy(() => targetContainerRepositorySchema)),
  },
  { additionalProperties: s.json() },
);
