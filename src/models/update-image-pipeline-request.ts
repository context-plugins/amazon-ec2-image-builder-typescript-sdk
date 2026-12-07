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
import {
  statusEc2ImageBuilderUpdateimagepipelineApiSchema,
  type StatusEc2ImageBuilderUpdateimagepipelineApi,
} from "./status-ec2-image-builder-updateimagepipeline-api.js";
import { workflowConfigurationSchema, type WorkflowConfiguration } from "./workflow-configuration.js";

export type UpdateImagePipelineRequest = {
  /** The Amazon Resource Name (ARN) of the image pipeline that you want to update. */
  imagePipelineArn: string;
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
   * The Amazon Resource Name (ARN) of the infrastructure configuration that Image Builder uses to
   * build images created by this image pipeline.
   */
  infrastructureConfigurationArn: string;
  /**
   * The Amazon Resource Name (ARN) of the distribution configuration that Image Builder uses to
   * configure and distribute images created by this image pipeline.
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
   * The status of the image pipeline. Defaults to ENABLED when omitted. To keep a pipeline
   * disabled, include this property set to DISABLED in your update request.
   */
  status?: StatusEc2ImageBuilderUpdateimagepipelineApi;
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
  loggingConfiguration?: PipelineLoggingConfiguration;
  /**
   * The name or Amazon Resource Name (ARN) for the IAM role you create that grants Image Builder
   * access to perform workflow actions. If you omit this property, the pipeline reverts to the
   * Image Builder service-linked role.
   */
  executionRole?: string;
  /**
   * The tags that Image Builder applies to the Image Builder image resource that this pipeline's
   * scheduled executions create. These tags don't apply to the output AMI. To tag output AMIs, use
   * amiTags in the pipeline's distribution configuration.
   */
  imageTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateImagePipelineRequestSchema: Schema<UpdateImagePipelineRequest> =
  s.object<UpdateImagePipelineRequest>(
    {
      imagePipelineArn: s.string(),
      description: s.optional(s.string()),
      imageRecipeArn: s.optional(s.string()),
      containerRecipeArn: s.optional(s.string()),
      infrastructureConfigurationArn: s.string(),
      distributionConfigurationArn: s.optional(s.string()),
      imageTestsConfiguration: s.optional(s.lazy(() => imageTestsConfigurationSchema)),
      enhancedImageMetadataEnabled: s.optional(s.boolean()),
      schedule: s.optional(s.lazy(() => scheduleSchema)),
      status: s.optional(s.lazy(() => statusEc2ImageBuilderUpdateimagepipelineApiSchema)),
      clientToken: s.string(),
      imageScanningConfiguration: s.optional(s.lazy(() => imageScanningConfigurationSchema)),
      workflows: s.optional(s.array(s.lazy(() => workflowConfigurationSchema))),
      loggingConfiguration: s.optional(s.lazy(() => pipelineLoggingConfigurationSchema)),
      executionRole: s.optional(s.string()),
      imageTags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
