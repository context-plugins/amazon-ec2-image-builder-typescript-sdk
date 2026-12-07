import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageLoggingConfigurationSchema,
  type ImageLoggingConfiguration,
} from "./image-logging-configuration.js";
import {
  imageScanningConfigurationSchema,
  type ImageScanningConfiguration,
} from "./image-scanning-configuration.js";
import { imageTestsConfigurationSchema, type ImageTestsConfiguration } from "./image-tests-configuration.js";
import { workflowConfigurationSchema, type WorkflowConfiguration } from "./workflow-configuration.js";

export type CreateImageRequest = {
  /**
   * The Amazon Resource Name (ARN) of the image recipe that defines how images are configured,
   * tested, and assessed. You must specify either this property or containerRecipeArn, but not
   * both.
   */
  imageRecipeArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the container recipe that defines how images are configured
   * and tested. You must specify either this property or imageRecipeArn, but not both.
   */
  containerRecipeArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the distribution configuration that defines and configures
   * the outputs of the image build. If you don't specify a distribution configuration, Image
   * Builder creates the output image only in the account and Amazon Web Services Region where the
   * build runs.
   */
  distributionConfigurationArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the infrastructure configuration that defines the environment
   * in which your image will be built and tested.
   */
  infrastructureConfigurationArn: string;
  imageTestsConfiguration?: ImageTestsConfiguration;
  /**
   * Specifies whether to collect additional information about the image being created, including
   * the operating system (OS) version and package list. Defaults to true.
   */
  enhancedImageMetadataEnabled?: boolean;
  /** The tags of the image. */
  tags?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier you provide to ensure that the operation runs no more than
   * one time. If you retry a request with the same client token, Image Builder returns the original
   * response without running the operation again. For more information, see Ensuring idempotency in
   * the Amazon EC2 API Reference.
   */
  clientToken: string;
  imageScanningConfiguration?: ImageScanningConfiguration;
  /**
   * The array of workflow configuration objects for the build. If you specify workflows, they
   * replace the default workflows that Image Builder otherwise runs for the build, and you must
   * also provide an executionRole.
   */
  workflows?: WorkflowConfiguration[];
  /**
   * The name or Amazon Resource Name (ARN) for the IAM role you create that grants Image Builder
   * access to perform workflow actions. This property is required if you specify workflows. If you
   * don't provide a role, Image Builder uses the Image Builder service-linked role in your account,
   * and creates it if it doesn't exist.
   */
  executionRole?: string;
  loggingConfiguration?: ImageLoggingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createImageRequestSchema: Schema<CreateImageRequest> = s.object<CreateImageRequest>(
  {
    imageRecipeArn: s.optional(s.string()),
    containerRecipeArn: s.optional(s.string()),
    distributionConfigurationArn: s.optional(s.string()),
    infrastructureConfigurationArn: s.string(),
    imageTestsConfiguration: s.optional(s.lazy(() => imageTestsConfigurationSchema)),
    enhancedImageMetadataEnabled: s.optional(s.boolean()),
    tags: s.optional(s.record(s.string(), s.string())),
    clientToken: s.string(),
    imageScanningConfiguration: s.optional(s.lazy(() => imageScanningConfigurationSchema)),
    workflows: s.optional(s.array(s.lazy(() => workflowConfigurationSchema))),
    executionRole: s.optional(s.string()),
    loggingConfiguration: s.optional(s.lazy(() => imageLoggingConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
