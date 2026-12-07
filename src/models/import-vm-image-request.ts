import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageLoggingConfigurationSchema,
  type ImageLoggingConfiguration,
} from "./image-logging-configuration.js";
import {
  platformEc2ImageBuilderImportvmimageApiSchema,
  type PlatformEc2ImageBuilderImportvmimageApi,
} from "./platform-ec2-image-builder-importvmimage-api.js";

export type ImportVmImageRequest = {
  /**
   * The name of the base image that is created by the import process. Image Builder generates the
   * image ARN from a normalized form of the name, so names that differ only in case, spaces, or
   * underscores count as the same name. If an image with the same name and semantic version already
   * exists in your account in the same Amazon Web Services Region, the import creates a new build
   * version for it.
   */
  name: string;
  /**
   * The semantic version to attach to the base image that was created during the import process.
   * This version follows the semantic version syntax. The semantic version has four nodes: ../. You
   * can assign values for the first three, and can filter on all of them. Assignment: For the first
   * three nodes, you can assign any positive integer value, including zero. The upper limit is
   * 2^30-1, or 1073741823, for each node. Image Builder automatically assigns the build number to
   * the fourth node. Patterns: You can use any numeric pattern that adheres to the assignment
   * requirements for the nodes that you can
   */
  semanticVersion: string;
  /** The description for the base image that is created by the import process. */
  description?: string;
  /** The operating system platform for the imported VM. */
  platform: PlatformEc2ImageBuilderImportvmimageApi;
  /** The operating system version for the imported VM. */
  osVersion?: string;
  /**
   * The importTaskId (API) or ImportTaskId (CLI) from the Amazon EC2 VM import process. The import
   * task doesn't need to be complete when you call ImportVmImage - Image Builder monitors the task
   * and finishes creating the image when the task completes.
   */
  vmImportTaskId: string;
  loggingConfiguration?: ImageLoggingConfiguration;
  /** Tags that are attached to the import resources. */
  tags?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier you provide to ensure that the operation runs no more than
   * one time. If you retry a request with the same client token, Image Builder returns the original
   * response without running the operation again. For more information, see Ensuring idempotency in
   * the Amazon EC2 API Reference.
   */
  clientToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importVmImageRequestSchema: Schema<ImportVmImageRequest> = s.object<ImportVmImageRequest>(
  {
    name: s.string(),
    semanticVersion: s.string(),
    description: s.optional(s.string()),
    platform: platformEc2ImageBuilderImportvmimageApiSchema,
    osVersion: s.optional(s.string()),
    vmImportTaskId: s.string(),
    loggingConfiguration: s.optional(s.lazy(() => imageLoggingConfigurationSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    clientToken: s.string(),
  },
  { additionalProperties: s.json() },
);
