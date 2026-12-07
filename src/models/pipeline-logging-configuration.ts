import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PipelineLoggingConfiguration = {
  /**
   * Specifies the CloudWatch Logs log group name for image build logs. The log group name can
   * contain alphanumeric characters, hyphens, underscores, forward slashes, and periods, up to 512
   * characters. Log group names not starting with /aws/imagebuilder/ require an executionRole with
   * CloudWatch Logs write permissions. If not specified, defaults to /aws/imagebuilder/image-name.
   */
  imageLogGroupName?: string;
  /**
   * Specifies the CloudWatch Logs log group name for pipeline execution logs. The log group name
   * can contain alphanumeric characters, hyphens, underscores, forward slashes, and periods, up to
   * 512 characters. Log group names not starting with /aws/imagebuilder/ require an executionRole
   * with CloudWatch Logs write permissions. If not specified, defaults to
   * /aws/imagebuilder/pipeline/pipeline-name.
   */
  pipelineLogGroupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineLoggingConfigurationSchema: Schema<PipelineLoggingConfiguration> =
  s.object<PipelineLoggingConfiguration>(
    {
      imageLogGroupName: s.optional(s.string()),
      pipelineLogGroupName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
