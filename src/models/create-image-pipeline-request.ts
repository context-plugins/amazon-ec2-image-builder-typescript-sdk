import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageScanningConfigurationSchema,
  type ImageScanningConfiguration,
} from "./image-scanning-configuration.js";
import { imageTestsConfigurationSchema, type ImageTestsConfiguration } from "./image-tests-configuration.js";
import {
  pipelineLoggingConfigurationSchema,
  type PipelineLoggingConfiguration,
} from "./pipeline-logging-configuration.js";
import { scheduleSchema, type Schedule } from "./schedule.js";
import { statusSchema, type Status } from "./status.js";
import { workflowConfigurationSchema, type WorkflowConfiguration } from "./workflow-configuration.js";

export type CreateImagePipelineRequest = {
  /**
   * The name of the image pipeline. Pipeline names must be unique to your account in each Amazon
   * Web Services Region. Image Builder generates the pipeline ARN from a normalized form of the
   * name, so names that differ only in case, spaces, or underscores count as the same name.
   */
  name: string;
  /** The description of the image pipeline. */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) of the image recipe that configures images created by this image
   * pipeline. You must specify either this property or containerRecipeArn, but not both.
   */
  imageRecipeArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the container recipe that is used to configure images created
   * by this container pipeline. You must specify either this property or imageRecipeArn, but not
   * both.
   */
  containerRecipeArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the infrastructure configuration that builds images created
   * by this image pipeline.
   */
  infrastructureConfigurationArn: string;
  /**
   * The Amazon Resource Name (ARN) of the distribution configuration that configures and
   * distributes images created by this image pipeline.
   */
  distributionConfigurationArn?: string;
  imageTestsConfiguration?: ImageTestsConfiguration;
  /**
   * Specifies whether to collect additional information about the image being created, including
   * the operating system (OS) version and package list. Defaults to true.
   */
  enhancedImageMetadataEnabled?: boolean;
  schedule?: Schedule;
  /**
   * The status of the image pipeline. If you don't specify a status, it defaults to ENABLED. A
   * disabled pipeline doesn't run on its schedule, but you can still start builds manually.
   */
  status?: Status;
  /** The tags of the image pipeline. */
  tags?: Record<string, string>;
  /**
   * The tags that Image Builder applies to the Image Builder image resource that this pipeline's
   * scheduled executions create. These tags don't apply to the output AMI. To tag output AMIs, use
   * amiTags in the pipeline's distribution configuration.
   */
  imageTags?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier you provide to ensure that the operation runs no more than
   * one time. If you retry a request with the same client token, Image Builder returns the original
   * response without running the operation again. For more information, see Ensuring idempotency in
   * the Amazon EC2 API Reference.
   */
  clientToken: string;
  imageScanningConfiguration?: ImageScanningConfiguration;
  /**
   * The array of workflow configuration objects for builds that this pipeline starts. You must also
   * specify executionRole when you provide workflows.
   */
  workflows?: WorkflowConfiguration[];
  /**
   * The name or Amazon Resource Name (ARN) for the IAM role you create that grants Image Builder
   * access to perform workflow actions.
   */
  executionRole?: string;
  loggingConfiguration?: PipelineLoggingConfiguration;
  /**
   * Validates the required permissions and request parameters without performing the operation. If
   * validation succeeds, the operation returns a DryRunOperationException error response.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createImagePipelineRequestSchema: Schema<CreateImagePipelineRequest> =
  s.object<CreateImagePipelineRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      imageRecipeArn: s.optional(s.string()),
      containerRecipeArn: s.optional(s.string()),
      infrastructureConfigurationArn: s.string(),
      distributionConfigurationArn: s.optional(s.string()),
      imageTestsConfiguration: s.optional(s.lazy(() => imageTestsConfigurationSchema)),
      enhancedImageMetadataEnabled: s.optional(s.boolean()),
      schedule: s.optional(s.lazy(() => scheduleSchema)),
      status: s.optional(s.lazy(() => statusSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      imageTags: s.optional(s.record(s.string(), s.string())),
      clientToken: s.string(),
      imageScanningConfiguration: s.optional(s.lazy(() => imageScanningConfigurationSchema)),
      workflows: s.optional(s.array(s.lazy(() => workflowConfigurationSchema))),
      executionRole: s.optional(s.string()),
      loggingConfiguration: s.optional(s.lazy(() => pipelineLoggingConfigurationSchema)),
      dryRun: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
