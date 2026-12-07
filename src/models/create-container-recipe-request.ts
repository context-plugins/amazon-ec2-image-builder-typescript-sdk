import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentConfigurationSchema, type ComponentConfiguration } from "./component-configuration.js";
import { instanceConfigurationSchema, type InstanceConfiguration } from "./instance-configuration.js";
import { platformOverrideSchema, type PlatformOverride } from "./platform-override.js";
import {
  targetContainerRepositorySchema,
  type TargetContainerRepository,
} from "./target-container-repository.js";

export type CreateContainerRecipeRequest = {
  /** The type of container to create. @default "DOCKER" */
  containerType?: "DOCKER";
  /**
   * The name of the container recipe. The recipe name, combined with the semantic version, must be
   * unique to your account in each Amazon Web Services Region. Image Builder generates the
   * container recipe ARN from a normalized form of the name, so names that differ only in case,
   * spaces, or underscores count as the same name.
   */
  name: string;
  /** The description of the container recipe. */
  description?: string;
  /**
   * The semantic version of the container recipe. This version follows the semantic version syntax.
   * The semantic version has four nodes: ../. You can assign values for the first three, and can
   * filter on all of them. Assignment: For the first three nodes, you can assign any positive
   * integer value, including zero. The upper limit is 2^30-1, or 1073741823, for each node. Image
   * Builder automatically assigns the build number to the fourth node. Patterns: You can use any
   * numeric pattern that adheres to the assignment requirements for the nodes that you can assign.
   * For example, you might choose a softwar
   */
  semanticVersion: string;
  /**
   * The components included in the container recipe. You can specify each component only one time
   * in a recipe.
   */
  components?: ComponentConfiguration[];
  instanceConfiguration?: InstanceConfiguration;
  /**
   * The Dockerfile template used to build your image, as an inline data blob. You must specify
   * exactly one of the dockerfileTemplateData or dockerfileTemplateUri properties. For the
   * contextual variables that the template can include, see Create a new version of a container
   * recipe in the EC2 Image Builder User Guide.
   */
  dockerfileTemplateData?: string;
  /**
   * The Amazon S3 URI for the Dockerfile template that is used to build your container image. You
   * must have permission to read the object. Image Builder reads the object once, when it creates
   * the recipe, and stores its content in the recipe. Later changes to the S3 object don't affect
   * the recipe. You must specify exactly one of the dockerfileTemplateData or dockerfileTemplateUri
   * properties.
   */
  dockerfileTemplateUri?: string;
  /**
   * Specifies the operating system platform when you use a custom base image. Container recipes
   * support only the Linux and Windows platforms.
   */
  platformOverride?: PlatformOverride;
  /**
   * Specifies the operating system version for the base image. Use this property only when the base
   * image is a container image from a registry. When the base image is an Image Builder image, the
   * operating system version comes from the parent image.
   */
  imageOsVersionOverride?: string;
  /**
   * The base image for the container recipe. This can be an Image Builder image resource ARN or a
   * container image URI from a registry, for example amazonlinux:latest.
   */
  parentImage: string;
  /** Tags that are attached to the container recipe. */
  tags?: Record<string, string>;
  /** The working directory for use during build and test workflows. */
  workingDirectory?: string;
  targetRepository: TargetContainerRepository;
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies which KMS key is used to encrypt the
   * Dockerfile template. This can be either the Key ARN or the Alias ARN. For more information, see
   * Key identifiers (KeyId) in the Key Management Service Developer Guide.
   */
  kmsKeyId?: string;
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

export const createContainerRecipeRequestSchema: Schema<CreateContainerRecipeRequest> =
  s.object<CreateContainerRecipeRequest>(
    {
      containerType: s.defaulted(s.literal("DOCKER"), "DOCKER"),
      name: s.string(),
      description: s.optional(s.string()),
      semanticVersion: s.string(),
      components: s.optional(s.array(s.lazy(() => componentConfigurationSchema))),
      instanceConfiguration: s.optional(s.lazy(() => instanceConfigurationSchema)),
      dockerfileTemplateData: s.optional(s.string()),
      dockerfileTemplateUri: s.optional(s.string()),
      platformOverride: s.optional(s.lazy(() => platformOverrideSchema)),
      imageOsVersionOverride: s.optional(s.string()),
      parentImage: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
      workingDirectory: s.optional(s.string()),
      targetRepository: targetContainerRepositorySchema,
      kmsKeyId: s.optional(s.string()),
      clientToken: s.string(),
      dryRun: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
