import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageLoggingConfigurationSchema,
  type ImageLoggingConfiguration,
} from "./image-logging-configuration.js";
import { registerImageOptionsSchema, type RegisterImageOptions } from "./register-image-options.js";
import { windowsConfigurationSchema, type WindowsConfiguration } from "./windows-configuration.js";

export type ImportDiskImageRequest = {
  /**
   * The name of the image resource that's created from the import. Image Builder generates the
   * image ARN from a normalized form of the name, so names that differ only in case, spaces, or
   * underscores count as the same name. If an image with the same name and semantic version already
   * exists in your account in the same Amazon Web Services Region, the import creates a new build
   * version for it.
   */
  name: string;
  /**
   * The semantic version to attach to the image that's created during the import process. This
   * version follows the semantic version syntax.
   */
  semanticVersion: string;
  /** The description for your disk image import. */
  description?: string;
  /**
   * The operating system platform for the imported image. Allowed values include the following:
   * Windows.
   */
  platform: string;
  /**
   * The operating system version for the imported image. The only supported value is Microsoft
   * Windows 11.
   */
  osVersion: string;
  /**
   * The name or Amazon Resource Name (ARN) for the IAM role you create that grants Image Builder
   * access to perform workflow actions to import an image from a Microsoft ISO file. If you don't
   * provide a role, Image Builder uses the Image Builder service-linked role in your account, and
   * creates it if it doesn't exist.
   */
  executionRole?: string;
  /**
   * The Amazon Resource Name (ARN) of the infrastructure configuration resource that's used for
   * launching the EC2 instance on which the ISO image is built.
   */
  infrastructureConfigurationArn: string;
  /**
   * The uri of the ISO disk file that's stored in Amazon S3, in s3://bucket/key format. The key
   * must end with the .iso, .ISO, or .Iso extension, and the bucket must be owned by the account
   * that makes the request.
   */
  uri: string;
  loggingConfiguration?: ImageLoggingConfiguration;
  /** Tags that are attached to image resources created from the import. */
  tags?: Record<string, string>;
  registerImageOptions?: RegisterImageOptions;
  windowsConfiguration?: WindowsConfiguration;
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

export const importDiskImageRequestSchema: Schema<ImportDiskImageRequest> = s.object<ImportDiskImageRequest>(
  {
    name: s.string(),
    semanticVersion: s.string(),
    description: s.optional(s.string()),
    platform: s.string(),
    osVersion: s.string(),
    executionRole: s.optional(s.string()),
    infrastructureConfigurationArn: s.string(),
    uri: s.string(),
    loggingConfiguration: s.optional(s.lazy(() => imageLoggingConfigurationSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    registerImageOptions: s.optional(s.lazy(() => registerImageOptionsSchema)),
    windowsConfiguration: s.optional(s.lazy(() => windowsConfigurationSchema)),
    clientToken: s.string(),
  },
  { additionalProperties: s.json() },
);
