import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageScanningConfigurationSchema,
  type ImageScanningConfiguration,
} from "./image-scanning-configuration.js";
import { imageTestsConfigurationSchema, type ImageTestsConfiguration } from "./image-tests-configuration.js";
import { lastRunStatusSchema, type LastRunStatus } from "./last-run-status.js";
import {
  pipelineLoggingConfigurationSchema,
  type PipelineLoggingConfiguration,
} from "./pipeline-logging-configuration.js";
import {
  platformEc2ImageBuilderGetimagepipelineApiSchema,
  type PlatformEc2ImageBuilderGetimagepipelineApi,
} from "./platform-ec2-image-builder-getimagepipeline-api.js";
import { scheduleSchema, type Schedule } from "./schedule.js";
import {
  statusEc2ImageBuilderGetimagepipelineApiSchema,
  type StatusEc2ImageBuilderGetimagepipelineApi,
} from "./status-ec2-image-builder-getimagepipeline-api.js";
import { workflowConfigurationSchema, type WorkflowConfiguration } from "./workflow-configuration.js";

export type ImagePipeline = {
  /** The Amazon Resource Name (ARN) of the image pipeline. */
  arn?: string;
  /** The name of the image pipeline. */
  name?: string;
  /** The description of the image pipeline. */
  description?: string;
  /** The platform of the image pipeline, inherited from the recipe that the pipeline uses. */
  platform?: PlatformEc2ImageBuilderGetimagepipelineApi;
  /**
   * Specifies whether to collect additional information about the image being created, including
   * the operating system (OS) version and package list. Defaults to true.
   */
  enhancedImageMetadataEnabled?: boolean;
  /** The Amazon Resource Name (ARN) of the image recipe associated with this image pipeline. */
  imageRecipeArn?: string;
  /** The Amazon Resource Name (ARN) of the container recipe that is used for this pipeline. */
  containerRecipeArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the infrastructure configuration associated with this image
   * pipeline.
   */
  infrastructureConfigurationArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the distribution configuration associated with this image
   * pipeline.
   */
  distributionConfigurationArn?: string;
  imageTestsConfiguration?: ImageTestsConfiguration;
  schedule?: Schedule;
  /**
   * The status of the image pipeline. A disabled pipeline doesn't run on its schedule, but you can
   * still start builds manually. Image Builder can also disable a pipeline automatically when
   * consecutive scheduled builds fail.
   */
  status?: StatusEc2ImageBuilderGetimagepipelineApi;
  /** The date on which this image pipeline was created. */
  dateCreated?: string;
  /** The date on which this image pipeline was last updated. */
  dateUpdated?: string;
  /** The date on which this image pipeline was last run. */
  dateLastRun?: string;
  /**
   * The status of the last image that this pipeline built, such as BUILDING, TESTING, FAILED, or
   * AVAILABLE.
   */
  lastRunStatus?: LastRunStatus;
  /** The next date when the pipeline is scheduled to run. */
  dateNextRun?: string;
  /** The tags of this image pipeline. */
  tags?: Record<string, string>;
  imageScanningConfiguration?: ImageScanningConfiguration;
  /**
   * The tags that Image Builder applies to the Image Builder image resource that this pipeline's
   * scheduled executions create. These tags don't apply to the output AMI. Builds that you start
   * manually use the tags from the StartImagePipelineExecution request instead.
   */
  imageTags?: Record<string, string>;
  /**
   * The name or Amazon Resource Name (ARN) for the IAM role you create that grants Image Builder
   * access to perform workflow actions.
   */
  executionRole?: string;
  /** Contains the workflows that run for the image pipeline. */
  workflows?: WorkflowConfiguration[];
  loggingConfiguration?: PipelineLoggingConfiguration;
  /**
   * Image Builder tracks the number of consecutive failures for scheduled pipeline executions and
   * takes one of the following actions each time it runs on a schedule: If the pipeline execution
   * is successful, the number of consecutive failures resets to zero. If the pipeline execution
   * fails, Image Builder increments the number of consecutive failures. If the failure count
   * reaches the limit defined in the AutoDisablePolicy, Image Builder disables the pipeline. The
   * consecutive failure count is also reset to zero under the following conditions: The pipeline
   * runs manually and succeeds. The pipeline conf
   */
  consecutiveFailures?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imagePipelineSchema: Schema<ImagePipeline> = s.object<ImagePipeline>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    platform: s.optional(s.lazy(() => platformEc2ImageBuilderGetimagepipelineApiSchema)),
    enhancedImageMetadataEnabled: s.optional(s.boolean()),
    imageRecipeArn: s.optional(s.string()),
    containerRecipeArn: s.optional(s.string()),
    infrastructureConfigurationArn: s.optional(s.string()),
    distributionConfigurationArn: s.optional(s.string()),
    imageTestsConfiguration: s.optional(s.lazy(() => imageTestsConfigurationSchema)),
    schedule: s.optional(s.lazy(() => scheduleSchema)),
    status: s.optional(s.lazy(() => statusEc2ImageBuilderGetimagepipelineApiSchema)),
    dateCreated: s.optional(s.string()),
    dateUpdated: s.optional(s.string()),
    dateLastRun: s.optional(s.string()),
    lastRunStatus: s.optional(s.lazy(() => lastRunStatusSchema)),
    dateNextRun: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    imageScanningConfiguration: s.optional(s.lazy(() => imageScanningConfigurationSchema)),
    imageTags: s.optional(s.record(s.string(), s.string())),
    executionRole: s.optional(s.string()),
    workflows: s.optional(s.array(s.lazy(() => workflowConfigurationSchema))),
    loggingConfiguration: s.optional(s.lazy(() => pipelineLoggingConfigurationSchema)),
    consecutiveFailures: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
