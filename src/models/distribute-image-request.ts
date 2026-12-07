import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageLoggingConfigurationSchema,
  type ImageLoggingConfiguration,
} from "./image-logging-configuration.js";

export type DistributeImageRequest = {
  /**
   * The source image to distribute. You can specify the source in any of the following formats: An
   * AMI ID. An Amazon Web Services Systems Manager Parameter Store reference, prefixed by ssm:,
   * followed by the parameter name or ARN. An Image Builder image Amazon Resource Name (ARN). An
   * image version ARN resolves to the latest available build version. Whichever format you use, the
   * source must resolve to an AMI in the current Amazon Web Services Region.
   */
  sourceImage: string;
  /**
   * The Amazon Resource Name (ARN) of the distribution configuration. The configuration defines
   * target Regions, accounts, and AMI settings. The distribution configuration must be in the same
   * Region as this operation.
   */
  distributionConfigurationArn: string;
  /**
   * The name or Amazon Resource Name (ARN) of the IAM role that Image Builder assumes to distribute
   * the image.
   */
  executionRole: string;
  /**
   * The tags to apply to the new Image Builder image resource that this operation creates. To tag
   * the output AMIs, use amiTags in the distribution configuration.
   */
  tags?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier you provide to ensure that the operation runs no more than
   * one time. If you retry a request with the same client token, Image Builder returns the original
   * response without running the operation again. For more information, see Ensuring idempotency in
   * the Amazon EC2 API Reference.
   */
  clientToken: string;
  loggingConfiguration?: ImageLoggingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const distributeImageRequestSchema: Schema<DistributeImageRequest> = s.object<DistributeImageRequest>(
  {
    sourceImage: s.string(),
    distributionConfigurationArn: s.string(),
    executionRole: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    clientToken: s.string(),
    loggingConfiguration: s.optional(s.lazy(() => imageLoggingConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
