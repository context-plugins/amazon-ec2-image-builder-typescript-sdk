import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies which type of Amazon Web Services Marketplace resource Image Builder retrieves. */
export const ResourceTypeGetMarketplaceResourceRequest = {
  ComponentData: "COMPONENT_DATA",
  ComponentArtifact: "COMPONENT_ARTIFACT",
} as const;
export type ResourceTypeGetMarketplaceResourceRequest =
  | (typeof ResourceTypeGetMarketplaceResourceRequest)[keyof typeof ResourceTypeGetMarketplaceResourceRequest]
  | (string & {});

export const resourceTypeGetMarketplaceResourceRequestSchema: EnumSchema<ResourceTypeGetMarketplaceResourceRequest> =
  s.enumOf<ResourceTypeGetMarketplaceResourceRequest>(ResourceTypeGetMarketplaceResourceRequest);
