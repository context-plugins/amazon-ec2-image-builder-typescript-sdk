import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  platformEc2ImageBuilderImportcomponentApiSchema,
  type PlatformEc2ImageBuilderImportcomponentApi,
} from "./platform-ec2-image-builder-importcomponent-api.js";
import {
  typeEc2ImageBuilderImportcomponentApiSchema,
  type TypeEc2ImageBuilderImportcomponentApi,
} from "./type-ec2-image-builder-importcomponent-api.js";

export type ImportComponentRequest = {
  /**
   * The name of the component. Image Builder generates the component ARN from a normalized form of
   * the name, so names that differ only in case, spaces, or underscores count as the same name. If
   * a component with the same name and semantic version already exists in your account in the same
   * Amazon Web Services Region, the request creates a new build version for it. If the content is
   * also identical to the latest build version, the request fails because the component already
   * exists.
   */
  name: string;
  /**
   * The semantic version of the component. This version follows the semantic version syntax. The
   * semantic version has four nodes: ../. You can assign values for the first three, and can filter
   * on all of them. Assignment: For the first three nodes, you can assign any positive integer
   * value, including zero. The upper limit is 2^30-1, or 1073741823, for each node. Image Builder
   * automatically assigns the build number to the fourth node. Patterns: You can use any numeric
   * pattern that adheres to the assignment requirements for the nodes that you can assign. For
   * example, you might choose a software versi
   */
  semanticVersion: string;
  /** The description of the component. Describes the contents of the component. */
  description?: string;
  /**
   * The change description of the component. This description indicates the change that has been
   * made in this version, or what makes this version different from other versions of the
   * component.
   */
  changeDescription?: string;
  /**
   * The type of the component denotes whether the component is used to build the image, or only to
   * test it.
   */
  type: TypeEc2ImageBuilderImportcomponentApi;
  /** The format of the resource that you want to import as a component. @default "SHELL" */
  format?: "SHELL";
  /** The platform of the component. */
  platform: PlatformEc2ImageBuilderImportcomponentApi;
  /**
   * The data of the component. For the SHELL format, this is the plain script content. You must
   * specify exactly one of the data or uri properties. For scripts that exceed the inline length
   * constraint, use the uri property.
   */
  data?: string;
  /**
   * The uri of the component. Must be an Amazon S3 URL and you must have permission to access the
   * Amazon S3 bucket. If you use Amazon S3, you can specify component content up to your service
   * quota. Either data or uri can be used to specify the data within the component.
   */
  uri?: string;
  /**
   * The Amazon Resource Name (ARN) of the KMS key that is used to encrypt this component. This can
   * be either the Key ARN or the Alias ARN. For more information, see Key identifiers (KeyId) in
   * the Key Management Service Developer Guide. If you don't specify a key, Image Builder encrypts
   * the component data with a KMS key that Image Builder owns.
   */
  kmsKeyId?: string;
  /** The tags of the component. */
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

export const importComponentRequestSchema: Schema<ImportComponentRequest> = s.object<ImportComponentRequest>(
  {
    name: s.string(),
    semanticVersion: s.string(),
    description: s.optional(s.string()),
    changeDescription: s.optional(s.string()),
    type: typeEc2ImageBuilderImportcomponentApiSchema,
    format: s.defaulted(s.literal("SHELL"), "SHELL"),
    platform: platformEc2ImageBuilderImportcomponentApiSchema,
    data: s.optional(s.string()),
    uri: s.optional(s.string()),
    kmsKeyId: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    clientToken: s.string(),
  },
  { additionalProperties: s.json() },
);
