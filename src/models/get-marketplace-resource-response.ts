import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetMarketplaceResourceResponse = {
  /**
   * The Amazon Resource Name (ARN) for the Amazon Web Services Marketplace resource that was
   * requested.
   */
  resourceArn?: string;
  /** A time-limited presigned URL for downloading the component artifact from Amazon S3. */
  url?: string;
  /** Returns obfuscated data that contains the YAML content of the component. */
  data?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMarketplaceResourceResponseSchema: Schema<GetMarketplaceResourceResponse> =
  s.object<GetMarketplaceResourceResponse>(
    {
      resourceArn: s.optional(s.string()),
      url: s.optional(s.string()),
      data: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
