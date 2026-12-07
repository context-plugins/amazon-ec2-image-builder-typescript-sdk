import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeGetMarketplaceResourceRequestSchema,
  type ResourceTypeGetMarketplaceResourceRequest,
} from "./resource-type-get-marketplace-resource-request.js";

export type GetMarketplaceResourceRequest = {
  /** Specifies which type of Amazon Web Services Marketplace resource Image Builder retrieves. */
  resourceType: ResourceTypeGetMarketplaceResourceRequest;
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an Amazon Web Services Marketplace
   * resource.
   */
  resourceArn: string;
  /** The Amazon S3 location of the component artifact to retrieve, in s3://bucket/key form. */
  resourceLocation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMarketplaceResourceRequestSchema: Schema<GetMarketplaceResourceRequest> =
  s.object<GetMarketplaceResourceRequest>(
    {
      resourceType: resourceTypeGetMarketplaceResourceRequestSchema,
      resourceArn: s.string(),
      resourceLocation: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
